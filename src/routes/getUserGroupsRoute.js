import { getUserGroups } from "../db/getUserGroups.js";
import admin from "firebase-admin";

export const getUserGroupsRoute = {
  method: "get",
  path: "/users/:id/groups",
  handler: async (req, res) => {
    try {
      const token = req.headers.authtoken;
      const requestedUserId = req.params.id;

      if (!token) {
        return res.status(401).json({ message: "Missing auth token" });
      }
      const decodedToken = await admin.auth().verifyIdToken(token);

      if (decodedToken.uid !== requestedUserId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      const userGroups = await getUserGroups(requestedUserId);
      return res.status(200).json(userGroups);
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized" });
    }
  },
};
