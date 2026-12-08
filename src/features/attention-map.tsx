// The reveal on the results screen: the "real" attention maps for the sample
// prompt "The cat sat on". Static, hand-computed patterns matching the notes —
// a previous-token head and a subject-tracking head — so the learner can
// compare the map with what they guessed in practice.
import type { Feature } from "./types";

const TOKENS = ["The", "cat", "sat", "on"] as const;

const HEADS: { id: string; label: string; weights: number[][] }[] = [
  {
    id: "L1H1",
    label: "L1H1 · previous-token head — each token looks one step back",
    weights: [
      [1, 0, 0, 0],
      [0.7, 0.3, 0, 0],
      [0, 0.85, 0.15, 0],
      [0, 0, 0.8, 0.2],
    ],
  },
  {
    id: "L2H3",
    label: "L2H3 · subject head — later tokens keep looking at 'cat'",
    weights: [
      [0.8, 0.2, 0, 0],
      [0.1, 0.9, 0, 0],
      [0.1, 0.7, 0.2, 0],
      [0.1, 0.6, 0.1, 0.2],
    ],
  },
];

function HeadGrid({ head }: { head: (typeof HEADS)[number] }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-ink">{head.label}</p>
      <div className="inline-grid gap-px" style={{ gridTemplateColumns: `auto repeat(${TOKENS.length}, minmax(0, 2.75rem))` }}>
        <span />
        {TOKENS.map((t) => (
          <span key={`h-${t}`} className="text-center font-mono text-xs text-ink-muted">
            {t}
          </span>
        ))}
        {head.weights.map((row, i) => (
          <Row key={TOKENS[i]} token={TOKENS[i]} row={row} />
        ))}
      </div>
      <p className="mt-1 text-xs text-ink-muted">row = token asking · column = token it looks at</p>
    </div>
  );
}

function Row({ token, row }: { token: string; row: number[] }) {
  return (
    <>
      <span className="pr-2 text-right font-mono text-xs text-ink-muted">{token}</span>
      {row.map((w, j) => (
        <span
          key={j}
          title={`${token} → ${TOKENS[j]}: ${Math.round(w * 100)}%`}
          className="flex h-10 items-center justify-center rounded font-mono text-[10px]"
          style={{
            backgroundColor: `rgba(91, 76, 245, ${0.08 + w * 0.92})`,
            color: w > 0.45 ? "#ffffff" : "#4a4575",
          }}
        >
          {w >= 0.05 ? `${Math.round(w * 100)}` : ""}
        </span>
      ))}
    </>
  );
}

function AttentionMap() {
  return (
    <div className="card rounded-card bg-surface p-4">
      <p className="mb-1 text-sm font-bold text-accent">The reveal: real attention map</p>
      <p className="mb-4 text-sm text-ink-muted">
        For &quot;The cat sat on&quot;. Darker means more attention — compare it with your guess.
      </p>
      <div className="grid gap-4">
        {HEADS.map((h) => (
          <HeadGrid key={h.id} head={h} />
        ))}
      </div>
    </div>
  );
}

export const attentionMap: Feature = {
  id: "attention-map",
  name: "Reveal the real attention map",
  Results: AttentionMap,
};
