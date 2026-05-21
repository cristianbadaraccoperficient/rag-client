export interface Source {
  title: string;
  score: number;
  tags: string;
}

export interface ChatMessage {
  id: string;
  question: string;
  answer: string | null;
  sources: Source[];
  isLoading: boolean;
  error?: string;
}
