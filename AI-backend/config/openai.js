import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

/* =========================
   🔧 CREATE AXIOS INSTANCE
========================= */
const openai = axios.create({
  baseURL: "https://api.openai.com/v1",
  timeout: 15000, // 15 sec timeout
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
  },
});

/* =========================
   🔁 RESPONSE INTERCEPTOR
========================= */
openai.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.error("OpenAI API Error:", error.response?.data || error.message);

    // Retry once if failed
    if (!error.config._retry) {
      error.config._retry = true;
      return openai(error.config);
    }

    return Promise.reject(error);
  }
);

export default openai;