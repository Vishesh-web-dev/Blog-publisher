import dotnev from "dotenv";
import connectDB from "./db/db.js";
import { app } from "./app.js";

dotnev.config({
    path: "./env"
})

connectDB().then(() => {
    app.listen(process.env.PORT || 4000, () => {
        console.log("listning at port: " + process.env.PORT);
    })
}).catch((err) => {
    console.log("db Connection failed");
})
