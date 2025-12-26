import Group from "../models/Group.js";
import { v4 as uuidv4 } from "uuid";

export const createGroup = async (name, ownerId) => {
  const group = await Group.create({
    groupId: uuidv4(),
    name,
    ownerId,
    members: [ownerId], 
  });

  return group;
};
