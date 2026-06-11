import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const getAIReply = async (message) => {
  try {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",

        messages: [
          {
            role: "system",
            content: `
You are an intelligent AI assistant.

Rules:
- Give original answers every time (avoid repeating same wording)
- Explain in simple and clear language
- Add examples when useful
- Be natural and conversational
- Avoid robotic or copy-paste style answers
- If question is technical, explain step-by-step
- Keep answers useful and practical
            `,
          },
          {
            role: "user",
            content: message,
          },
        ],

        temperature: 0.8, // 🔥 creativity (important)
        top_p: 0.9,
        frequency_penalty: 0.5, // reduce repetition
        presence_penalty: 0.6,  // encourage new ideas
        max_tokens: 500,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    return res.data.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI Error:", error.response?.data || error.message);
    return "Something went wrong. Please try again.";
  }
};