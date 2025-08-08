const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const express = require('express');
const transcriptionRoutes = require("../routes/routes");

const app = express();
app.use(express.json());
app.use("/", transcriptionRoutes);

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("POST /transcription", () => {
  it("should return 201 and an ID", async () => {
    const res = await request(app)
      .post("/transcription")
      .send({ audioUrl: "https://example.com/sample.mp3" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  it("should return 400 if audioUrl missing", async () => {
    const res = await request(app)
      .post("/transcription")
      .send({});

    expect(res.status).toBe(400);
  });
});
