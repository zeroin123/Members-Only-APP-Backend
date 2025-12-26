import Group from "../models/Group.js";
import { getUser } from "./getUser.js";

export const getUserGroups = async (userId) => {
  const groups = await Group.find({
    $or: [
      { ownerId: userId },
      { members: userId },
    ],
  });


  const populatedGroups = await Promise.all(
    groups.map(async (group) => {
      const owner = await getUser(group.ownerId);

      return {
        ...group._doc,
        ownerName: owner ? owner.fullName : null,
      };
    })
  );

  return populatedGroups;
};
