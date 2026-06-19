const express = require("express");
const Post = require("../models/post");

const router = express.Router();

// Create Post
router.post("/create", async (req, res) => {
    try {
        const { userName, caption, imageUrl } = req.body;

        const newPost = new Post({
            userName,
            caption,
            imageUrl
        });

        await newPost.save();

        res.status(201).json({
            message: "Post created successfully",
            post: newPost
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// Get All Posts
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// Like Post
router.put("/like/:id", async (req, res) => {
    try {
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { $inc: { likes: 1 } },
            { new: true }
        );

        res.json({
            message: "Post liked",
            post
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Comment Post
router.put("/comment/:id", async (req, res) => {
    try {
        const { userName, text } = req.body;

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            {
                $push: {
                    comments: {
                        userName,
                        text
                    }
                }
            },
            { new: true }
        );

        res.json({
            message: "Comment added",
            post
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;