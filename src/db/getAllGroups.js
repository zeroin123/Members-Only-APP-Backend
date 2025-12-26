import Group from "../models/Group.js";
import {getUser} from "./getUser.js";

export const getAllGroups = async () => {
    try {
        const groups = await Group.find();
        const populatedGroups = await Promise.all(groups.map( async (group) => {
            const owner = await getUser(group.ownerId);
            return {
                ...group._doc,
                ownerName: owner ? owner.fullName : null
            };
        }));
        return populatedGroups;
    } catch (error) {
        throw error;
    }
}