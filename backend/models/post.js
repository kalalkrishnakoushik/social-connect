const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    userName: String,
    caption: String,
    imageUrl: String,

    likes: {
        type: Number,
        default: 0
    },

    comments: [
        {
            userName: String,
            text: String
        }
    ],

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Post", postSchema);