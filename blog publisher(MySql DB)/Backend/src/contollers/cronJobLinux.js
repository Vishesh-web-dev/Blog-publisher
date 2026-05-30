import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import nodemailer from "nodemailer";
import mysql from 'mysql2/promise';

const mail = async (urlSlug) => {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'vishesh',
        database: 'rapidBuilder',
        password: "Vishesh@1234"
    });
    let [blog] = await connection.execute(
        `SELECT * FROM blogs WHERE urlSlug = ?`,
        [urlSlug]
    );
    blog = blog[0];

    const { createdBy, updatedBy } = blog;

    let [user] = await connection.execute(
        `SELECT * FROM users WHERE id = ?`,
        [createdBy]
    );
    user = user[0];

    let [modifiedByUser] = await connection.execute(
        `SELECT * FROM users WHERE id = ?`,
        [updatedBy]
    );
    modifiedByUser = modifiedByUser[0];

    let modifiedByUserEmail = ""
    if (modifiedByUser) {
        modifiedByUserEmail = modifiedByUser.email;
    }
    // const 
    const transporter = nodemailer.createTransport({
        service: "gmail",
        host: "smtp.gmail.com",
        port: 587,
        secure: false, // Use `true` for port 465, `false` for all other ports
        auth: {
            user: "visheshshrivastava2002@gmail.com",
            pass: "xjwf sxts wsxq jmoz", //app pass from gmail account
        },
    });

    let info = await transporter.sendMail({
        from: {
            name: "Vishesh",
            address: process.env.MY_EMAIL
        },
        to: `${user.email},${modifiedByUserEmail}`, // list of receivers
        subject: "Scheduled Blog Timing", // Subject line
        text: "Your Blog Will Be Publish At", // plain text body
        html: `<!DOCTYPE html>
                <html lang="en">

                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Email Template</title>
                    <style>
                        /* Reset styles */
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: Arial, sans-serif;
                            background-color: #f4f4f4;
                        }

                        /* Container styles */
                        .container {
                            max-width: 600px;
                            margin: 0 auto;
                            padding: 20px;
                            background-color: #171725;
                            color: #ffffff;
                            border-radius: 10px;
                            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                        }

                        /* Header styles */
                        .header {
                            display: flex;
                            flex-direction: row;
                            justify-content: center;
                            align-items: center;
                            text-align: center;
                            margin-bottom: 20px;
                        }

                        .header img {
                            max-width: 150px;
                            height: auto;
                        }

                        .header h1 {
                            margin-top: 10px;
                            font-size: 24px;
                            color: #ffffff;
                            font-family: "Outfit", Arial, sans-serif;
                            /* Using custom font */
                        }

                        /* Content box styles */
                        .content-box {
                            padding: 20px;
                            background-color: #4F46E5;
                            border-radius: 5px;
                            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                            margin-bottom: 20px;
                        }

                        .content-box h2 {
                            margin-bottom: 10px;
                            color: #ffffff;
                        }

                        .content-box p {
                            color: #ffffff;
                        }

                        .content-box ul {
                            margin-top: 10px;
                            padding-left: 20px;
                        }

                        .content-box ul li {
                            margin-bottom: 5px;
                            color: #ffffff;
                        }

                        .content-box a {
                            color: #ffffff;
                            text-decoration: none;
                            background-color: #4F46E5;
                            padding: 5px 10px;
                            border-radius: 5px;
                        }

                        .content-box a:hover {
                            text-decoration: underline;
                        }

                        /* Footer styles */
                        .footer {
                            text-align: center;
                            margin-top: 20px;
                        }

                        .footer img {
                            width: 30px;
                            margin: 0 10px;
                            vertical-align: middle;
                        }

                        /* Media queries */
                        @media screen and (max-width: 600px) {
                            .container {
                                width: 100%;
                                border-radius: 0;
                            }
                        }
                    </style>
                </head>

                <body>
                    <div class="container">
                        <!-- Header with logo and company name -->
                        <div class="header">
                            <svg width="49" height="49" viewBox="0 0 49 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M28.1581 11.2937C29.0585 12.121 26.2358 12.4617 23.2671 21.0758C19.8847 30.9066 21.6124 34.5323 23.2184 36.99C24.3621 38.742 19.3007 38.0363 18.3274 37.063C14.7503 33.5833 19.5197 28.9842 16.6483 27.9379C14.507 27.1349 16.8673 34.6296 15.1153 34.289C11.4896 33.559 10.3459 25.7965 10.5163 23.4362C10.7353 20.1998 12.0736 20.3215 13.266 18.8371C14.507 17.3284 14.945 15.3574 15.9183 13.6784C17.3053 11.2693 25.8708 9.20098 28.1581 11.2937ZM21.1987 17.5718C22.0504 16.1361 22.5371 14.6274 21.1257 16.2091C18.887 18.7154 14.7016 25.6262 18.011 25.1882C20.2984 24.8718 19.4467 20.5161 21.1987 17.5718Z"
                                    fill="#4F46E5" />
                                <path
                                    d="M38.5035 23.6827C38.4305 26.846 26.0447 25.7024 29.3784 28.9387C32.2011 31.6641 34.8291 26.116 37.4571 26.408C39.0145 26.5784 38.4305 28.5494 38.1142 29.5957C36.7271 34.1705 31.9577 38.5748 27.164 38.5748C21.7133 38.5748 22.1513 27.2354 24.171 21.3953C26.7747 13.9005 29.5001 11.5158 31.1547 12.0999C34.7805 13.3409 38.4305 17.8913 38.0168 21.152C37.7248 23.488 26.9694 23.123 29.427 24.4127C31.3007 25.386 38.5278 22.685 38.5035 23.6827Z"
                                    fill="#4F46E5" />
                            </svg>
                            <p class="heading">
                                Rapid Page Builder
                            </p>
                        </div>
                        <!-- Content box -->
                        <section class="content-box">
                            <h2>${user.userName}</h2>
                            <p>We are excited to inform you that your new blog post has been scheduled for publishing.</p>
                            <p>Check out the details below:</p>
                            <ul>
                                <li><strong>Blog Title:</strong>${blog.title}</li>
                                <li><strong>Published At:</strong> <span
                                        style="background-color: #4F46E5;">${blog.publishAt.toString()}</span></li>
                                <li><strong>Link:</strong> <a href="http://localhost:4000/blog/" + ${urlSlug}>Visit your Blog from here after published.</a></li>
                            </ul>
                        </section>

                        <!-- Footer with social media logos -->
                        <footer class="footer">
                            <a href="#"><img src="facebook.png" alt="Facebook"></a>
                            <a href="#"><img src="twitter.png" alt="Twitter"></a>
                            <a href="#"><img src="linkedin.png" alt="LinkedIn"></a>
                            <a href="#"><img src="instagram.png" alt="Instagram"></a>
                        </footer>
                    </div>
                </body>
                </html>`,
    })
    connection.end();
    console.log(info.messageId, "email sent");
}

const sendBlogMail = async (req, res) => {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'vishesh',
        database: 'rapidBuilder',
        password: "Vishesh@1234"
    });
    const [allBlogs] = await connection.execute(
        'select urlSlug,messageAt,sentEmail from blogs'
    )
    allBlogs.forEach(async (blog) => {
        const parsedDate = new Date(blog.messageAt);
        if (isNaN(parsedDate.getTime())) {
            connection.end();
            throw new ApiError(400, "Invalid date provided in request body");
        }

        const time = parsedDate.getTime();
        const currTime = Date.now();

        if (currTime >= time && !blog.sentEmail) {
            await connection.execute(
                `UPDATE blogs SET sentEmail = ? WHERE urlSlug = ?`,
                [1, blog.urlSlug]
            );
            await mail(blog.urlSlug);
            connection.end();
            return new ApiResponse(200, { "EmailSentUrl": blog.urlSlug }, "Mail Sent Successfully");
        }
    })
    connection.end();
    return new ApiResponse(200, {}, "No mail to Send");
};

const publishBlog = async (req, res) => {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'vishesh',
        database: 'rapidBuilder',
        password: "Vishesh@1234"
    });
    const [allBlogs] = await connection.execute(
        'select urlSlug,messageAt,status from blogs'
    )
    allBlogs.forEach(async (blog) => {
        const parsedDate = new Date(blog.messageAt);
        if (isNaN(parsedDate.getTime())) {
            connection.end();
            throw new ApiError(400, "Invalid date provided in request body");
        }

        const time = parsedDate.getTime();
        const currTime = Date.now();

        if (currTime >= time && blog.status !== "published") {
            const status = "published";
            await connection.execute(
                `UPDATE blogs SET status = ? WHERE urlSlug = ?`,
                [status, blog.urlSlug]
            );
            console.log("page published");
            connection.end();
            return new ApiResponse(200, { "publishedPageUrl": blog.urlSlug }, "Job Scheduled Successfully");
        }
    })
    connection.end();
    return new ApiResponse(200, {}, "No mail to Send");
};
async function run() {
    const res = await sendBlogMail();
    const res2 = await publishBlog();
}
run();
