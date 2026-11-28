const express = require("express");
const { askGemini } = require("../utils/geminiClient");
const { RESUME_REWRITE_PROMPT } = require("../utils/prompts");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;
    
    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: "resumeText and jobDescription are required" });
    }

    const prompt = RESUME_REWRITE_PROMPT + `Original Resume: ${resumeText}\n\nTarget Job Description: ${jobDescription}`;
    const responseText = await askGemini(prompt);

    res.json({ updatedResume: responseText });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
