import mongoose from "mongoose";
export const DBconnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully".bgBlue);
    } catch (error) {
        console.error("Error connecting to database:", error);
    }
}