import dotnev from "dotenv";
import { app } from "./app.js";
import { app2 } from "./app2.js";
import { createUserSchema } from "./models/user.models.js";
import { createBlogSchema } from "./models/blog.models.js";

dotnev.config({
    path: "./env"
})


async function initializeDatabase() {
    try {
        await createUserSchema();
        await createBlogSchema();
        console.log("Database schema initialized successfully.");
        app.listen(process.env.PORT1 || 4000, () => {
            console.log("listning at api's port: " + process.env.PORT1);
        })
        app2.listen(process.env.PORT2 || 5000, () => {
            console.log("listning at users port: " + process.env.PORT2);
        })
    } catch (error) {
        console.error("Error initializing database schema:", error);
    }
}

initializeDatabase();



