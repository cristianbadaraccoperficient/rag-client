import type { Source } from "../types";

interface RagResponse {
  answer: string;
  sources: Source[];
}

export async function queryRag(question: string): Promise<RagResponse> {
  const response = await fetch("/api/query", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  return response.json();
}
