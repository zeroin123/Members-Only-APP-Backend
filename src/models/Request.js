import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema(
  {
    requestId: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: String,
      required: true, // Firebase UID
    },
    groupId: {
      type: String,
      required: true, // groupId string
    },
  },
  { timestamps: true }
);

export default mongoose.model("Request", RequestSchema);
