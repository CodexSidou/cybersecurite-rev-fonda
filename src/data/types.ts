export type ChapterId = 1 | 2 | 3;
export type Difficulty = "facile" | "moyen" | "difficile";

export interface Definition {
  term: string;
  text: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  id: string;
  title: string;
  intro?: string;
  definitions?: Definition[];
  points?: string[];
  example?: string;
  attention?: string;
  table?: ComparisonTable;
}

export interface Chapter {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: "accent" | "blue" | "purple";
  summary: string[];
  sections: LessonSection[];
}

export interface Flashcard {
  id: string;
  chapter: ChapterId;
  question: string;
  answer: string;
  tag: string;
}

export interface QuizQuestion {
  id: string;
  chapter: ChapterId;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface ScenarioAnswer {
  problem: string;
  objective: string;
  classification: string;
  risk: string;
  protection: string;
}

export interface Scenario {
  id: string;
  chapter: ChapterId;
  title: string;
  context: string;
  answer: ScenarioAnswer;
  explanation: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  chapter: ChapterId;
}
