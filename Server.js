import express from "express";
const app = express();
import dotenv from "dotenv";
import color from "colors";
import bookRouter from "./Routes/bookroutes.js";
import userRouter from "./Routes/userRoute.js";
import { DBconnect } from "./Config/Database.js";
dotenv.config();
app.use(express.json());
app.use("/api/books", bookRouter);
app.use("/api/users", userRouter);
DBconnect();
app.listen(process.env.SERVER_PORT, () => {
    console.log(`Server is running on port ${process.env.SERVER_PORT}`.bgGreen);
});