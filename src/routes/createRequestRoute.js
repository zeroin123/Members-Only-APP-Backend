import admin from "firebase-admin";
import { createJoinRequest } from "../db/createJoinRequest.js";

export const createRequestRoute = {
  method: "post",
  path: "/groups/:groupId/request",
  handler: async (req, res) => {
    try {
      const token = req.headers.authtoken;
      const { groupId } = req.params;

      if (!token) {
        return res.status(401).json({ message: "Missing auth token" });
      }

      const decodedToken = await admin.auth().verifyIdToken(token);
      const userId = decodedToken.uid;

      await createJoinRequest(userId, groupId);

      return res.status(201).json({ message: "Join request created" });
    } catch (error) {
      console.error("Create join request failed:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },
};
