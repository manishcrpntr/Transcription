const mongoose = require("mongoose");
const connectDB = require('../config/db');

const audioModel = new mongoose.Schema({
  audioUrl: { type: String, required: true },
  transcription: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("audiomodel", audioModel);