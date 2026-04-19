const fitnessKeywords = [
  // Workout types
  "workout", "exercise", "training", "gym", "fitness",
  "cardio", "strength", "yoga", "pilates", "crossfit",
  "hiit", "weightlifting", "bodyweight", "stretching",

  // Body & muscles
  "muscle", "body", "chest", "back", "legs", "arms",
  "shoulders", "abs", "core", "glutes", "biceps",
  "triceps", "quads", "hamstrings", "calves",

  // Actions
  "squat", "deadlift", "bench", "press", "curl",
  "pushup", "pullup", "plank", "lunge", "run",
  "walk", "jog", "swim", "cycle", "lift", "jump",

  // Goals
  "weight", "fat", "loss", "gain", "bulk", "cut",
  "lean", "toned", "endurance", "stamina", "flexible",

  // Nutrition
  "protein", "calories", "diet", "nutrition", "eat",
  "food", "meal", "supplement", "creatine", "carbs",
  "fats", "vitamins", "water", "hydration",

  // Health & recovery
  "health", "rest", "recovery", "sleep", "injury",
  "pain", "warmup", "cooldown", "stretch", "bmi",
  "metabolism", "heart", "rate", "reps", "sets",
  "routine", "plan", "schedule", "progress", "coach",
  "trainer", "beginner", "intermediate", "advanced"
];


function checkKeywords(message) {

  const lowerMessage = message.toLowerCase();

  for (let keyword of fitnessKeywords) {
    if (lowerMessage.includes(keyword)) {
      return true; // ✅ On-topic
    }
  }

  return false; 
}


module.exports = { checkKeywords };
