const mongoose = require("mongoose");

const friendSchema = new mongoose.Schema({
    senderEmail: String,
    receiverEmail: String,
    status: {
        type: String,
        default: "pending"
    }
});

module.exports = mongoose.model("Friend", friendSchema);