const express = require('express');
const router = express.Router();
const { initializeAgentExecutorWithOptions } = require("langchain/agents");
const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
const { SerpAPI } = require("@langchain/community/tools/serpapi");
const { PromptTemplate } = require("@langchain/core/prompts");

const { config } = require("dotenv");
config()

/* GET home page. */
router.post('/chat', async (req, res, next) => {

  const userInput = req.body;
  if(userInput == " "){
    console.log("nothing")
  }else{
    console.log(userInput.question)
  }

  const model = new ChatGoogleGenerativeAI({
    model: "models/gemini-2.5-flash",
    maxOutputTokens: 2048,
    temperature: 0.1,
    apiKey: process.env.GOOGLE_API_KEY,
  });

  //Setting up the search tool
  const searchTool = new SerpAPI(process.env.SERPAPI_API_KEY, {
    location: "India",//optional
  });

  const agent = await initializeAgentExecutorWithOptions(
    [searchTool],
    model,
  );

  const prompt = new PromptTemplate({
    template: `
You are a Medical assistence AI.
Always format your response in **Markdown** with proper line breaks.

Always make the heading in bold .

when a new paragraph starts add a gape between two paragraphs.

Format strictly like this (add a newline after each heading):

### 1. Short Explanation
(write 1–2 sentences here)

### 2. Detailed Explanation
- bullet 1
- bullet 2
- bullet 3

### 3. Final Summary
(write 1 sentence here)

Question: {question}
  `,
    inputVariables: ["question"],
  });

  const formattedPrompt = await prompt.format({
    question: userInput.question ,
  });

  //Setting up the agent executor

  //Setting up the input
  const result = await agent.invoke({ input: formattedPrompt });
  console.log(result.output);
  res.status(200).json(result.output)
});

module.exports = router;
