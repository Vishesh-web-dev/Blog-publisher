import { asyncHandler } from "../utils/asyncHandler.js";
import { Blog } from "../models/blog.models.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const userBlogsData = asyncHandler(async (req, res) => {
    const createdBy = req.headers["id"];
    const blogs = await Blog.find({ createdBy }); //array
    if (!blogs || blogs.length === 0) {
        throw new ApiError(206, "No Blogs");
    }
    return res.json(
        new ApiResponse(200, blogs, "blogs Data")
    );
})

const allBlogsData = asyncHandler(async (req, res) => {

    const blogs = await Blog.find({});
    if (!blogs || blogs.length === 0) {
        throw new ApiError(206, "No Blogs");
    }
    return res.json(
        new ApiResponse(200, blogs, "blogs Data")
    );
})

const saveBlogData = asyncHandler(async (req, res) => {
    let attachments;

    let { urlSlug, createdBy, title, subText = "", body = "", status, authorName, modifiedByAuthorName, showAuthor, publishAt, messageAt, updatedBy } = req.body;
    urlSlug = urlSlug.toLowerCase()


    const existedUrl = await Blog.findOne({ urlSlug });
    if (existedUrl) {
        throw new ApiError(409, "URL already Exists");
    }
    //image upon cloudinary
    const attachmentLocalPath = req.file?.path;
    const myFile = await uploadOnCloudinary(attachmentLocalPath);
    attachments = myFile;


    //upload in db
    const blog = await Blog.create({
        urlSlug,
        createdBy,
        title,
        subText,
        body,
        attachments,
        status,
        authorName,
        modifiedByAuthorName,
        showAuthor,
        publishAt,
        messageAt,
        updatedBy
    })


    return res.json(
        new ApiResponse(200, blog, "Blog Data Stored Successfully")
    )
})

const updateBlogData = asyncHandler(async (req, res) => {
    let attachments;
    const { urlSlug, createdBy, title, subText, body, status, modifiedByAuthorName, showAuthor, publishAt, messageAt, updatedBy } = req.body;

    const myFile = await uploadOnCloudinary(req.file?.path);
    attachments = myFile;

    let updateObject = {
        createdBy,
        title,
        subText,
        body,
        status,
        modifiedByAuthorName,
        showAuthor,
        publishAt,
        messageAt,
        updatedBy
    };

    // Check if attachments is not null, then include it in the update object
    if (attachments !== null) {
        updateObject.attachments = attachments;
    }

    let blog;
    try {
        blog = await Blog.findOneAndUpdate(
            { urlSlug },
            { $set: updateObject },
            { new: true }
        );
    } catch (error) {
        throw new ApiError(409, "Url Already Exists");
    }

    if (blog) {
        return res.json(
            new ApiResponse(200, blog, "Updated successfully")
        )
    } else {
        throw new ApiError(409, "No Such Blog");
    }
})

const deleteBlogData = asyncHandler(async (req, res) => {
    const { urlSlug } = req.body;
    const isDeleted = await Blog.deleteOne({ urlSlug });
    if (isDeleted) {
        return res.json(
            new ApiResponse(200, isDeleted, "Deleted successfully")
        )
    } else {
        throw new ApiError(409, "No Such Blog");
    }
})
export { userBlogsData, saveBlogData, updateBlogData, deleteBlogData, allBlogsData };