import mongoose from "mongoose";

const bookschema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String },
  price: { type: Number },
});
const Book = mongoose.model("Book", bookschema);

export default Book;
