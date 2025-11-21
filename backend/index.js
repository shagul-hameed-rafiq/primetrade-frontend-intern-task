// backend/index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- middleware
app.use(cors());
app.use(express.json()); // body parser for JSON

// --- connect to mongodb
const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/liftu";
mongoose
  .connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connect error:", err.message || err);
    process.exit(1);
  });

// --- routes
// mount auth first
const authRouter = require("./routes/auth");
app.use("/api/auth", authRouter);

// mount notes and tasks BEFORE the /api catch-all
app.use("/api/notes", require("./routes/notes"));
app.use("/api/tasks", require("./routes/tasks"));

// optional: a health endpoint
app.get("/api/health", (req, res) => res.json({ ok: true }));

// catch-all 404 JSON for API routes (helps debugging)
app.use("/api", (req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.path}` });
});

// start server (always after mounting routes)
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
