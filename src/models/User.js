import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  _id: { type: String },
  email: { type: String, required: true },
  fullName: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
