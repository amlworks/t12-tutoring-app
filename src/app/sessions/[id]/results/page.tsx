import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Button, ButtonLink, Card, PageShell, ProgressDots } from "@/components/ui";
import { getProfile, getSession, type ResultKind, type Session } from "@/lib/store";
import { features } from "@/features";
import { EvaluatingAnswers } from "./EvaluatingAnswers";
import { tryNewSet } from "./actions";

export const metadata: Metadata = { title: "How did I do" };

// Screen 4 of 4: how each answer went, an overall summary, and what to
// practice next.
export default function ResultsPage({ params }: PageProps<"/sessions/[id]/results">) {
  return (
    <Suspense
      fallback={
        <PageShell title="How did I do" step={4} back="/">
          <p className="text-ink-muted">Loading…</p>
        </PageShell>
      }
    >
      {params.then(({ id }) => <Results id={id} />)}
    </Suspense>
  );
}

/** The learner's answer, readable: "B. 70" for MC, "I knew it" for flashcards. */
function learnerAnswer(q: (Session["practice"]["questions"])[number], raw: string | undefined): string {
  const answer = raw?.trim() ?? "";
  if (!answer) return "(no answer)";
  if (q.type === "multiple_choice" && q.choices?.[answer]) return `${answer}. ${q.choices[answer]}`;
  if (q.type === "flashcard") return answer === "knew" ? "I knew it" : answer === "not_yet" ? "Not yet" : answer;
  return answer;
}

const RESULT_LABEL: Record<ResultKind, string> = {
  right: "Right",
  almost: "Almost",
  not_yet: "Not yet",
  skipped: "Skipped",
  needs_look: "Needs a look",
};
const RESULT_COLOR: Record<ResultKind, string> = {
  right: "text-success",
  almost: "text-warning",
  not_yet: "text-danger",
  skipped: "text-ink-muted",
  needs_look: "text-warning",
};

async function Results({ id }: { id: string }) {
  const session = await getSession(id);
  if (!session) notFound();
  if (session.practice.status !== "ready") redirect(`/sessions/${id}/practice`);
  const { results } = session;
  const ready = results.status === "ready";
  const questions = [...session.practice.questions].sort((a, b) => a.position - b.position);
  const byId = new Map(results.items.map((i) => [i.question_id, i]));
  const resultsFeatures = features.filter((f) => f.Results);

  const profile = await getProfile();
  const right = questions.filter((q) => byId.get(q.id)?.result === "right").length;
  const cheer = right / Math.max(questions.length, 1) >= 0.6 ? "Great work" : "Good try";

  return (
    <PageShell step={4} back="/">
      {!ready ? (
        <EvaluatingAnswers sessionId={id} status={results.status} error={results.error} />
      ) : (
        <div className="grid gap-3">
          <div className="text-center" data-step="results-summary">
            <p className="font-display text-[44px] font-bold text-accent">
              {right} / {questions.length}
            </p>
            <p className="text-lg font-bold text-teal">
              {cheer}
              {profile?.learnerName ? `, ${profile.learnerName}` : ""}!
            </p>
            <ProgressDots className="mt-2 justify-center" states={questions.map((q) => byId.get(q.id)?.result ?? "upcoming")} />
            {results.summary && <p className="mt-2 text-sm text-ink-muted">{results.summary}</p>}
          </div>

          <Card className="grid gap-2 p-4 sm:p-4">
            <b className="text-[16px] text-ink">Your answers</b>
            {questions.map((q) => {
              const item = byId.get(q.id);
              return (
                <details key={q.id} className="group border-b border-line pb-2 text-sm last:border-0 last:pb-0">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                    <span className="line-clamp-1 text-ink">{q.prompt}</span>
                    {item && <span className={`shrink-0 font-bold ${RESULT_COLOR[item.result]}`}>{RESULT_LABEL[item.result]}</span>}
                  </summary>
                  <dl className="mt-2 grid gap-1 text-xs">
                    <div>
                      <dt className="inline text-ink-muted">Your answer: </dt>
                      <dd className="inline text-ink">{learnerAnswer(q, item?.learner_answer)}</dd>
                    </div>
                    <div>
                      <dt className="inline text-ink-muted">Answer: </dt>
                      <dd className="inline text-ink">{q.type === "multiple_choice" && q.choices ? `${q.answer}. ${q.choices[q.answer]}` : q.answer}</dd>
                    </div>
                    {item?.feedback && (
                      <div>
                        <dt className="inline text-ink-muted">Feedback: </dt>
                        <dd className="inline text-ink">{item.feedback}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="inline text-ink-muted">Why: </dt>
                      <dd className="inline text-ink">{q.explanation}</dd>
                    </div>
                  </dl>
                </details>
              );
            })}
          </Card>

          {resultsFeatures.map((f) => (f.Results ? <f.Results key={f.id} session={session} /> : null))}

          {results.next_steps.length > 0 && (
            <div className="rounded-card bg-accent-soft p-3">
              <b className="text-sm text-accent">Try next</b>
              <ul className="mt-2 grid gap-1 text-xs text-ink">
                {results.next_steps.map((s) => (
                  <li key={s} className="rounded-control bg-surface px-3 py-2">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <form action={tryNewSet.bind(null, id)}>
            <Button type="submit" size="lg" className="w-full font-bold">
              Practice again →
            </Button>
          </form>
          <ButtonLink href="/sessions/new" variant="quiet" className="w-full">
            Start a new session
          </ButtonLink>
        </div>
      )}
    </PageShell>
  );
}
