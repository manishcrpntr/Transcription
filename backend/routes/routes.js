const express = require("express");
const router = express.Router();
const autioController = require("../controller/audioController");

router.post("/transcription", autioController.createTranscription);

module.exports = router;