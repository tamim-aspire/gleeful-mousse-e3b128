export interface Email {
  id: number;
  senderName: string;
  senderEmail: string;
  subject: string;
  content: string;
  timestamp: string;
  isPhishing: boolean;
  phishingIndicators?: string[];
  links?: { text: string; url: string; }[];
}

export interface GameStats {
  totalReviewed: number;
  correctPhishing: number;
  correctSafe: number;
  incorrectAnswers: number;
}