import { useState, useContext, useRef, useEffect } from "react";
import { ChatContext } from "../../context/ChatContext";
import { FaPaperPlane } from "react-icons/fa";
import "./InputBox.css";

function InputBox() {
  const [input, setInput] = useState("");
  const textareaRef = useRef(null);
  const { sendMessage, loading } = useContext(ChatContext);

  // Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "40px";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [input]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    sendMessage(input);
    setInput("");
  };

  // Enter to send, Shift+Enter for new line
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="input-wrapper">
      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything... 💬"
        className="chat-input"
        rows={1}
      />

      <button
        onClick={handleSend}
        disabled={loading}
        className={`send-btn ${loading ? "disabled" : ""}`}
      >
        <FaPaperPlane />
      </button>
    </div>
  );
}

export default InputBox;