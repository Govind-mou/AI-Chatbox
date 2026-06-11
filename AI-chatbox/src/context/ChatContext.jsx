// import { createContext, useState } from "react";

// // eslint-disable-next-line react-refresh/only-export-components
// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([
//     {
//       sender: "bot",
//       text: "👋 Hello! I am your AI Career Assistant. Ask me about React, JavaScript, AI, Interviews, Resume, Projects, etc.",
//     },
//   ]);

//   const [loading, setLoading] = useState(false);

//   const generateResponse = (text) => {
//     const msg = text.toLowerCase().trim();

//     const responses = {
//       "explain react hooks":
//         "React Hooks are special functions that allow functional components to use state and lifecycle features. Common hooks include useState, useEffect, useContext, useRef, and useMemo.",

//       "what is artificial intelligence":
//         "Artificial Intelligence (AI) is the ability of machines to mimic human intelligence such as learning, reasoning, problem-solving, and decision-making.",

//       "best frontend projects for resume":
//         "Top frontend projects include AI Chat App, E-commerce Website, SaaS Dashboard, Social Media Clone, Portfolio Website, and Weather Dashboard.",

//       "explain javascript closures":
//         "A closure is a function that remembers variables from its outer scope even after the outer function has finished executing.",

//       "how to prepare for web dev interviews":
//         "Focus on HTML, CSS, JavaScript, React, APIs, Git, projects, browser concepts, and basic DSA. Practice interview questions and build real projects.",

//       "build a full stack project idea":
//         "Build an AI SaaS Dashboard with authentication, subscription plans, analytics, AI integration, and admin panel using React, Node.js, MongoDB, and JWT.",

//       "explain async/await in javascript":
//         "async/await is a cleaner way to handle asynchronous operations. It makes Promise-based code easier to read and maintain.",

//       "difference between var let const":
//         "var is function-scoped. let and const are block-scoped. const cannot be reassigned after initialization.",

//       "what is react virtual dom":
//         "Virtual DOM is a lightweight copy of the real DOM. React updates the Virtual DOM first and then efficiently updates only the changed parts of the real DOM.",

//       "build a rest api in node.js":
//         "Use Express.js to create routes, controllers, middleware, and connect a database like MongoDB. Implement CRUD operations and authentication.",

//       "what is machine learning":
//         "Machine Learning is a branch of AI where systems learn patterns from data and improve performance without being explicitly programmed.",

//       "explain neural networks simply":
//         "Neural Networks are AI models inspired by the human brain. They process information through layers of connected neurons to recognize patterns.",

//       "what is chatgpt and how it works":
//         "ChatGPT is an AI language model that predicts and generates text based on patterns learned from large datasets.",

//       "future of ai in web development":
//         "AI will assist developers with code generation, testing, debugging, UI creation, automation, and personalized user experiences.",

//       "how to crack frontend interview":
//         "Master JavaScript, React, browser concepts, APIs, performance optimization, and build strong portfolio projects.",

//       "resume tips for freshers":
//         "Keep your resume one page long, highlight projects, skills, internships, achievements, and use action-oriented bullet points.",

//       "best projects for placements":
//         "AI Chat App, E-commerce Platform, Project Management Tool, Video Calling App, SaaS Dashboard, and Job Portal are excellent placement projects.",

//       "how to get job in web dev":
//         "Build projects, maintain GitHub, create a portfolio website, learn React and Node.js, network on LinkedIn, and apply consistently.",
//     };

//     if (msg === "hi" || msg === "hello") {
//       return "👋 Hello! How can I help you today?";
//     }

//     if (msg.includes("how are you")) {
//       return "😊 I'm doing great! How can I assist you today?";
//     }

//     if (msg.includes("your name")) {
//       return "🤖 I am your AI Assistant.";
//     }

//     for (const key in responses) {
//       if (msg.includes(key)) {
//         return responses[key];
//       }
//     }

//     return "❌ I don't know that answer yet. For real AI-generated answers to any question, connect Gemini, OpenAI, or Groq API.";
//   };

//   const sendMessage = async (text) => {
//     if (!text.trim()) return;

//     const userMessage = {
//       id: Date.now(),
//       sender: "user",
//       text,
//     };

//     setMessages((prev) => [...prev, userMessage]);
//     setLoading(true);

//     setTimeout(() => {
//       const botMessage = {
//         id: Date.now() + 1,
//         sender: "bot",
//         text: generateResponse(text),
//       };

//       setMessages((prev) => [...prev, botMessage]);
//       setLoading(false);
//     }, 800);
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         messages,
//         loading,
//         sendMessage,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };





import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I am your AI Assistant. Ask me anything about React, JavaScript, AI, Interviews, Resume, Projects, etc.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const getAnswer = (question) => {
    const q = question.toLowerCase();

    if (q.includes("hi") || q.includes("hello")) {
      return "👋 Hello! How can I help you today?";
    }

    if (q.includes("react hooks")) {
      return "React Hooks allow functional components to use state and lifecycle methods. Common hooks are useState, useEffect, useContext, useRef and useMemo.";
    }

    if (q.includes("artificial intelligence") || q === "ai") {
      return "Artificial Intelligence is a technology that enables machines to simulate human intelligence such as learning, reasoning and decision making.";
    }

    if (q.includes("javascript closures")) {
      return "A closure is a function that remembers variables from its outer scope even after the outer function has completed execution.";
    }

    if (q.includes("async") || q.includes("await")) {
      return "async/await is a modern way to handle asynchronous operations in JavaScript. It makes Promise-based code easier to read and write.";
    }

    if (q.includes("var let const")) {
      return "var is function-scoped, while let and const are block-scoped. const cannot be reassigned after declaration.";
    }

    if (q.includes("virtual dom")) {
      return "Virtual DOM is a lightweight copy of the real DOM. React updates the Virtual DOM first and then efficiently updates the real DOM.";
    }

    if (q.includes("machine learning")) {
      return "Machine Learning is a branch of AI where systems learn patterns from data and improve performance without explicit programming.";
    }

    if (q.includes("neural network")) {
      return "Neural Networks are AI models inspired by the human brain. They learn patterns through layers of interconnected nodes.";
    }

    if (q.includes("chatgpt")) {
      return "ChatGPT is an AI language model that understands and generates human-like text based on user prompts.";
    }

    if (q.includes("frontend interview")) {
      return "Focus on HTML, CSS, JavaScript, React, APIs, Browser Concepts, Performance Optimization and Projects.";
    }

    if (q.includes("resume")) {
      return "Keep your resume concise. Highlight projects, technical skills, internships, achievements and GitHub links.";
    }

    if (q.includes("placement")) {
      return "Build strong projects such as AI Chat App, SaaS Dashboard, E-commerce Platform and Project Management System.";
    }

    if (q.includes("web dev interview")) {
      return "Practice JavaScript, React, HTML, CSS, REST APIs, Git and build real-world projects.";
    }

    if (q.includes("frontend project")) {
      return "Best frontend projects include AI Chat App, E-commerce Store, SaaS Dashboard, Social Media App and Portfolio Website.";
    }

    if (q.includes("full stack project")) {
      return "Build an AI-powered SaaS Dashboard using React, Node.js, MongoDB, JWT Authentication and AI Integration.";
    }

    if (q.includes("rest api")) {
      return "Use Node.js and Express.js to create routes, controllers, middleware and CRUD operations connected to MongoDB.";
    }

    if (q.includes("job in web dev")) {
      return "Build projects, maintain GitHub, create a portfolio website, learn React and Node.js, and apply consistently.";
    }

    return `I understand your question: "${question}". For unlimited and accurate answers to any question, connect a Gemini, OpenAI, or Groq API backend.`;
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text,
      },
    ]);

    setLoading(true);

    setTimeout(() => {
      const answer = getAnswer(text);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: answer,
        },
      ]);

      setLoading(false);
    }, 700);
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        loading,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};