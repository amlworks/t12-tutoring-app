// Your mission, in one file. This is the first place to personalize: who the
// app is for, what they're learning, what the practice looks like, and which
// features (src/features/) are turned on. Nothing here needs a restart beyond
// the usual dev-server reload.

export type Level = "beginner" | "intermediate" | "advanced";
export type QuestionType = "multiple_choice" | "fill_in" | "short_answer" | "scenario" | "flashcard";
export type MaterialKind = "text" | "photo" | "pdf";
export type FeedbackTone = "encouraging" | "direct" | "playful";

export interface MissionConfig {
  appName: string;
  tagline: string;
  learner: { name: string; persona: string; goal: string }; // screen 1
  topic: string;
  level: Level; // screen 1
  material: { kinds: MaterialKind[]; prompt: string; examples: string }; // screen 2
  practice: { questionTypes: QuestionType[]; count: number }; // screen 3
  feedback: { tone: FeedbackTone }; // screen 4
  features: string[]; // ids from src/features
  theme: { accent: string; headingFont?: string };
}

export const mission: MissionConfig = {
  appName: "Lensify",
  tagline: "See inside a transformer. Watch what each attention head looks at, one token at a time.",
  learner: {
    name: "Sam",
    persona: "a student who knows basic ML fundamentals but is new to attention",
    goal: "see how a transformer actually computes an answer",
  },
  topic: "transformer interpretability",
  level: "intermediate",
  material: {
    kinds: ["text"],
    prompt: "What is Sam studying?",
    examples: "e.g. notes on neural nets and interpretability, or a short prompt like 'The cat sat on'",
  },
  practice: {
    questionTypes: ["multiple_choice", "fill_in", "short_answer"],
    count: 5,
  },
  feedback: { tone: "encouraging" },
  features: ["attention-game", "attention-map"],
  theme: { accent: "#5b4cf5" },
};
