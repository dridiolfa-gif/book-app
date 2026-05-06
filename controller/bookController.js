import mongoose from "mongoose";
import Book from "../models/Book.js";
export const createBook = async (req, res) => {
  try {
    const { title, author, price } = req.body;
    if (!title) {
      res.status(400).json({ success: false, message: "title required !" });
    }
    const newBook = await Book.create({ title, author, price });
    console.log(newBook);
    res.status(201).json({ success: true, message: "Book Created", newBook });
  } catch (error) {
    res.status(500).json({ success: false, message: "something went wrong !" });
  }
};
export const getAllBooks = async (req, res) => {
  try {
    const allBooks = await Book.find();
    res.status(200).json({ success: true, allBooks });
  } catch (error) {
    res.status(500).json({ success: false, message: "something went wrong !" });
  }
};

export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(404)
        .json({ success: false, message: "book not found" });
    }

    const book = await Book.findById(id);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "book not found" });
    }

    res.status(200).json({ success: true, book });
  } catch (error) {
    res.status(500).json({ success: false, message: "something went wrong !" });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, price } = req.body;

    const updateBook = await Book.findByIdAndUpdate(
      id,
      { title, author, price },
      { new: true },
    );
    if (!updateBook) {
      return res
        .status(404)
        .json({ success: false, message: "book not found !" });
    }
    res
      .status(201)
      .json({ success: true, message: "Book Updated successfully !" });
  } catch (error) {
    res.status(500).json({ success: false, message: "something went wrong !" });
  }
};
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something went wrong !" });
  }
};
