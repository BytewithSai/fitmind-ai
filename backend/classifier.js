const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Short follow-up patterns — these should ALWAYS pass
// because they refer to previous fitness conversation
const followUpPatterns = [
  /^tell me (more|about)/i,
  /^explain (the|more|that)/i,
  /^what about (day|week|exercise|workout)/i,
  /^(day|week) \d+/i,
  /^more (about|details|info)/i,
  /^can you explain/i,
  /^elaborate/i,
  /^give me more/i,
  /^what is the (first|second|third|last)/i,
  /^how (do i|should i|many|much)/i,
  /^(yes|yeah|ok|okay|sure|great|got it|understood)/i,
];

async function classifyMessage(message) {
  try {

    // Check follow-up patterns first
    // These are clearly continuation of fitness conversation
    for (let pattern of followUpPatterns) {
      if (pattern.test(message.trim())) {
        console.log(`[Classifier] Follow-up detected → PASSED`);
        return true;
      }
    }

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are a fitness topic classifier.
          
Reply YES if the message is about:
- Fitness, gym, workout, exercise, training
- Nutrition, diet, supplements, protein, calories
- Physical health, weight loss, muscle gain
- Recovery, sleep, injury prevention
- A follow-up question about exercise or workout days
- Asking about specific days of a workout plan

Reply NO if the message is clearly about:
- A specific celebrity or famous person by name
- Pure math equations (like 5+5)
- Coding or programming
- Movies, music, unrelated news

When in doubt, reply YES.
Reply with ONLY YES or NO. Nothing else.`
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 5,
      temperature: 0
    });

    const result = response.choices[0].message.content.trim().toUpperCase();
    console.log(`[Classifier Raw Response]: "${result}"`);

    if (result.includes("YES")) {
      console.log("[Classifier] → PASSED");
      return true;
    } else {
      console.log("[Classifier] → BLOCKED");
      return false;
    }

  } catch (error) {
    console.error("[Classifier Error]", error.message);
    return true;
  }
}

module.exports = { classifyMessage };