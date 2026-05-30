import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { connection } from "../db/sqldb.js";

const userBlogsData = asyncHandler(async (req, res) => {
    const userId = req.headers["id"];

    const [user] = await connection.execute(`select * from users where id=?`, [userId]);
    const [blogs] = await connection.execute(
        `
        SELECT b.*
        FROM blogs as b
        JOIN users as u ON b.createdBy = u.id
        WHERE u.userName = ?;
        `
        , [user[0].userName])

    if (!blogs || blogs.length === 0) {
        throw new ApiError(206, "No Blogs");
    }
    return res.json(
        new ApiResponse(200, blogs, "blogs Data")
    );
})

const allBlogsData = asyncHandler(async (req, res) => {

    const [blogs] = await connection.execute(`select * from blogs`);
    if (!blogs || blogs.length === 0) {
        throw new ApiError(206, "No Blogs");
    }
    return res.json(
        new ApiResponse(200, blogs, "blogs Data")
    );
})
const saveBlogData = asyncHandler(async (req, res) => {
    let attachments;

    let { urlSlug, createdBy, title, subText = "", body = "", status, authorName, modifiedByAuthorName = "", showAuthor, publishAt, messageAt, updatedBy } = req.body;
    //data modification
    urlSlug = urlSlug.toLowerCase()
    showAuthor === "false" ? showAuthor = 0 : showAuthor = 1;
    if (!publishAt) {
        publishAt = null;
    }
    if (!messageAt) {
        messageAt = null;
    }
    if (!updatedBy) {
        updatedBy = null;
    }

    //check url exists
    const [existedUrl] = await connection.execute(`select * from blogs where urlSlug = ?`, [urlSlug]);
    if (existedUrl.length) {
        throw new ApiError(409, "URL already Exists");
    }

    //image upon cloudinary
    const attachmentLocalPath = req.file?.path;
    const myFile = await uploadOnCloudinary(attachmentLocalPath);
    attachments = myFile;

    //create entry in db table blog
    let createdBlog;
    try {
        [createdBlog] = await connection.execute(
            `INSERT INTO blogs (urlSlug, createdBy, title, subText, body, attachments, status, authorName, modifiedByAuthorName, showAuthor, publishAt, messageAt, updatedBy) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [urlSlug, createdBy, title, subText, body, attachments, status, authorName, modifiedByAuthorName, showAuthor, publishAt, messageAt, updatedBy]
        );
        console.log('Blog created successfully:', createdBlog);
    } catch (error) {
        console.error('Error creating blog:', error);
    }
    return res.json(
        new ApiResponse(200, createdBlog[0], "Blog Data Stored Successfully")
    )
})

const updateBlogData = asyncHandler(async (req, res) => {
    let attachments;
    let { urlSlug, title, subText = "", body = "", status, modifiedByAuthorName, showAuthor, publishAt, messageAt, updatedBy } = req.body;
    //modification
    urlSlug = urlSlug.toLowerCase()
    showAuthor === "false" ? showAuthor = 0 : showAuthor = 1;
    if (!publishAt) {
        publishAt = null;
    }
    if (!messageAt) {
        messageAt = null;
    }
    if (!updatedBy) {
        updatedBy = null;
    }

    //upload on cloudinary
    const myFile = await uploadOnCloudinary(req.file?.path);
    attachments = myFile;

    let updatedBlog;
    try {
        let sql = `UPDATE blogs
           SET title = ?, subText = ?, body = ?, status = ?, modifiedByAuthorName = ?, showAuthor = ?, publishAt = ?, messageAt = ?, updatedBy = ?`;

        const values = [title, subText, body, status, modifiedByAuthorName, showAuthor, publishAt, messageAt, updatedBy];

        // Check if attachments is not null, then include it in the query and values
        if (attachments !== null) {
            sql += `, attachments = ?`;
            values.push(attachments);
        }

        sql += ` WHERE urlSlug = ?`;
        values.push(urlSlug);

        [updatedBlog] = await connection.execute(sql, values);

    } catch (error) {
        console.log(error.message);
    }
    if (updatedBlog) {
        return res.json(
            new ApiResponse(200, updatedBlog[0], "Updated successfully")
        )
    } else {
        throw new ApiError(409, "No Such Blog");
    }
})

const deleteBlogData = asyncHandler(async (req, res) => {
    const { urlSlug } = req.body;
    const [isDeleted] = await connection.execute(
        `DELETE FROM blogs WHERE urlSlug = ?`,
        [urlSlug]
    );

    if (isDeleted.affectedRows === 0) {
        throw new ApiError(404, "Blog not found"); // Blog with the specified URL slug doesn't exist
    } else {
        return res.json(
            new ApiResponse(200, isDeleted, "Deleted successfully")
        )
    }
})
export { userBlogsData, saveBlogData, updateBlogData, deleteBlogData, allBlogsData };