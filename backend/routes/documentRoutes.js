import express from "express";
import {
  deleteDocument,
  getDocumentById,
  getDocuments,
  uploadDocument,
} from "../controllers/documentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getDocuments);
router.get("/:id", getDocumentById);
router.post("/upload", authMiddleware, upload.single("file"), uploadDocument);
router.delete("/:id", authMiddleware, deleteDocument);

export default router;
