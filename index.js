import Groq from "groq-sdk"
import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { marked } from 'marked' 

dotenv.config()
const app = express()

app.use(cors({
    origin: "*"
}))
app.use(express.json())

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY || ""
})

app.post('/api/chat', async (req, res) => {
    try {
        const prompt = req.body.prompt
        if (!prompt) return res.status(400).json({ error: "Prompt is required" })

        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: "You are a movie recommendation assistant." },
                { role: "user", content: prompt }
            ]
        })

        const aiReply = response.choices[0]?.message?.content || ""
        const html = marked.parse(aiReply)
        
        res.json({ reply: html })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default app;