import mongoose from "mongoose";

const groupSchema = new mongoose.Schema({
  _id: { type: String },
  name: { type: String, required: true },
  ownerId: { type: String, ref: "User", required: true },
  members: [{ type: String, ref: "User" }]
}, { timestamps: true });

export default mongoose.model("Group", groupSchema);
