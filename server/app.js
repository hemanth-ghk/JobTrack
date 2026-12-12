const express = require("express");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "JobTrack API is running"
  });
});

app.use("/api/applications", applicationRoutes);

module.exports = app;
