import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./db/db.js";
import { routes } from "./routes/index.js";
import bodyParser from "body-parser";
import admin from 'firebase-admin';
import fs from "fs";

const credentials = JSON.parse(
  fs.readFileSync(new URL("./credentials.json", import.meta.url))
);

admin.initializeApp({
  credential: admin.credential.cert(credentials)
});

const app = express();
const PORT = 8080;

app.use(bodyParser.json());

routes.forEach(route => {
  app[route.method](route.path, route.handler);
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is listening on port 8080");
  });
});
