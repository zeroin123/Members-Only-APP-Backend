import {createMessage,getMessagesForGroup, getGroup} from "../db/index.js";
import admin from 'firebase-admin';

export const createMessageRoute  = {
    method : "post",
    path : '/groups/:groupId/messages',
    handler : async (req, res) => {
        const token = req.headers.authtoken;
        const {groupId} = req.params;
        const {text} = req.body;
        const user = await admin.auth().verifyIdToken(token);
        const group = await getGroup(groupId);

        if (!user|| !group.members.includes(user.uid)) {
            return res.status(401).json({ message: "Couldn't send message" });
        }
        await createMessage(groupId, user.uid, text);
        const updatedMessages = await getMessagesForGroup(groupId);
        return res.status(200).json({updatedMessages });
    }
}