import Request from '../models/Request.js'
import Group from '../models/Group.js';

export async function acceptRequest(requestId) {
    try {
        const request = await Request.findOne({ requestId });
        if (!request) {
            throw new Error('Request not found');
        }

        await Request.deleteOne({ requestId });
        await Group.updateOne({ groupId: request.groupId },
             { $push: { members: request.userId } });
    } catch (error) {
        throw error;
    }
}