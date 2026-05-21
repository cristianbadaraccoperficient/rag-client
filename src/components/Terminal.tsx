import { useRef, useEffect } from "react";
import { useChat } from "../hooks/useChat";
import { MessageBubble } from "./MessageBubble";
import { LoadingIndicator } from "./LoadingIndicator";
import { InputLine } from "./InputLine";
import "./Terminal.css";

export function Terminal() {
  const { messages, isLoading, sendMessage } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="terminal">
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <span className="terminal-title">rag-client@local</span>
      </div>

      <div className="terminal-body" ref={scrollRef}>
        <div className="terminal-welcome">
          Welcome to RAG Client. Type a question and press Enter.
        </div>

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isLoading && <LoadingIndicator />}
      </div>

      <div className="terminal-input-area">
        <InputLine onSubmit={sendMessage} disabled={isLoading} />
      </div>
    </div>
  );
}
