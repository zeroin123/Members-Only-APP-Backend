import {getGroup} from './getGroup.js';
import {getMessagesForGroup} from "./getMessagesForGroup.js";


export const getMemberPopulatedGroup = async (groupId) => {
    try {
        const group = await getGroup(groupId);
        const messages = await getMessagesForGroup(groupId);
        const populatedGroup = {
            ...group,
            messages
        }
        return populatedGroup;
    } catch (error) {
        throw error;
    }
}