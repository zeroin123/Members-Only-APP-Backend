import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  userId: { type: String, ref: "User", required: true },
  groupId: { type: String, ref: "Group", required: true },
  text: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Message", messageSchema);
