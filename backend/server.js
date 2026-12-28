const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db.js");
const registerRoute = require('./routes/authRoutes.js');

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth",registerRoute);

app.get("/api/health-server", (req, res) => {
  res.json({ status: "OK" });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
