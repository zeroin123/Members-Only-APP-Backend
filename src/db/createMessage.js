import Message from "../models/Message.js";

export const createMessage = async (groupId, senderId, content) => {
    await Message.create({
        groupId,
        userId: senderId,
        text: content
    })
};