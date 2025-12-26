import Message from '../models/Message.js'
import { getUser } from './getUser.js';

export async function getMessagesForGroup(groupId) {
    try {
        const messages = await Message.find({ groupId }).sort({ createdAt: 1 }).exec();
        const populatedMessages = await Promise.all(messages.map(async (message) => {
            const user = await getUser(message.userId);
            return {
                ...message._doc,
                userName: user ? user.fullName : null
            };
        }));
        return populatedMessages;
    } catch (error) {
        throw error;
    }
}