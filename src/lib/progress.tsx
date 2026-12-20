"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { chapters } from "@/data/chapters";
import { flashcards } from "@/data/flashcards";
import type { ChapterId } from "@/data/types";

const STORAGE_KEY = "insim-cyber-study-progress-v1";

export interface AnswerRecord {
  questionId: string;
  chapter: ChapterId;
  correct: boolean;
  at: string;
}

export interface ExamResult {
  id: string;
  date: string;
  score: number;
  total: number;
  durationSec: number;
}

export interface HistoryEvent {
  id: string;
  date: string;
  label: string;
  type: "quiz" | "examen" | "fiche" | "scenario" | "lecon";
}

export interface ErrorJournalEntry {
  id: string;
  notion: string;
  mistake: string;
  correction: string;
  createdAt: string;
}

export interface FeynmanNote {
  id: string;
  concept: string;
  explanation: string;
  updatedAt: string;
}

export interface ProgressState {
  answers: AnswerRecord[];
  masteredCards: string[];
  examResults: ExamResult[];
  visitedChapters: ChapterId[];
  completedScenarios: string[];
  checklist: Record<string, boolean>;
  studyPlan: Record<string, boolean>;
  errorJournal: ErrorJournalEntry[];
  feynmanNotes: FeynmanNote[];
  history: HistoryEvent[];
}

const emptyProgress: ProgressState = {
  answers: [],
  masteredCards: [],
  examResults: [],
  visitedChapters: [],
  completedScenarios: [],
  checklist: {},
  studyPlan: {},
  errorJournal: [],
  feynmanNotes: [],
  history: [],
};

interface ProgressContextValue extends ProgressState {
  hydrated: boolean;
  recordAnswer: (answer: Omit<AnswerRecord, "at">) => void;
  recordAnswers: (answers: Omit<AnswerRecord, "at">[]) => void;
  setCardMastered: (cardId: string, mastered: boolean) => void;
  addExamResult: (result: Omit<ExamResult, "id" | "date">) => void;
  visitChapter: (chapter: ChapterId) => void;
  completeScenario: (scenarioId: string, title: string) => void;
  toggleChecklist: (itemId: string) => void;
  toggleStudyStep: (stepId: string) => void;
  addErrorJournalEntry: (entry: Omit<ErrorJournalEntry, "id" | "createdAt">) => void;
  removeErrorJournalEntry: (id: string) => void;
  saveFeynmanNote: (concept: string, explanation: string) => void;
  removeFeynmanNote: (id: string) => void;
  addHistory: (label: string, type: HistoryEvent["type"]) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function makeEvent(label: string, type: HistoryEvent["type"]): HistoryEvent {
  return { id: newId(), date: new Date().toISOString(), label, type };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(emptyProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        setState({ ...emptyProgress, ...parsed });
      }
    } catch {
      // Données locales corrompues : on repart avec un état propre.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Stockage indisponible (navigation privée) : la session reste utilisable.
    }
  }, [state, hydrated]);

  const recordAnswers = useCallback((answers: Omit<AnswerRecord, "at">[]) => {
    if (answers.length === 0) return;
    const at = new Date().toISOString();
    setState((previous) => ({
      ...previous,
      answers: [...previous.answers, ...answers.map((answer) => ({ ...answer, at }))],
      history: [
        makeEvent(
          `Quiz : ${answers.filter((a) => a.correct).length}/${answers.length} bonne${answers.length > 1 ? "s" : ""} réponse${answers.length > 1 ? "s" : ""}`,
          "quiz",
        ),
        ...previous.history,
      ].slice(0, 100),
    }));
  }, []);

  const recordAnswer = useCallback(
    (answer: Omit<AnswerRecord, "at">) => recordAnswers([answer]),
    [recordAnswers],
  );

  const setCardMastered = useCallback((cardId: string, mastered: boolean) => {
    setState((previous) => {
      const already = previous.masteredCards.includes(cardId);
      if (mastered === already) return previous;
      return {
        ...previous,
        masteredCards: mastered
          ? [...previous.masteredCards, cardId]
          : previous.masteredCards.filter((id) => id !== cardId),
        history: mastered
          ? [makeEvent("Fiche marquée comme maîtrisée", "fiche"), ...previous.history].slice(0, 100)
          : previous.history,
      };
    });
  }, []);

  const addExamResult = useCallback((result: Omit<ExamResult, "id" | "date">) => {
    setState((previous) => ({
      ...previous,
      examResults: [
        { ...result, id: newId(), date: new Date().toISOString() },
        ...previous.examResults,
      ].slice(0, 30),
      history: [
        makeEvent(`Examen blanc : ${result.score}/${result.total}`, "examen"),
        ...previous.history,
      ].slice(0, 100),
    }));
  }, []);

  const visitChapter = useCallback((chapter: ChapterId) => {
    setState((previous) =>
      previous.visitedChapters.includes(chapter)
        ? previous
        : { ...previous, visitedChapters: [...previous.visitedChapters, chapter] },
    );
  }, []);

  const completeScenario = useCallback((scenarioId: string, title: string) => {
    setState((previous) =>
      previous.completedScenarios.includes(scenarioId)
        ? previous
        : {
            ...previous,
            completedScenarios: [...previous.completedScenarios, scenarioId],
            history: [makeEvent(`Scénario : ${title}`, "scenario"), ...previous.history].slice(0, 100),
          },
    );
  }, []);

  const toggleChecklist = useCallback((itemId: string) => {
    setState((previous) => ({
      ...previous,
      checklist: { ...previous.checklist, [itemId]: !previous.checklist[itemId] },
    }));
  }, []);

  const toggleStudyStep = useCallback((stepId: string) => {
    setState((previous) => ({
      ...previous,
      studyPlan: { ...previous.studyPlan, [stepId]: !previous.studyPlan[stepId] },
    }));
  }, []);

  const addErrorJournalEntry = useCallback(
    (entry: Omit<ErrorJournalEntry, "id" | "createdAt">) => {
      setState((previous) => ({
        ...previous,
        errorJournal: [
          { ...entry, id: newId(), createdAt: new Date().toISOString() },
          ...previous.errorJournal,
        ].slice(0, 100),
      }));
    },
    [],
  );

  const removeErrorJournalEntry = useCallback((id: string) => {
    setState((previous) => ({
      ...previous,
      errorJournal: previous.errorJournal.filter((entry) => entry.id !== id),
    }));
  }, []);

  const saveFeynmanNote = useCallback((concept: string, explanation: string) => {
    const now = new Date().toISOString();
    setState((previous) => {
      const existing = previous.feynmanNotes.find((note) => note.concept === concept);
      if (existing) {
        return {
          ...previous,
          feynmanNotes: previous.feynmanNotes.map((note) =>
            note.concept === concept ? { ...note, explanation, updatedAt: now } : note,
          ),
        };
      }
      return {
        ...previous,
        feynmanNotes: [{ id: newId(), concept, explanation, updatedAt: now }, ...previous.feynmanNotes],
      };
    });
  }, []);

  const removeFeynmanNote = useCallback((id: string) => {
    setState((previous) => ({
      ...previous,
      feynmanNotes: previous.feynmanNotes.filter((note) => note.id !== id),
    }));
  }, []);

  const addHistory = useCallback((label: string, type: HistoryEvent["type"]) => {
    setState((previous) => ({
      ...previous,
      history: [makeEvent(label, type), ...previous.history].slice(0, 100),
    }));
  }, []);

  const resetProgress = useCallback(() => setState(emptyProgress), []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ...state,
      hydrated,
      recordAnswer,
      recordAnswers,
      setCardMastered,
      addExamResult,
      visitChapter,
      completeScenario,
      toggleChecklist,
      toggleStudyStep,
      addErrorJournalEntry,
      removeErrorJournalEntry,
      saveFeynmanNote,
      removeFeynmanNote,
      addHistory,
      resetProgress,
    }),
    [
      state,
      hydrated,
      recordAnswer,
      recordAnswers,
      setCardMastered,
      addExamResult,
      visitChapter,
      completeScenario,
      toggleChecklist,
      toggleStudyStep,
      addErrorJournalEntry,
      removeErrorJournalEntry,
      saveFeynmanNote,
      removeFeynmanNote,
      addHistory,
      resetProgress,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress doit être utilisé dans ProgressProvider");
  return context;
}

export interface ChapterStats {
  chapter: ChapterId;
  completion: number;
  answered: number;
  correct: number;
  mastered: number;
  totalCards: number;
}

export interface ProgressStats {
  answered: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  masteredCards: number;
  exercises: number;
  overall: number;
  chapterStats: ChapterStats[];
}

export function computeStats(progress: ProgressState): ProgressStats {
  const chapterStats: ChapterStats[] = chapters.map((chapter) => {
    const answers = progress.answers.filter((answer) => answer.chapter === chapter.id);
    const correct = answers.filter((answer) => answer.correct).length;
    const totalCards = flashcards.filter((card) => card.chapter === chapter.id).length;
    const mastered = progress.masteredCards.filter((cardId) =>
      flashcards.some((card) => card.id === cardId && card.chapter === chapter.id),
    ).length;
    const quizRate = answers.length ? correct / answers.length : 0;
    const cardRate = totalCards ? mastered / totalCards : 0;
    const read = progress.visitedChapters.includes(chapter.id) ? 1 : 0;
    const completion = Math.round((read * 0.25 + quizRate * 0.4 + cardRate * 0.35) * 100);
    return {
      chapter: chapter.id,
      completion,
      answered: answers.length,
      correct,
      mastered,
      totalCards,
    };
  });

  const correct = progress.answers.filter((answer) => answer.correct).length;
  const answered = progress.answers.length;
  const avgChapter = Math.round(
    chapterStats.reduce((sum, item) => sum + item.completion, 0) / chapterStats.length,
  );
  const examRate = progress.examResults.length
    ? progress.examResults.reduce((sum, exam) => sum + exam.score / exam.total, 0) /
      progress.examResults.length
    : 0;
  const overall = progress.examResults.length
    ? Math.round(avgChapter * 0.8 + examRate * 100 * 0.2)
    : avgChapter;

  return {
    answered,
    correct,
    incorrect: answered - correct,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    masteredCards: progress.masteredCards.length,
    exercises: answered + progress.examResults.length + progress.completedScenarios.length,
    overall,
    chapterStats,
  };
}
