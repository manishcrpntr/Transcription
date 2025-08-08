const express = require('express');
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require('./config/db');
const transcriptionRoutes = require("./routes/routes");
const baseURL   = process.env.BASE_URL || 'http://localhost';
const port      = process.env.PORT || 5000;
dotenv.config();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/", transcriptionRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});


module.exports = app;