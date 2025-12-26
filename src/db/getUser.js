import User from "../models/User.js";

export const getUser = async (userId) => {
    try {
        const user = await User.findOne({uid:userId});
        return user;
    } catch (error) {
        throw error;
    }
}