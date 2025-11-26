const express = require("express");
const router = express.Router();
const { initializeAgentExecutorWithOptions } = require("langchain/agents");
const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
const { PromptTemplate } = require("@langchain/core/prompts");
const { config } = require("dotenv");

config();

// ------------------
// POST /api/diet
// ------------------
router.post("/diet", async (req, res) => {
  try {
    const { breakfast, lunch, dinner, snack1, snack2, age, height, weight, gender } = req.body;

    // LLM (Gemini)
    const model = new ChatGoogleGenerativeAI({
      model: "models/gemini-2.0-flash", // or gemini-2.5-flash
      maxOutputTokens: 2048,
      temperature: 0.1,
      apiKey: process.env.GOOGLE_API_KEY,
    });

    const agent = await initializeAgentExecutorWithOptions(
      [],
      model,
    );

    // Prompt Template
    const prompt = new PromptTemplate({
      template: `
    You are a professional dietitian AI.
    Analyze the user's diet and health profile.
    
    **Profile**
    - Age: {age}
    - Height: {height} cm
    - Weight: {weight} kg
    - Gender: {gender}
    
    **Diet Log**
    - Breakfast: {breakfast}
    - Lunch: {lunch}
    - Dinner: {dinner}
    - Snack 1: {snack1}
    - Snack 2: {snack2}
    
    Provide your output in this format:
    
    👉 Always make the heading in **bold**.  
    👉 Add **two blank lines** (\n\n) after each section.  
    👉 Use emojis to make it fun.  
    
    ---
    
    ### 1. Meal-wise Nutrients (approximate) 🍎🥗  
    *(add percentages, e.g. Protein - 30%, Calories - 50%)*  
    
    \n\n  
    
    ### 2. Potential Health Risks ⚠️  
    *(bullet points)*  
    
    \n\n  
    
    ### 3. Effects on the Body 💪  
    *(bullet points)*  
    
    \n\n  
    
    ### 4. Positive Aspects 👍  
    *(bullet points)*  
    
    \n\n  
    
    ### 5. Suggestions for Improvement ✨  
    *(bullet points)*  
    \n\n
    `,
      inputVariables: ["age", "height", "weight", "gender", "breakfast", "lunch", "dinner", "snack1", "snack2"],
    });
    

    const formattedPrompt = await prompt.format({
      age,
      height,
      weight,
      gender,
      breakfast,
      lunch,
      dinner,
      snack1,
      snack2,
    });

    // Agent call
    const result = await agent.invoke({ input: formattedPrompt });

    console.log("Agent Output:", result.output);

    res.status(200).json({ answer: result.output });
  } catch (error) {
    console.error("Error in /diet:", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
