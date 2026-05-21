import { useState, useCallback } from "react";
import type { ChatMessage } from "../types";
import { queryRag } from "../api/ragApi";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (question: string) => {
    const id = crypto.randomUUID();
    const newMessage: ChatMessage = {
      id,
      question,
      answer: null,
      sources: [],
      isLoading: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    setIsLoading(true);

    try {
      const { answer, sources } = await queryRag(question);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, answer, sources, isLoading: false } : msg
        )
      );
    } catch (err) {
      const error = err instanceof Error ? err.message : "Unknown error";
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, error, isLoading: false } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { messages, isLoading, sendMessage };
}
