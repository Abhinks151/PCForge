import express from "express";
import {
  createUser,
  loginUser,
  logout,
  refreshToken,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/register", createUser);
userRouter.post("/login", loginUser);
userRouter.post("/refresh", refreshToken);
userRouter.post("/logout", logout);

export default userRouter;
