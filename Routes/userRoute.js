import express from "express";
import {AddUser,GetUsers,GetUserById,UpdateUser,DeleteUser,} from "../Controllers/UserController.js";

const userRouter = express.Router();

userRouter.post("/adduser", AddUser);
userRouter.get("/getuser", GetUsers);
userRouter.get("/user/:id", GetUserById);
userRouter.put("/user/:id", UpdateUser);
userRouter.delete("/user/:id", DeleteUser);

export default userRouter;
