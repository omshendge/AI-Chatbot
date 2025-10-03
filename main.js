require("dotenv").config();
const GoogleGenerativeAI = require("@google/generative-ai").GoogleGenerativeAI;
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve frontend files

// Initialize AI client
const genAI = new GoogleGenerativeAI(process.env.API_KEY);

// AI endpoint
app.post("/ai", async (req, res) => {
    try {
        const prompt = req.body.prompt;
        if (!prompt) return res.status(400).json({ error: "Prompt is required" });

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(prompt);

        res.json({ answer: result.response.text() });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong" });
    }
});

// Start server
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
