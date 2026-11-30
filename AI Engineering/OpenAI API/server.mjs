import OpenAI from "openai";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());

app.use(express.static("public"));

app.post("/ask-ai", async (req, res) => {

    try {
        const question = req.body.question;

        console.log("User:", question);

        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            input: question
        });

        const answer = response.output_text;
        res.json({
            answer: answer
        });

    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({
            error: "Something went wrong with the AI request."
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
