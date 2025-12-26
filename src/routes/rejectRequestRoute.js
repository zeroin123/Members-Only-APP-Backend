import {rejectRequest, getRequestsForGroup, getGroup} from "../db/index.js";
import admin from 'firebase-admin';

export const rejectRequestRoute  = {
    method : "post",
    path : '/groups/:groupId/requests/:requestId/reject',
    handler : async (req, res) => {
        const token = req.headers.authtoken;
        const {groupId, requestId} = req.params;
        if (!token) {
            return res.status(401).json({ message: "Missing auth token" });
        }
        const group = await getGroup(groupId);
        const user = await admin.auth().verifyIdToken(token);
        if(group.ownerId !== user.uid){
            return res.status(403).json({ message: "Forbidden: User is not owner of the group." });
        }
        await rejectRequest(requestId, groupId);
        const updatedRequests = await getRequestsForGroup(groupId);
        return res.status(200).json(updatedRequests);
    }
}