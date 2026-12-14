import ImageKit, { toFile } from '@imagekit/nodejs';
import { config } from './config.js';

const client = new ImageKit({
  privateKey: config.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});

function isValidImageKitKey(){
    return Boolean(config.IMAGEKIT_PRIVATE_KEY)
}
function createFileName(originalName="upload"){
    const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, "_")
    return `chat-${Date.now()}-${safeName}`
}
async function uploadChatMedia(file){
    const fileName = createFileName(file.originalname)
    const res = await client.files.upload({
        file: await toFile(file.buffer,fileName,{type:file.mimetype}),
        fileName,
        folder:"/chat-app"
    })
    return res.url
}

export {isValidImageKitKey,uploadChatMedia}