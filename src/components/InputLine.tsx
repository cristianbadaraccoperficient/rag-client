import { useState, useRef, useEffect, FormEvent } from "react";
import "./InputLine.css";

interface Props {
  onSubmit: (question: string) => void;
  disabled: boolean;
}

export function InputLine({ onSubmit, disabled }: Props) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [disabled]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
    setValue("");
  };

  return (
    <form className="input-line" onSubmit={handleSubmit}>
      <span className="input-prompt">user@rag:~$</span>
      <input
        ref={inputRef}
        type="text"
        className="input-field"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        placeholder={disabled ? "waiting for response..." : "type your question..."}
        autoFocus
      />
    </form>
  );
}
