import { createGroup } from "../db/createGroup.js";
import admin from "firebase-admin";

export const createGroupRoute = {
  method: "post",
  path: "/groups/create-group",
  handler: async (req, res) => {
    try {
      const token = req.headers.authtoken;
      if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const decodedToken = await admin.auth().verifyIdToken(token);
      const { name } = req.body;

      if (!name || !name.trim()) {
        return res.status(400).json({ message: "Group name is required" });
      }

      const group = await createGroup(name, decodedToken.uid);

      return res.status(201).json({
        newGroupId: group.groupId,
      });
    } catch (error) {
      console.error("Create group failed:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },
};
