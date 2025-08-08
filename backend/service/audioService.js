const audioModel = require("../model/audioModel");

async function downloadAudio(url, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      await new Promise((res) => setTimeout(res, 300)); // Add some delay
      if (Math.random() < 0.7) throw new Error("Mock download failure");
      console.log(`Downloaded from: ${url}`);
      // We can write a logic to download the audio file and store it in the file system
      // For now, we just log the URL
      return;
    } catch (err) {
      if (attempt === retries - 1) throw new Error("Download failed after retries");
    }
  }
}

const audioService = {
    async createTranscription(audioUrl) {
      await downloadAudio(audioUrl);
      const transcription = "This is dummy transcribed text";
      const record = await audioModel.create({ audioUrl, transcription });
      return record._id.toString();
    },
    // We can add other methods as needed
}

module.exports = audioService;