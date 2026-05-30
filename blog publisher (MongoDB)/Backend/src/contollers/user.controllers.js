import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { User } from "../models/user.models.js";
import { ApiResponse } from "../utils/apiResponse.js";

const userLoginIn = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        throw new ApiError(401, "Incorrect Email");
    }
    const isCorrect = await user.isPasswordCorrect(password);


    if (isCorrect) {
        res.json(
            new ApiResponse(200, {
                access_token: user.email + "__%%__" + user.password + "__%%__" + user.userName,
                userName: user.userName
            }, "User Created Successfully")
        )

    } else {
        throw new ApiError(401, "Incorrect Password");
    }
})
const userSignUp = asyncHandler(async (req, res) => {
    const { userName, email, password, fullName } = req.body;

    const existedEmail = await User.findOne({ email });
    const existedUserName = await User.findOne({ userName });
    if (existedEmail || existedUserName) {
        throw new ApiError(409, "User Already Exist");
    }

    //upload in db
    const user = await User.create({
        userName,
        email,
        password,
        fullName,
    })

    const createdUser = await User.findById(user._id).select("-password");
    if (!createdUser) {
        throw new ApiError(500);
    }

    return res.json(
        new ApiResponse(200, createdUser, "User Logged In successfully")
    )
})

export { userSignUp, userLoginIn };