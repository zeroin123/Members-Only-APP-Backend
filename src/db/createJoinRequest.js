import Request from "../models/Request.js";
import { v4 as uuidv4 } from "uuid";

export const createJoinRequest = async (userId, groupId, message) => {
    await Request.create({requestId:uuidv4(), userId, groupId});
}