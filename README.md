## Code Structure

### Backend (`/backend`)
The backend is structured using a modular approach with separation of concerns:

  backend/
  ├── config/ # MongoDB connection (db.js)
  ├── controllers/ # Process request and validations
  ├── routes/ 
  ├── services/ # Core logic (download & transcription)
  ├── models/ # Mongoose schema for Transcription
  ├── tests/ # Jest + Supertest integration tests
  ├── app.js # Express app configuration


### Frontend (`/frontend`)
The frontend is a simple React app using functional components and hooks:
  frontend/
  ├── public/index.html
  ├── src/
  │ ├── components/TranscriptionForm.js
  │ ├── App.js # Main app layout
  │ └── index.js # Entry point
  ├── .env # API base URL

## Assumptions Made

- Transcription is mocked with a static string (`"This is transcribed text"`) as real audio processing is out of scope.
- URL validation is done both on the frontend and backend using the `URL` constructor.
- `GET /transcriptions` endpoint is not implemented, but can be easily added.

## Improvements for Production-Grade System

- 🔐 **Authentication & Authorization** (JWT or OAuth2)
- 🎧 **Real Audio Transcription** using services like OpenAI Whisper, AssemblyAI, or Google Cloud Speech-to-Text.
- 📦 **File Storage** with cloud providers (S3, Cloud Storage) instead of local disk.
- 📈 **Rate Limiting** and validation to prevent abuse.
- 🌍 **Dockerize** backend + frontend with `docker-compose`.

## 🎥 Walkthrough (Loom Video)
> https://www.loom.com/share/57c8fa3a8e4a4418b946e13e4486d3a5?sid=9a90c168-478a-481a-af88-d5f2b1498221

The video walks through:
- Code Structure Overview
- Frontend Folder Structure
- Application Functionality Demo

---

## Run the Project Locally

### Backend
cd backend
npm install
cp .env.example .env # Add MONGO_URI and PORT
nodemon app.js OR  node app.js

## Frontend
cd frontend
npm install
cp .env.example .env # Add REACT_APP_API_URL
npm start


## Payload 
POST /transcription
{
  "audioUrl": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
}

  
