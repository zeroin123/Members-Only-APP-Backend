import Request from '../models/Request.js'
import { getUser } from './getUser.js';

export async function getRequestsForGroup(groupId) {
    try {
        const requests = await Request.find({ groupId }).sort({ createdAt: 1 }).exec();
        const populatedRequests = await Promise.all(requests.map(async (request) => {
            const user = await getUser(request.userId);
            return {
                ...request._doc,
                userName: user ? user.fullName : null
            };
        }));
        return populatedRequests;
    } catch (error) {
        throw error;
    }
}