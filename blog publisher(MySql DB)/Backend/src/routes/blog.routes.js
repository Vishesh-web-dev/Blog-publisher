import { Router } from "express";
// import { blogPage } from "../contollers/showData.contollers.js"; 
import { scheduleBlogMail, publishBlog, cancelScheduledJobs } from "../contollers/cronJob.controller.js";

const router = Router();

router.route("/scheduleBlogMail").get(scheduleBlogMail);
router.route("/publishBlog").get(publishBlog);
router.route("/cancelScheduledJobs").get(cancelScheduledJobs);

export default router;