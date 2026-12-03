import mongoose, { connection } from "mongoose";

type ConnectionObject = {
    isConnected?: number
}

const Connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {

    if (connection.readyState === 1) {
        console.log("Database is already connected");
        return;
    }

    try {
        const MONGODB_URI = process.env.MONGODB_URI;

        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI is missing");
        }

        await mongoose.connect(MONGODB_URI);

        console.log("Database connected successfully");

    } catch (error) {
        console.log("Database connection failed:", error);
        throw error;
    }
}

export default dbConnect;