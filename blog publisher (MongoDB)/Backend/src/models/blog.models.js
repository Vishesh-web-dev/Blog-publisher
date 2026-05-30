import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
    urlSlug: {
        type: String,
        require: true,
        unique: true,
        lowerCase: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    title: {
        type: String,
        require: true
    },
    subText: {
        type: String,
        default: ""
    },
    body: {
        type: String,
        default: ""
    },
    attachments:
    {
        type: String, //cloudinary url
        default: ""
    }
    ,
    status: {
        type: String,
        enum: ["draft", "scheduled", "published"],
        require: true
    },
    authorName: {
        type: String,
        require: true
    },
    modifiedByAuthorName: {
        type: String,
        require: true
    },
    showAuthor: {
        type: Boolean,
        default: false
    },
    publishAt: {
        type: Date,
        default: null
    },
    messageAt: {
        type: Date,
        default: null
    }
}, { timestamps: true });

blogSchema.pre("save", function (next) {
    if (this.isNew) {
        this.updatedAt = null;
    } else {
        this.updatedAt = new Date();
    }
    next();
})
export const Blog = mongoose.model("Blog", blogSchema);