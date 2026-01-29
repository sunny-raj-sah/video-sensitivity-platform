const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const videoRoutes = require("./routes/videoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/videos", videoRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running 🚀" });
});

module.exports = app;
