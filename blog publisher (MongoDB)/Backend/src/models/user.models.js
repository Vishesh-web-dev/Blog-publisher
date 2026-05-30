import mongoose from 'mongoose';
import bcrypt from "bcrypt";
const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    email: {
        type: String,
        require: [true, "email is required"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        require: true
    },
}, { timestamps: true });

//pre hook runs just before data update and run next when work is done (flag)
userSchema.pre("save", async function (next) {
    if (this.isModified('password')) {
        try {
            this.password = await bcrypt.hash(this.password, 10);
            next();
        } catch (error) {
            next(error);
        }
    }
    next();
});

//check password
userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
}

export const User = mongoose.model("User", userSchema);