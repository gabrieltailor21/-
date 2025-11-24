export enum Tab {
  OPENERS = 'openers',
  REPLY = 'reply',
  COACH = 'coach'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface OpenerCategory {
  id: string;
  name: string;
  emoji: string;
  prompt: string;
  color: string;
}

export interface SuggestionResponse {
  suggestions: string[];
}

export interface ReplyStyle {
  id: string;
  name: string;
  emoji: string;
  description: string;
}
