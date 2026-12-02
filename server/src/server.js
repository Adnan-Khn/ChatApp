import { createServer } from "node:http"
import app from "./app/app.js"
import { config } from "./config/config.js"
import {job} from "./config/cron.js"
import { connectDB } from "./config/db.js"
import { Server } from "socket.io";
import { initializeSocket } from "./config/socket.js"

const PORT = config.PORT || 3000

const server = createServer(app)

initializeSocket(server)

await connectDB()

app.listen(PORT,"0.0.0.0",()=>{
    console.log(`Server running on ${PORT}`)
    if(config.NODE_ENV === "production"){
        job.start()
    }
})