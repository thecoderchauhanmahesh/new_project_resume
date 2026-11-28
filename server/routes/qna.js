const express = require("express");
const { startChat } = require("../utils/geminiClient");
const { QNA_SYSTEM_CONTEXT } = require("../utils/prompts");

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { resumeText, question, history } = req.body;
    
    if (!resumeText || !question) {
      return res.status(400).json({ error: "resumeText and question are required" });
    }

    const systemContext = QNA_SYSTEM_CONTEXT + "\n\n" + resumeText;
    const chatSession = startChat(systemContext, history || []);

    // Optionally stream response here, but returning full text is simpler for standard API
    // If you prefer streaming, you would use askGeminiStream. Here we will use sendMessage.
    
    const result = await chatSession.sendMessage(question);
    
    if (result.response.promptFeedback?.blockReason) {
      throw new Error("Blocked: " + result.response.promptFeedback.blockReason);
    }
    
    res.json({ text: result.response.text() });
  } catch (error) {
    console.error("QnA error:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
