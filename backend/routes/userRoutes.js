import express from "express";
import { deleteUser, getUsers } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware, roleMiddleware("admin"));
router.get("/", getUsers);
router.delete("/:id", deleteUser);

export default router;
