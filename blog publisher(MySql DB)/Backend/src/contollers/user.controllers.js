import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { connection } from "../db/sqldb.js";
import bcrypt from "bcrypt";

const userLoginIn = asyncHandler(async (req, res) => {
    let { email, password } = req.body;
    email = email.toLowerCase();
    const [user] = await connection.execute(`select * from users where email = ?`, [email]);

    if (!user.length) {
        throw new ApiError(401, "Incorrect Email");
    }

    let isCorrect;
    try {
        isCorrect = await bcrypt.compare(password, user[0].password);
    } catch (error) {
        console.log(error.message);
    }

    if (isCorrect) {
        res.json(
            new ApiResponse(200, {
                access_token: user[0].email + "__%%__" + user[0].password + "__%%__" + user[0].userName,
                userName: user[0].userName
            }, "User LoggedIn Successfully")
        )
    } else {
        throw new ApiError(401, "Incorrect Password");
    }
})
const userSignUp = asyncHandler(async (req, res) => {
    let { userName, email, password } = req.body;

    userName = userName.toLowerCase();
    email = email.toLowerCase();

    const [existedEmail] = await connection.execute(`select * from users where email = ?`, [email]);
    const [existedUserName] = await connection.execute(`select * from users where email = ?`, [userName]);

    if (existedEmail.length || existedUserName.email) {
        throw new ApiError(409, "User Already Exist");
    }

    try {
        password = await bcrypt.hash(password, 10);
    } catch (error) {
        console.log(error.message);
    }

    await connection.execute(
        `INSERT INTO users (userName, email, password) VALUES (?, ?, ?)`,
        [userName, email, password]
    )

    const [createdUser] = await connection.execute(`select *, NULL AS password from users WHERE email=?`, [email]);

    if (!createdUser.length) {
        throw new ApiError(500);
    }
    return res.json(
        new ApiResponse(200, createdUser[0], "User Signed In successfully")
    )
})

export { userSignUp, userLoginIn };