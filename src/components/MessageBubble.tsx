import type { ChatMessage } from "../types";
import { SourceList } from "./SourceList";
import "./MessageBubble.css";

interface Props {
  message: ChatMessage;
}

export function MessageBubble({ message }: Props) {
  return (
    <div className="message-bubble">
      <div className="message-question">
        <span className="prompt-symbol">❯ </span>
        <span className="question-text">{message.question}</span>
      </div>

      {message.error && (
        <div className="message-error">
          <span className="error-prefix">[ERROR] </span>
          {message.error}
        </div>
      )}

      {message.answer && (
        <div className="message-answer">
          <span className="answer-text">{message.answer}</span>
          <SourceList sources={message.sources} />
        </div>
      )}
    </div>
  );
}
