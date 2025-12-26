import Group from "../models/Group.js";
import {getUser} from "./getUser.js";
export const getGroup = async (groupId) => {
    try {
        const group = await Group.findOne({groupId});
        const owner = await getUser(group.ownerId);

        const populatedGroup = {
            ...group._doc,
            owner
        };
        return populatedGroup;

    } catch (error) {
        throw error;
    }
}