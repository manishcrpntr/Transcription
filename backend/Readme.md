## VoiceOwl Evaluation Backend
### Features
- POST `/transcription`: Accepts audioUrl, mocks download and transcription, stores in MongoDB.
- Retry logic for downloads.
- Error handling and validation.
- Jest-based unit tests.
- Clean structure (MVC style).

### Improvements
- Database must be password protected.
- We can create seperate .env files for different environment
- Download audio file in file system.
- Use a more robust library for transcription (e.g. Google Cloud Speech-to-Text)
- Play audio button and show transcription sync with audio.


### 🔧 Tech Stack
- Node.js + TypeScript
- Express
- MongoDB
- Jest + Supertest

### 🏁 Run Locally
```bash
cd backend
npm install
nodemon app.js/ node app.js
npm test