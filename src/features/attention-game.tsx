"use client";

// The "guess which head looks where" game. On a multiple-choice question it
// shows each choice as a clickable token probe: tapping one picks that answer
// (it clicks the question's real radio, so the hidden answer fields and the
// Submit button still drive the check).
import { useRef, useState } from "react";
import type { Feature } from "./types";

function TokenProbe({ question }: { question: { choices: Record<string, string> | null } }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<string | null>(null);
  if (!question.choices) return null;

  const pick = (letter: string) => {
    const fieldset = rootRef.current?.closest("fieldset");
    const radio = fieldset?.querySelector<HTMLInputElement>(`input[type="radio"][value="${letter}"]`);
    if (!radio) return;
    radio.click();
    setPicked(letter);
  };

  return (
    <div ref={rootRef} className="grid gap-1">
      <span className="text-sm font-medium text-ink-muted">Probe the head — tap a token to answer</span>
      <div className="flex flex-wrap gap-2">
        {Object.entries(question.choices).map(([letter, text]) => (
          <button
            key={letter}
            type="button"
            onClick={() => pick(letter)}
            aria-pressed={picked === letter}
            className={`rounded-control border px-3 py-1.5 font-mono text-sm transition-colors ${
              picked === letter
                ? "border-accent bg-accent-soft text-accent shadow-glow"
                : "border-line text-ink hover:border-accent"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export const attentionGame: Feature = {
  id: "attention-game",
  name: "Guess which head looks where",
  Practice: TokenProbe,
};
