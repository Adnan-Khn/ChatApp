import { isValidImageKitKey, uploadChatMedia } from "../config/imagekit.js";
import { getIO, getReceiverSocketId } from "../config/socket.js";
import { Message } from "../models/message.model.js";
import { User } from "../models/user.model.js";

export async function getUsers(req, res) {
  try {
    const loggedUserId = req.user._id;
    const filteredUsers = await User.find({
      _id: { $ne: loggedUserId },
    }).select("-clerkId");
    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log("Error in getUsers", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getConversations(req, res) {
  try {
    const loggedUserId = req.user._id;

    const conversations = await Message.aggregate([
      // 1. Keep only the messages I sent or received.
      {
        $match: {
          $or: [{ senderId: loggedUserId }, { receiverId: loggedUserId }],
        },
      },
      // 2. Collapse them into one row per chat partner, noting our latest message time.
      {
        $group: {
          // The partner is the other person on the message (not me).
          _id: {
            $cond: [
              { $eq: ["$senderId", loggedUserId] },
              "$receiverId",
              "$senderId",
            ],
          },
          lastMessageAt: { $max: "$createdAt" },
        },
      },
      // 3. Put the most recent conversation at the top.
      { $sort: { lastMessageAt: -1 } },
      // 4. Look up each partner's user profile (comes back as an array).
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      // 5. Pull that profile out of the array and make it the document.
      { $replaceRoot: { newRoot: { $first: "$user" } } },
      // 6. Hide the private clerkId field from the result.
      { $project: { clerkId: 0 } },
    ]);

    res.status(200).json(conversations);
  } catch (error) {
    console.log("Error in getConversations", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getConversationById(req, res) {
  try {
    const { id: userToChatId } = req.params;
    console.log("userToChat", userToChatId);
    const loggedUserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: loggedUserId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: loggedUserId },
      ],
    }).sort({ createdAt: 1 });
    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getConversationById", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function postMessage(req, res) {
  try {
    const { id: receiverId } = req.params;
    const { text } = req.body;
    const senderId = req.user._id;
    const io = getIO();
    let imageUrl, videoUrl;

    if (req.file) {
      if (!isValidImageKitKey) {
        return res
          .status(500)
          .json("Media support is not configured correctly");
      }

      const url = await uploadChatMedia(req.file);
      req.file.mimetype.startsWith("video/")
        ? (videoUrl = url)
        : (imageUrl = url);
    }

    const message = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
      video: videoUrl,
    });
    await message.save();

    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", message);
    }
    res.status(201).json(message);
  } catch (error) {
    console.log("Error in postMessage", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
