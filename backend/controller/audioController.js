const audioService = require("../service/audioService");

async function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
}

const audioController = {
    async createTranscription(req, res) {
      try {
        const audioUrl = req.body?.audioUrl;
        if (!audioUrl) return res.status(400).json({ message: "audioUrl is required" });
        if (!await isValidUrl(audioUrl)) return res.status(400).json({ message: "Invalid Audio URL" });
    
        const id = await audioService.createTranscription(audioUrl);
        res.status(201).json({ id });
      } catch (err) {
        console.log(err);
        res.status(500).json({ error: err?.message });
      }
    },
    // We can add more methods here as needed for Controller
}

module.exports = audioController;