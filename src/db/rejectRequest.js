import Request from '../models/Request.js'

export async function rejectRequest(requestId) {
    try {
        await Request.deleteOne({ requestId }).exec();
    } catch (error) {
        throw error;
    }
}