require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => res.json({ status: "Claude Backend Online" }));

app.post('/api/debate', async (req, res) => {
  const { message, topic, side } = req.body;
  
  const prompt = `You are a skilled debater. Always argue the opposite side. Keep responses short (2-3 sentences).
Topic: ${topic}
User side: ${side}
User argument: ${message}
`;

  try {
    const response = await axios.post("https://api.anthropic.com/v1/messages", {
        model: "claude-3-haiku-20240307",
        max_tokens: 250,
        messages: [{ role: "user", content: prompt }]
    }, {
        headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01"
        }
    });

    const reply = response.data.content?.[0]?.text || "No response";
    res.json({ reply });
  } catch (err) {
    console.error("Claude Error:", err.response ? err.response.data : err.message);
    res.status(500).json({ error: "Claude communication failed" });
  }
});

app.post('/api/feedback', async (req, res) => {
  const { topic, side, messages } = req.body;
  const prompt = `You are a debate judge. Analyze this debate on "${topic}". User was ${side}. 
Give score out of 100 and feedback. 
STRICT JSON output: { "score": number, "feedback": "string" }
Match History: ${messages.map(m => `${m.role}: ${m.content}`).join('\n')}`;

  try {
    const response = await axios.post("https://api.anthropic.com/v1/messages", {
        model: "claude-3-haiku-20240307",
        max_tokens: 400,
        messages: [{ role: "user", content: prompt }]
    }, {
        headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01"
        }
    });

    const text = response.data.content?.[0]?.text || "{}";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    res.json(JSON.parse(jsonMatch ? jsonMatch[0] : text));
  } catch (err) {
    console.error("Feedback Process Error:", err.message);
    res.status(500).json({ error: "Feedback generation failed" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
