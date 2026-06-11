import { useEffect, useRef } from "react";
import "./Message.css";

function Message({ msg }) {
  const msgRef = useRef(null);

  // Auto scroll into view
  useEffect(() => {
    msgRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const isUser = msg.sender === "user";

  return (
    <div
      ref={msgRef}
      className={`message-row ${isUser ? "user" : "bot"}`}
    >
      {/* Avatar */}
      <div className="avatar">
        {isUser ? "🧑" : "🤖"}
      </div>

      {/* Message Bubble */}
      <div className="message-bubble">
        <div className="message-text">{msg.text}</div>

        {/* Timestamp */}
        <div className="message-time">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}

export default Message;