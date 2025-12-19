import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", (process.env.PORT || 8000));
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    try {
        // FIX: Added try-catch block to handle connection errors
        const connectionDb = await mongoose.connect("mongodb+srv://ishanisinghncr_db_user:VEs7XsOTfiwvJp3z@cluster0.z6ljypr.mongodb.net/");
        
        console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`);
        
        server.listen(app.get("port"), () => {
            console.log("LISTENING ON PORT 8000");
        });
    } catch (error) {
        console.error("CRITICAL ERROR: Could not connect to MongoDB");
        console.error(error); // This will print the exact reason for the crash
    }
}

start();