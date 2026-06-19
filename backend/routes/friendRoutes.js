const express = require("express");
const Friend = require("../models/friend");

const router = express.Router();

// Send Friend Request
router.post("/send", async (req, res) => {
    try {
        const { senderEmail, receiverEmail } = req.body;

        const request = new Friend({
            senderEmail,
            receiverEmail
        });

        await request.save();

        res.json({
            message: "Friend request sent",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// View All Requests
router.get("/", async (req, res) => {
    const requests = await Friend.find();
    res.json(requests);
});

// Accept Request
router.put("/accept/:id", async (req, res) => {
    try {
        const request = await Friend.findByIdAndUpdate(
            req.params.id,
            { status: "accepted" },
            { new: true }
        );

        res.json({
            message: "Friend request accepted",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;