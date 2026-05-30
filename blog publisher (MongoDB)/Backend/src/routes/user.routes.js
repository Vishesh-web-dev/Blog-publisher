import { Router } from "express";
import { userSignUp, userLoginIn } from "../contollers/user.controllers.js";
import { userData } from "../contollers/showData.contollers.js";
import { userBlogsData, saveBlogData, updateBlogData, deleteBlogData, allBlogsData } from "../contollers/crudBlog.controller.js";
import { upload } from "../middlewares/multer.middlewares.js";
const router = Router();

router.route("/signUp").post(userSignUp);
router.route("/login").post(userLoginIn);

router.route("/dashboard/userData").get(userData);
router.route("/dashboard/allBlogsData").get(allBlogsData);
router.route("/dashboard/userBlogsData").get(userBlogsData);

router.route("/dashboard/blog/save").post(upload.single("attachments"), saveBlogData);

router.route("/dashboard/blog/update").patch(upload.single("attachments"), updateBlogData);

router.route("/dashboard/blog/delete").delete(deleteBlogData);



export default router;