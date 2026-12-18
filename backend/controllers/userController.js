import fs from "fs";
import path from "path";
import Document from "../models/Document.js";
import User from "../models/User.js";
import asyncHandler from "../middleware/asyncHandler.js";

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select("-password").sort({ createdAt: -1 });
  return res.json(users);
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({ message: "You cannot delete your own account" });
  }

  const documents = await Document.find({ uploadedBy: user._id });

  documents.forEach((document) => {
    const filePath = path.resolve(`.${document.fileUrl}`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  });

  await Document.deleteMany({ uploadedBy: user._id });
  await user.deleteOne();

  return res.json({ message: "User deleted successfully" });
});

export { getUsers, deleteUser };
