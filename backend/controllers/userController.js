import {
  generateAccessToken,
  generateRefreshToken,
} from "../../auth-sample/backend/utils/token.js";
import { User } from "../models/userModels.js";
import { userSchema } from "../validations/user.js";
import { z } from "zod";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

export const createUser = async (req, res) => {
  try {
    const validatedData = userSchema.parse(req.body);

    const exist = await User.findOne({ name: validatedData.name });
    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name: validatedData.name,
      password: validatedData.password,
    });

    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Validation failed",
        errors:
          error.errors?.map((err) => ({
            path: err.path[0],
            message: err.message,
          })) || [],
      });
    }

    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const validatedData = userSchema.parse(req.body);

    const user = await User.findOne({ name: validatedData.name });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (user.password !== validatedData.password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "lax",
      path: "/",
    });

    res.status(200).json({
      message: "Login success",
      user: { id: user._id, name: user.name, accessToken },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Validation failed",
        errors:
          error.errors?.map((err) => ({
            path: err.path[0],
            message: err.message,
          })) || [],
      });
    }

    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const refreshToken = (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.sendStatus(401);
    }

    // console.log(refreshToken);
    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    // console.log(payload);
    const newAccessToken = generateAccessToken(payload.userId);
    // console.log(newAccessToken);
    return res.json({ accessToken: newAccessToken });
  } catch (err) {
    return res.sendStatus(403);
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });

    return res.sendStatus(204);
  } catch (err) {
    return res.sendStatus(500);
  }
};
