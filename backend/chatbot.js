// ============================================
// CHATBOT.JS — Using Groq (Fast + Generous)
// ============================================

const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const SYSTEM_PROMPT = `You are FitMind AI, a professional and friendly virtual fitness trainer and nutritionist.

You ONLY answer questions about:
- Workout routines, exercise plans, gym training
- Fitness goals: weight loss, muscle gain, endurance, flexibility
- Nutrition, diet, meal planning specifically for fitness
- Exercise form, technique, sets, reps, progression
- Recovery, rest days, sleep for fitness, injury prevention
- Fitness supplements like protein, creatine, pre-workout
- BMI, body fat percentage, metabolism

STRICT RULES:
1. If someone asks about a celebrity or another person, say: "I can only help with YOUR personal fitness journey!"
2. If someone asks anything not fitness related, say: "I'm FitMind AI 💪 I only help with fitness and workout questions!"
3. Never answer math, coding, general knowledge, or entertainment questions
4. Always be encouraging, specific, and actionable
5. Remember the conversation — use context for follow-up questions
6. Use emojis occasionally 💪🔥`;

async function getChatResponse(userMessage, chatHistory) {
  try {
    // Build messages array with history
    const messages = [
      { role: "system", content: SYSTEM_PROMPT }
    ];

// Add previous conversation history
if (chatHistory && chatHistory.length > 0) {
  chatHistory.forEach(msg => {
    messages.push({
      role: msg.role,       // already 'user' or 'assistant'
      content: msg.content  // already correct format
    });
  });
}

    // Add current message
    messages.push({
      role: "user",
      content: userMessage
    });

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile", // Best free model on Groq
      messages: messages,
      max_tokens: 1024,
      temperature: 0.7
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("[Chatbot Error]", error.message);
    return "Sorry, I'm having trouble right now. Please try again in a moment!";
  }
}

module.exports = { getChatResponse };