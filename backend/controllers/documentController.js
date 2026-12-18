import fs from "fs";
import path from "path";
import Document from "../models/Document.js";
import asyncHandler from "../middleware/asyncHandler.js";

const uploadDocument = asyncHandler(async (req, res) => {
  const { title, subject, department, semester, description } = req.body;

  if (!title || !subject || !department || !semester) {
    return res
      .status(400)
      .json({ message: "Title, subject, department, and semester are required" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "A document file is required" });
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  const status = "approved";

  const document = await Document.create({
    title,
    subject,
    department,
    semester,
    description,
    fileUrl,
    originalFileName: req.file.originalname,
    fileMimeType: req.file.mimetype,
    uploadedBy: req.user._id,
    status,
  });

  const populatedDocument = await Document.findById(document._id).populate(
    "uploadedBy",
    "name email role"
  );

  return res.status(201).json({
    message: "Document uploaded successfully",
    document: populatedDocument,
  });
});

const getDocuments = asyncHandler(async (req, res) => {
  const {
    subject,
    department,
    search = "",
    uploadedBy,
    page = 1,
    limit = 9,
  } = req.query;

  const filters = {};

  if (subject) filters.subject = subject;
  if (department) filters.department = department;
  if (uploadedBy) filters.uploadedBy = uploadedBy;
  if (search) {
    filters.$or = [
      { title: { $regex: search, $options: "i" } },
      { subject: { $regex: search, $options: "i" } },
      { department: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const pageNumber = Number(page) || 1;
  const pageSize = Number(limit) || 9;

  const [documents, totalDocuments, departments, subjects, recentUploads] = await Promise.all([
    Document.find(filters)
      .populate("uploadedBy", "name email role")
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize),
    Document.countDocuments(filters),
    Document.distinct("department"),
    Document.distinct("subject"),
    Document.find({})
      .populate("uploadedBy", "name")
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  return res.json({
    documents,
    pagination: {
      page: pageNumber,
      limit: pageSize,
      totalDocuments,
      totalPages: Math.ceil(totalDocuments / pageSize) || 1,
    },
    filters: {
      departments: departments.sort(),
      subjects: subjects.sort(),
    },
    recentUploads,
  });
});

const getDocumentById = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id).populate(
    "uploadedBy",
    "name email role"
  );

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  return res.json(document);
});

const deleteDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  const isOwner = document.uploadedBy.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ message: "You are not allowed to delete this document" });
  }

  const filePath = path.resolve(`.${document.fileUrl}`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  await document.deleteOne();

  return res.json({ message: "Document deleted successfully" });
});

export { uploadDocument, getDocuments, getDocumentById, deleteDocument };
