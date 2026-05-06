import express from "express";
import {
  createBook,
  deleteBook,
  getAllBooks,
  getBookById,
  updateBook,
} from "../controller/bookController.js";

const router = express.Router();

router.post("/create", createBook);
router.put("/update/:id", updateBook);
router.delete("/delete/:id", deleteBook);
router.get("/get-all", getAllBooks);
router.get("/get/:id", getBookById);

export default router;
