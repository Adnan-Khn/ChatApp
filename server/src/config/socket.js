import { Server } from "socket.io";
import { config } from "./config.js";

let io;

const allowedOrigin =
  config.FRONTEND_URL || "http://localhost:5173";

const userSocketMap = {};

function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

function getIO() {
  if (!io) {
    throw new Error("Socket.IO is not initialized");
  }

  return io;
}

function initializeSocket(server) {
  io = new Server(server, {
    cors: {
      origin: [allowedOrigin],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    const userId = socket.handshake.query.userId;

    if (userId) {
      userSocketMap[userId] = socket.id;
    }

    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);

      if (userId && userSocketMap[userId] === socket.id) {
        delete userSocketMap[userId];
      }

      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
  });

  return io;
}

export {
  getReceiverSocketId,
  initializeSocket,
  getIO
};