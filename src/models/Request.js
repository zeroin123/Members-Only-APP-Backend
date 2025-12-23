import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema({
  _id: { type: String },
  userId: { type: String, ref: 'User', required: true },
  groupId: { type: String, ref: 'Group', required: true },
}, { timestamps: true });

export default mongoose.model("Request", requestSchema);