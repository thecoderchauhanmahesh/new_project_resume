const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

// Use __dirname so .env is always found relative to this file, not the process CWD
dotenv.config({ path: path.resolve(__dirname, "../.env") });


const analyzeRoutes = require("./routes/analyze");
const qnaRoutes = require("./routes/qna");
const updateRoutes = require("./routes/update");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Routes
app.use("/api/analyze", analyzeRoutes);
app.use("/api/qna", qnaRoutes);
app.use("/api/update", updateRoutes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
