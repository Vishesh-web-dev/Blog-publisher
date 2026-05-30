import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { blogPage, getAllPublishedBlogs } from "./contollers/showData.contollers.js";

const app = express();

//configrations
app.use(cors());
app.use(express.json()); //accept json from frontend
app.use(express.urlencoded());
app.use(express.static("public")); //files and images
app.use(cookieParser());

//bring routes
import userRouter from "./routes/user.routes.js"; //userRouter name changed since exported as default
import blogRouter from "./routes/blog.routes.js";
//routes declaration
app.use("/api/v1/user", userRouter);
app.use("/api/v1/blog", blogRouter);
//for normal user show blogs
app.get('/blogs/:url', blogPage);
app.get("/blogs", getAllPublishedBlogs);

export { app };