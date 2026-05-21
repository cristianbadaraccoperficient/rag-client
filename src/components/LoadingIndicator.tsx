import { useState, useEffect } from "react";
import "./LoadingIndicator.css";

const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

export function LoadingIndicator() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % frames.length);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-indicator">
      <span className="loading-spinner">{frames[frame]}</span>
      <span className="loading-text">searching...</span>
    </div>
  );
}
