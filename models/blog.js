const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const blogSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    images: [
        {
            url: String,
            filename: String,
        }
    ],
    video: {
        url: String,
        filename: String,
    },
    location: String,
    category: {
        type: String,
        enum: ["Temple", "Nature", "Beach", "City"],
    },
    tags: [String],
    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    likes: [
        {
            type: Schema.Types.ObjectId,
            ref: "User",
        }
    ],
    comments: [
        {
            text: String,
            author: {
                type: Schema.Types.ObjectId,
                ref: "User",
            },
            createdAt: {
                type: Date,
                default: Date.now,
            }
        }
    ]
});

module.exports = mongoose.model("Blog", blogSchema);
