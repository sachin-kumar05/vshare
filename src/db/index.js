import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI is not defined");
    }

    const connectionInstance = await mongoose.connect(
        `${uri}/${DB_NAME}`
    );

    console.log(
        `MongoDB connected: ${connectionInstance.connection.host}`
    );

    return connectionInstance;
};

export default connectDB;