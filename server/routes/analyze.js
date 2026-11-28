const express = require("express");
const multer = require("multer");
const { extractText } = require("../utils/pdfParser");
const { askGemini, parseGeminiJSON } = require("../utils/geminiClient");
const { ATS_EVALUATOR_PROMPT, JD_MATCH_PROMPT } = require("../utils/prompts");

const router = express.Router();
const upload = multer({ 
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE_MB || 5) * 1024 * 1024 } 
});

// Endpoint to upload a resume and extract text
router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const text = await extractText(req.file.buffer, req.file.mimetype);
    res.json({ text });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint for ATS Score Analysis
router.post("/ats", async (req, res) => {
  try {
    const { resumeText } = req.body;
    if (!resumeText) return res.status(400).json({ error: "resumeText is required" });

    const prompt = ATS_EVALUATOR_PROMPT + "\n\n" + resumeText;
    const responseText = await askGemini(prompt);
    const parsedData = parseGeminiJSON(responseText);

    res.json(parsedData);
  } catch (error) {
    console.error("ATS Analysis error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint for JD Match Score
router.post("/jd-score", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;
    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: "resumeText and jobDescription are required" });
    }

    const prompt = JD_MATCH_PROMPT + `Resume: ${resumeText}\n\nJob Description: ${jobDescription}`;
    const responseText = await askGemini(prompt);
    const parsedData = parseGeminiJSON(responseText);

    res.json(parsedData);
  } catch (error) {
    console.error("JD Score Analysis error:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
