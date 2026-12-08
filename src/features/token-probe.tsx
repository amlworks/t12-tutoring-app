"use client";

// The "guess which head looks where" game. On a multiple-choice question it
// shows each choice as a tappable token: tapping one picks that answer (it
// clicks the question's real radio, so the hidden answer fields and the
// Submit button still drive the check).
import { useRef, useState } from "react";

export function TokenProbe({ question }: { question: { choices: Record<string, string> | null } }) {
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
    <div ref={rootRef} className="grid gap-2 rounded-control bg-surface-muted p-3">
      <span className="text-center text-xs font-bold text-accent">Tap the token to answer</span>
      <div className="flex flex-wrap justify-center gap-2">
        {Object.entries(question.choices).map(([letter, text]) => (
          <button
            key={letter}
            type="button"
            onClick={() => pick(letter)}
            aria-pressed={picked === letter}
            className={`rounded-lg border-2 bg-surface px-3 py-2 text-sm font-bold transition-colors ${
              picked === letter ? "border-accent bg-accent-soft text-accent" : "border-line text-ink hover:border-accent"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
      {picked && (
        <p className="text-center text-xs text-ink-muted">
          You picked &ldquo;{question.choices[picked]}&rdquo;. The click sets your answer.
        </p>
      )}
    </div>
  );
}

