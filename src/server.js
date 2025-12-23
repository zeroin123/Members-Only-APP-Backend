import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./db/db.js";
import { routes } from "./routes/index.js";
import bodyParser from "body-parser";
import * as admin from 'firebase-admin';
import credentials from './credentials.json';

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
