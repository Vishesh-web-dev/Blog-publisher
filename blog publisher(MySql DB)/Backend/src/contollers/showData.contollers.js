import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { connection } from "../db/sqldb.js";

const userData = asyncHandler(async (req, res) => {
    const user_access_token = req.headers["access_token"].split("access_token=")[1];
    const email = user_access_token.split("__%%__")[0];

    const [createdUser] = await connection.execute(`select *, NULL AS password from users WHERE email=?`, [email]);

    if (!createdUser.length) {
        throw new ApiError(500);
    }
    return res.json(
        new ApiResponse(200, createdUser[0], "user Data")
    )
})

const blogPage = asyncHandler(async (req, res) => {
    const urlSlug = req.params.url;
    try {
        let [blogData] = await connection.execute(
            `SELECT * FROM blogs WHERE urlSlug = ?`,
            [urlSlug]
        );
        blogData = blogData[0];
        if (!blogData) {
            const htmlPage =
                `
                            <!DOCTYPE html>
                            <html lang="en">

                            <head>
                                <meta charset="UTF-8">
                                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                <title>404 Error - Page Not Found</title>
                                <style>
                                    body {
                                        font-family: Arial, sans-serif;
                                        background-color: #f8f9fa;
                                        margin: 0;
                                        padding: 0;
                                        display: flex;
                                        justify-content: center;
                                        align-items: center;
                                        height: 100vh;
                                        text-align: center;
                                    }

                                    .container {
                                        max-width: 400px;
                                        padding: 20px;
                                        background-color: #fff;
                                        border-radius: 8px;
                                        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
                                    }

                                    h1 {
                                        font-size: 2em;
                                        margin-bottom: 20px;
                                        color: #dc3545;
                                    }

                                    p {
                                        font-size: 1.2em;
                                        color: #6c757d;
                                    }

                                    a {
                                        color: #007bff;
                                        text-decoration: none;
                                    }

                                    a:hover {
                                        text-decoration: underline;
                                    }
                                </style>
                            </head>

                            <body>
                                <div class="container">
                                    <h1>404 Error - Page Not Found</h1>
                                    <p>Sorry, the page you are looking for might have been removed or does not exist.</p>
                                </div>
                            </body>
                            </html>
            `
            res.status(200).send(htmlPage);

        } else {
            let nameOfTheAuthor = "Anonymous";
            if (blogData.showAuthor) {
                nameOfTheAuthor = blogData.authorName
            }
            if (blogData.status === "published") {
                const htmlPage =
                    `
                            <!DOCTYPE html>
                            <html lang="en">

                            <head>
                                <meta charset="UTF-8">
                                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                <title>Blog Page</title>
                                <style>
                                    body {
                                        font-family: Arial, sans-serif;
                                        margin: 0;
                                        padding: 0;
                                        background-color: #f8f9fa;
                                        height: 100vh;
                                        display: flex;
                                        flex-direction: column;
                                    }

                                    .container {
                                        max-width: 800px;
                                        margin: 0 auto;
                                        padding: 20px;
                                    }

                                    header {
                                        background-color: #343a40;
                                        color: #fff;
                                        padding: 20px;
                                        text-align: center;
                                    }

                                    main {
                                        background-color: #fff;
                                        flex: 1;
                                        padding: 20px;
                                        border-radius: 8px;
                                        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
                                        overflow: auto;
                                    }

                                    article {
                                        line-height: 1.6;
                                    }

                                    footer {
                                        background-color: #343a40;
                                        color: #fff;
                                        padding: 10px 20px;
                                        text-align: center;
                                    }

                                    footer small {
                                        font-style: italic;
                                    }

                                    .attachments {
                                        text-align: center;
                                        margin-top: 20px;
                                    }

                                    .attachments article {
                                        text-align: center;
                                    }

                                    .attachments a {
                                        color: #007bff;
                                        text-decoration: none;
                                    }
                                </style>
                            </head>

                            <body>
                                <header>
                                    <div class="container">
                                        <h1 id="title">${blogData.title}</h1>
                                        <p id="subText">${blogData.subText}</p>
                                    </div>
                                </header>
                                <main>
                                    <div class="container">
                                        <article>
                                            <p id="bodyText">${blogData.body}</p>
                                        </article>
                                    </div>
                                </main>
                                <div class="attachments">
                                    <article>
                                        <a href='${blogData.attachments}' id="downloadLink" download>Download Attachments</a>
                                    </article>
                                </div>
                                <footer>
                                    <div class="container">
                                        <small id="author">Author: ${nameOfTheAuthor}</small>
                                    </div>
                                </footer>
                                <script>
                                    const aTag = document.getElementById("downloadLink");
                                    if (!aTag.href.includes("res.cloudinary.com")) {
                                        aTag.parentElement.parentElement.style.display = "none";
                                    }
                                </script>
                            </body>
                            </html>
            `
                res.status(200).send(htmlPage);

            }
        }
    } catch (error) {
        res.status(400).json({ error: error.message })
        new ApiError(409, "No Such Blog");
    }
})

const getAllPublishedBlogs = asyncHandler(async (req, res) => {
    const html = `
                <!DOCTYPE html>
                <html lang="en">

                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>All Published Blogs</title>
                    <style>
                        * {
                            margin: 0;
                            padding: 0;
                            box-sizing: border-box;
                        }

                        body {
                            font-family: Arial, sans-serif;
                            background-color: #f8f9fa;
                            display: flex;
                            flex-direction: column;
                            min-height: 100vh;
                            margin: 0;
                        }

                        header {
                            background-color: #0099ff;
                            color: white;
                            text-align: center;
                            padding: 20px 0;
                        }

                        main {
                            flex: 1;
                            padding: 20px;
                        }

                        table {
                            width: 100%;
                            border-collapse: collapse;
                            background-color: white;
                            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                        }

                        th,
                        td {
                            padding: 15px;
                            text-align: left;
                            border-bottom: 1px solid #ddd;
                        }

                        th {
                            background-color: #333;
                            color: white;
                        }

                        tbody tr:nth-child(even) {
                            background-color: #f2f2f2;
                        }

                        a.titleLink {
                            color: #007bff;
                            text-decoration: none;
                        }

                        a.titleLink:hover {
                            text-decoration: underline;
                        }

                        footer {
                            background-color: #343a40;
                            color: white;
                            text-align: center;
                            padding: 10px 0;
                        }
                    </style>
                </head>

                <body>
                    <header>
                        <h1>All Published Blogs</h1>
                    </header>
                    <main>
                        <table id="table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>URL Slug</th>
                                    <th>Author Name</th>
                                    <th>Created At</th>
                                    <th>Modified By</th>
                                    <th>Updated At</th>
                                    <th>Publish At</th>
                                </tr>
                            </thead>
                            <tbody>

                            </tbody>
                        </table>
                    </main>
                    <footer>
                        <p>&copy; 2024 Rapid Page Builder</p>
                    </footer>
                    <script>
                        function formatTime(timeString) {
                            const date = new Date(timeString);

                            const day = date.getDate();
                            const month = date.getMonth() + 1;
                            const year = date.getFullYear();

                            let hours = date.getHours();
                            const minutes = date.getMinutes();
                            const ampm = hours >= 12 ? 'pm' : 'am';
                            const formattedHours = hours % 12 || 12;
                            const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
                            const formattedTime = formattedHours + ":" + formattedMinutes + " " + ampm;

                            const formattedDateString = day + "/" + month + "/" + year + ", " + formattedTime;

                            return formattedDateString;
                        }

                        function createTableCell(tagName, className, innerHTML) {
                            const cell = document.createElement(tagName);
                            cell.classList.add(className);
                            cell.innerHTML = innerHTML;
                            return cell;
                        }

                        function displayPublishedBlogs(publishedBlogs) {
                            const tableBody = document.querySelector("tbody");

                            publishedBlogs.forEach((blog) => {
                                const { title, urlSlug, authorName, modifiedByAuthorName, createdAt, updatedAt, publishAt } = blog;

                                const tr = document.createElement("tr");

                                const titleCell = document.createElement("td");
                                const titleLink = document.createElement("a");
                                titleLink.classList.add("titleLink");
                                titleLink.href = "http://localhost:5000/blogs/" + urlSlug;
                                titleLink.target = "_blank";
                                titleLink.innerText = title;

                                const urlSlugCell = createTableCell("td", "urlSlug", urlSlug);
                                const authorNameCell = createTableCell("td", "authorName", authorName);
                                const createdAtCell = createTableCell("td", "createdAtCell", formatTime(createdAt));
                                const modifiedByAuthorNameCell = createTableCell("td", "modifiedAuthorName", modifiedByAuthorName || "");
                                const updatedAtCell = createTableCell("td", "updatedAt", formatTime(updatedAt));
                                const publishAtCell = createTableCell("td", "publishAt", publishAt ? formatTime(publishAt) : "");

                                titleCell.append(titleLink);
                                tr.append(titleCell, urlSlugCell, authorNameCell, createdAtCell, modifiedByAuthorNameCell, updatedAtCell, publishAtCell);
                                tableBody.appendChild(tr);
                            });
                        }

                        async function getAllUsersBlogs() {
                            const response = await fetch('http://localhost:4000/api/v1/user/dashboard/allBlogsData', {
                                method: 'GET',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                            });
                            return await response.json();
                        }

                        getAllUsersBlogs().then((allBlogs) => {
                            const publishedBlogs = allBlogs.data.filter((blog) => blog.status === "published");
                            displayPublishedBlogs(publishedBlogs);
                        });

                    </script>
                </body>

                </html>
                `
    res.status(200).send(html);
})

export { userData, blogPage, getAllPublishedBlogs };