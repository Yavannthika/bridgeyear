export type StageValue =
  | 'class-10'
  | 'class-12'
  | 'after-class-10'
  | 'after-class-12'
  | 'graduate'
  | 'working-professional';

export type StreamValue =
  | 'science'
  | 'commerce'
  | 'arts'
  | 'medical'
  | 'law'
  | 'not-sure';

export type GoalValue =
  | 'college'
  | 'entrance-exam'
  | 'government-job'
  | 'skill'
  | 'exploring';

export type QuizProfileId =
  | 'logical-thinker'
  | 'creative-explorer'
  | 'people-person'
  | 'organiser';

export type QuizScoreMap = Record<QuizProfileId, number>;

export interface Category {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  stageHint: string;
}

export interface Track {
  id: string;
  categoryId: string;
  title: string;
  summary: string;
  tags: string[];
  duration: string;
  eligibility: string;
  overview: string;
  steps: string[];
  exams: string[];
  colleges: Array<{ name: string; location: string }>;
  salary: string;
  relatedTrackIds: string[];
  accent: string;
  icon: string;
}

export interface QuizQuestionOption {
  id: string;
  label: string;
  subtitle?: string;
  scores: QuizScoreMap;
}

export interface QuizQuestion {
  id: string;
  kind: 'choice' | 'rating';
  prompt: string;
  options: QuizQuestionOption[];
  leftLabel?: string;
  rightLabel?: string;
}

export interface QuizProfile {
  id: QuizProfileId;
  title: string;
  traits: string[];
  summary: string;
  recommendedCategoryIds: string[];
  accent: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  currentStage: StageValue | null;
  stream: StreamValue | null;
  state: string;
  goal: GoalValue | null;
  quizResult: QuizProfileId | null;
  onboardingComplete: boolean;
}

export interface AppStateSnapshot {
  authUserId: string | null;
  authEmail: string | null;
  authToken: string | null;
  authPassword: string | null;
  profile: UserProfile | null;
  savedTrackIds: string[];
  quizCompletedAt: string | null;
  quizResult: QuizProfileId | null;
}
