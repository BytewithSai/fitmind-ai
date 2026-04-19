

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { checkKeywords } = require("./keywordFilter");
const { classifyMessage } = require("./classifier");
const { getChatResponse } = require("./chatbot");

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(cors());


const chatSessions = {};


app.post("/chat", async (req, res) => {
  const { message, sessionId } = req.body;

  console.log(`\n[New Message] "${message}"`);

 
  if (!message || message.trim() === "") {
    return res.json({ 
      reply: "Please type a message!" 
    });
  }


  const keywordPassed = checkKeywords(message);
  
  if (!keywordPassed) {
    console.log("[Lock 1] BLOCKED — no fitness keywords");
    return res.json({
      reply: "I'm FitMind AI 💪 I can only help with fitness, workout, and nutrition questions. Please ask me something fitness related!"
    });
  }
  console.log("[Lock 1] PASSED");


  const classifierPassed = await classifyMessage(message);
  
  if (!classifierPassed) {
    console.log("[Lock 2] BLOCKED — classifier said NO");
    return res.json({
      reply: "I'm FitMind AI 💪 That question seems outside my fitness expertise. Ask me about workouts, nutrition, or fitness goals!"
    });
  }
  console.log("[Lock 2] PASSED");

  
  console.log("[Lock 3] Sending to FitMind AI...");
  
 
// Build history from what frontend sent
const rawHistory = req.body.history || [];

// Convert to Groq format (simple role + content)
const formattedHistory = rawHistory.map(msg => ({
  role: msg.role === 'model' ? 'assistant' : 'user',
  content: msg.text
}));

const reply = await getChatResponse(message, formattedHistory);

  console.log("[Response Sent]");
  return res.json({ reply });
});


app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════╗
  ║   FitMind AI Server Running!   ║
  ║   http://localhost:${PORT}        ║
  ╚════════════════════════════════╝
  `);
});