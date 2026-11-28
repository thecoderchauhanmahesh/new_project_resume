const { GoogleGenerativeAI } = require("@google/generative-ai");

let genAI = null;
let model = null;

function initGemini() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  }
}

async function askGemini(prompt, retries = 3) {
  initGemini();
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      
      if (result.response.promptFeedback?.blockReason) {
        throw new Error("Blocked: " + result.response.promptFeedback.blockReason);
      }
      
      return result.response.text();
    } catch (error) {
      const is429 = error.status === 429 || error.message?.includes("429");
      if (is429 && attempt < retries) {
        const delay = Math.pow(2, attempt + 1) * 1000; // 2s, 4s, 8s
        console.log(`Rate limited. Retrying in ${delay / 1000}s (attempt ${attempt + 1}/${retries})...`);
        await new Promise(r => setTimeout(r, delay));
        continue;
      }
      throw error;
    }
  }
}

function startChat(systemContext, frontendHistory = []) {
  initGemini();
  
  // Format history from frontend format to Gemini format
  const history = [
    {
      role: "user",
      parts: [{ text: systemContext }],
    },
    {
      role: "model",
      parts: [{ text: "Understood. I have read the resume and I'm ready to answer questions." }],
    },
    ...frontendHistory.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }))
  ];

  return model.startChat({ history });
}

async function askGeminiStream(prompt) {
  initGemini();
  const result = await model.generateContentStream(prompt);
  return result.stream;
}

// Utility to parse Gemini JSON output which might contain markdown fences
function parseGeminiJSON(text) {
  try {
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (error) {
    console.error("Failed to parse Gemini response as JSON:", text);
    throw new Error("Failed to parse AI response into JSON format.");
  }
}

module.exports = {
  askGemini,
  startChat,
  askGeminiStream,
  parseGeminiJSON
};
