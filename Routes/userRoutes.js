import express from "express";
import {
  createUser,
  getUser,
  getUsers,
  updateUser,
  deleteUser,
} from "../Controllers/userController.js";
console.log("User Routes Loaded");

const userRouter = express.Router();

userRouter.post("/create", createUser);
userRouter.get("/", getUsers); // Get all users
userRouter.get("/:id", getUser); // Get single user
userRouter.put("/:id", updateUser); // Update user
userRouter.delete("/:id", deleteUser); // Delete user
userRouter.put("/test", (req, res) => {
  res.json({ message: "PUT is working" });
});
export default userRouter;
