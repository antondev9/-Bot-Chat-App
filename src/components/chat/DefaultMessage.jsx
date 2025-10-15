import React from "react";
import iconBot from "../chat/images/bot.png";

function formatTime() {
  try {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch (e) {
    const date = new Date();
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
  }
}

function DefaultMessageComponent() {
  return (
    <div className="msg left-msg">
      <div className="msg-img">
        <img src={iconBot} alt="bot" loading="lazy" />
      </div>

      <div className="msg-bubble">
        <div className="msg-info">
          <div className="msg-info-name">BOT</div>
          <div className="msg-info-time">{formatTime()}</div>
        </div>

        <div className="msg-text">
          Hello, welcome to the chat, what are you waiting to send a message !.
        </div>
      </div>
    </div>
  );
}

export default React.memo(DefaultMessageComponent);
