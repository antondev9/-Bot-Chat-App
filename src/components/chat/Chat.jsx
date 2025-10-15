import React from "react";
import "./styles.css";
import MessageArea from "./MessageArea";
import MessageContainer from "./MessageContainer";

function formatDateDDMMYY(date) {
  const d = date.getDate().toString().padStart(2, "0");
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const y = date.getFullYear().toString().slice(-2);
  return `${d}-${m}-${y}`;
}

export default function Chat() {
  return (
    <section className="msger">
      <header className="msger-header">
        <div className="msger-header-title">
          <i className="fa sNamefa-comment-alt"></i> Chat!
        </div>
        <div className="msger-header-options">
          <span>{formatDateDDMMYY(new Date())}</span>
        </div>
      </header>
      <MessageContainer />
      <MessageArea />
    </section>
  );
}
