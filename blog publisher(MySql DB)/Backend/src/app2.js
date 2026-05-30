import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { blogPage, getAllPublishedBlogs } from "./contollers/showData.contollers.js";

const app2 = express();

//configrations
app2.use(cors());
app2.use(express.json()); //accept json from frontend
app2.use(express.urlencoded());
app2.use(express.static("public")); //files and images
app2.use(cookieParser());


//for normal user show blogs
app2.get('/blogs/:url', blogPage);
app2.get("/blogs", getAllPublishedBlogs);

export { app2 };