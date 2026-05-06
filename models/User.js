import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
});

const User = mongoose.model("User", userschema);

export default User;
