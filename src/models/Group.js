import mongoose from "mongoose";

const GroupSchema = new mongoose.Schema(
  {
    groupId: {
      type: String,
      required: true,
      unique: true, // e.g. "1234"
    },
    name: {
      type: String,
      required: true,
    },
    ownerId: {
      type: String,
      required: true, // Firebase UID
    },
    members: {
      type: [String], // array of Firebase UIDs
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Group", GroupSchema);
