import { useContext, useState } from "react";
import { ChatContext } from "../../context/ChatContext";
import { FaCode, FaRobot, FaBriefcase, FaLightbulb } from "react-icons/fa";
import "./PromptSuggestions.css";

function PromptSuggestions() {
  const { sendMessage, loading } = useContext(ChatContext);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    { name: "All", icon: <FaLightbulb /> },
    { name: "Coding", icon: <FaCode /> },
    { name: "AI", icon: <FaRobot /> },
    { name: "Career", icon: <FaBriefcase /> },
  ];

  const promptsData = {
    All: [
      "Explain React hooks",
      "What is Artificial Intelligence?",
      "Best frontend projects for resume",
      "Explain JavaScript closures",
      "How to prepare for web dev interviews",
      "Build a full stack project idea",
    ],
    Coding: [
      "Explain async/await in JavaScript",
      "Difference between var, let, const",
      "What is React Virtual DOM?",
      "Build a REST API in Node.js",
    ],
    AI: [
      "What is Machine Learning?",
      "Explain Neural Networks simply",
      "What is ChatGPT and how it works?",
      "Future of AI in web development",
    ],
    Career: [
      "How to crack frontend interview",
      "Resume tips for freshers",
      "Best projects for placements",
      "How to get job in web dev",
    ],
  };

  const prompts = promptsData[activeCategory];

  return (
    <div className="suggestions-container">
      
      {/* Category Tabs */}
      <div className="suggestion-tabs">
        {categories.map((cat, i) => (
          <button
            key={i}
            className={`tab-btn ${
              activeCategory === cat.name ? "active" : ""
            }`}
            onClick={() => setActiveCategory(cat.name)}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Prompt Buttons */}
      <div className="suggestion-list">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            disabled={loading}
            className="suggestion-btn"
            onClick={() => sendMessage(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PromptSuggestions;