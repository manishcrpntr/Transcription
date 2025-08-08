import React, { useState } from "react";
import axios from "axios";

function TranscriptionForm() {
  const [audioUrl, setAudioUrl] = useState("");
  const [message, setMessage] = useState("");
  const [transcriptionId, setTranscriptionId] = useState("");
  const [loading,showLoading] = useState(false)

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setTranscriptionId("");

    if (!audioUrl.trim()) {
      setMessage("Please enter an audio URL.");
      return;
    }

    // Validate the URL
    if (!isValidUrl(audioUrl)) {
      setMessage("Invalid URL format.");
      return;
    }

    try {
      const URL = `${process.env.REACT_APP_API_URL}/transcription`;

        console.log("URL >>",URL)
        showLoading(true)
        const res = await axios.post(URL, { audioUrl });
        setTranscriptionId(res.data.id);
        showLoading(false)
        setMessage("Transcription submitted successfully!");
    } catch (err) {
      console.log(err);
      showLoading(false)
      setMessage("Failed to submit transcription. Try again later.");
    }
  };

  return (
    <div className="container" style={{ padding: 20 }}>
      <h2>VoiceOwl Transcription</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter audio URL"
          value={audioUrl}
          onChange={(e) => setAudioUrl(e.target.value)}
          style={{ width: "80%", padding: 8 }}
        />
        <button type="submit" disabled={loading} style={{ padding: 8, marginLeft: 10 }}>
          {loading ? 'Submitting..' : 'Submit' }
        </button>
      </form>

      {loading && <p style={{ marginTop: 20 }}>⏳ Transcribing audio, please wait...</p>}
      {message && <p style={{ marginTop: 20 }}>{message}</p>}
      {transcriptionId && (
        <p>
            Transcription ID: <strong>{transcriptionId}</strong>
        </p>
      )}
    </div>
  );
}

export default TranscriptionForm;
