// server/models/Message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  recipient: String,
  message: String,
  song: String,
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);
