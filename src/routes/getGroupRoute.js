import admin from 'firebase-admin';
import { getGroup, getMemberPopulatedGroup, getOwnerPopulatedGroup } from '../db/index.js';

export const getGroupRoute = {
    method: 'get',
    path: '/groups/:groupId',
    handler: async (req, res) => {
        try {
            const token = req.headers.authtoken;
            const { groupId } = req.params;

            if (!token) {
                return res.status(401).json({ message: "Missing auth token" });
            }

            let user;
            try {
                user = await admin.auth().verifyIdToken(token);
            } catch (err) {
                return res.status(401).json({ message: "Invalid auth token" });
            }

            const group = await getGroup(groupId);

            if (!group) {
                return res.status(404).json({ message: "Group not found" });
            }

            if (group.ownerId === user.uid) {
                const ownerPopulatedGroup = await getOwnerPopulatedGroup(groupId);
                return res.status(200).json(ownerPopulatedGroup);
            }

            if (group.members?.includes(user.uid)) {
                const memberPopulatedGroup = await getMemberPopulatedGroup(groupId);
                return res.status(200).json(memberPopulatedGroup);
            }

            return res.status(200).json(group);
        } catch (err) {
            console.error("getGroupRoute error:", err);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
};
