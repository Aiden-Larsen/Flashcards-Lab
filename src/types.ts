type DeckId = string;
type QuestionId = string;

interface Deck {
  id: string;
  title: string;
  questionArray: QuestionId[];
}

interface Question {
  id: string;
  title: string;
  answer: string;
}

interface StatsEntry {
  correct: number;
  wrong: number;
}

interface Stats {
  byDeck: Record<DeckId, StatsEntry>;
  byQuestion: Record<QuestionId, StatsEntry>;
}

interface SessionState {
  activeDeckId: string;
  currentQuestionIndex: number;
  correct: number;
}

interface AppState {
  dataLoaded: boolean;
  session: SessionState | null;
  stats: Stats;
}
