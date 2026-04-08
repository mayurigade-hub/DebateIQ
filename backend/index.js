require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => res.json({ status: "OpenRouter Backend Online" }));

app.post('/api/debate', async (req, res) => {
  const { message, topic, side } = req.body;
  
  const prompt = `You are a skilled debater. Always argue the opposite side. Keep responses short (2-3 sentences).
Topic: ${topic}
User side: ${side}
User argument: ${message}
`;

  try {
    const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }]
    }, {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`
        }
    });

    const reply = response.data.choices?.[0]?.message?.content || "No response";
    res.json({ reply });
  } catch (err) {
    console.error("OpenRouter Error:", err.response ? err.response.data : err.message);
    res.status(500).json({ error: "AI communication failed" });
  }
});

app.post('/api/feedback', async (req, res) => {
  const { topic, side, messages } = req.body;
  const prompt = `You are a debate judge. Analyze this debate on "${topic}". User was ${side}. 
Give score out of 100 and feedback. 
STRICT JSON output: { "score": number, "feedback": "string" }
Match History: ${messages.map(m => `${m.role}: ${m.content}`).join('\n')}`;

  try {
    const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }]
    }, {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`
        }
    });

    const text = response.data.choices?.[0]?.message?.content || "{}";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    res.json(JSON.parse(jsonMatch ? jsonMatch[0] : text));
  } catch (err) {
    console.error("Feedback Process Error:", err.response ? err.response.data : err.message);
    res.status(500).json({ error: "Feedback generation failed" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
