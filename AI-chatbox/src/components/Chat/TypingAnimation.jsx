import "./TypingAnimation.css";

function TypingAnimation() {
  return (
    <div className="typing-container">
      {/* Avatar */}
      <div className="typing-avatar">🤖</div>

      {/* Typing Bubble */}
      <div className="typing-bubble">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default TypingAnimation;