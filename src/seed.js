import mongoose from "mongoose";
import "dotenv/config";

import  connectDB  from "./db/db.js";

import User from "./models/User.js";
import Group from "./models/Group.js";
import Request from "./models/Request.js";
import Message from "./models/Message.js";

import { users, groups, requests, messages } from "./fake-data.js";

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Group.deleteMany({}),
    Request.deleteMany({}),
    Message.deleteMany({})
  ]);

  await User.insertMany(users);
  await Group.insertMany(groups);
  await Request.insertMany(requests);
  await Message.insertMany(messages);

  console.log("Database seeded successfully");

  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
