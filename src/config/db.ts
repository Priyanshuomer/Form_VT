import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async (): Promise<void> => {
    try {
        let url = process.env.MONGO_DB_URL as string;
        if (!url) {
           url = "mongodb://localhost:27017/FormApp";
        }
        await mongoose.connect(url);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};

export default connectDB;
