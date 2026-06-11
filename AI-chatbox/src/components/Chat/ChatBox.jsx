import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";
import Message from "./Message";
import InputBox from "./InputBox";
import TypingAnimation from "./TypingAnimation";
import PromptSuggestions from "./PromptSuggestions";
import "./ChatBox.css";

function ChatBox() {
  const { messages, loading } = useContext(ChatContext);

  return (
    <div className="chat-container">
      <h2 className="chat-title">🤖 AI Chatbot</h2>

      {/* Prompt Suggestions */}
      <PromptSuggestions />

      {/* Chat Messages */}
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <Message key={i} msg={msg} />
        ))}
        {loading && <TypingAnimation />}
      </div>

      {/* Input */}
      <InputBox />
    </div>
  );
}

export default ChatBox;