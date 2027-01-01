import express from "express";
import { JSON_LIMIT, URLENCODED_LIMIT } from "./constants.js";
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    Credential: true
}));

app.use(express.json({limit: JSON_LIMIT}));
app.use(express.urlencoded({limit: URLENCODED_LIMIT}));
app.use(express.static("public"));
app.use(cookieParser());

export { app };