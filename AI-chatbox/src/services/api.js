// import axios from "axios";

// export const getAIResponse = async (message) => {
//   const res = await axios.post("http://localhost:5000/api/chat", {
//     message,
//   });

//   return res.data.reply;
// }; 




// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL;

// export const getAIResponse = async (message) => {
//   const res = await axios.post(`${API_URL}/api/chat`, {
//     message,
//   });

//   return res.data.reply;
// };











import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getAIResponse = async (message) => {
  try {
    const response = await API.post("/chat", { message });

    console.log("API Response:", response.data);

    return response.data.answer;
  } catch (error) {
    console.error("API Error:", error);

    return "Backend Error";
  }
};