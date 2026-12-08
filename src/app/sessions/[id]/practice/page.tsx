import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Badge, Button, PageShell } from "@/components/ui";
import { mission } from "@mission";
import { getSession } from "@/lib/store";
import { features } from "@/features";
import { FlashcardInput } from "./FlashcardInput";
import { StartingPractice } from "./StartingPractice";
import { submitAnswers } from "./actions";

export const metadata: Metadata = { title: "Practice" };

// Screen 3 of 4: the AI-written practice set. The learner answers right here.
export default function PracticePage({ params }: PageProps<"/sessions/[id]/practice">) {
  return (
    <Suspense
      fallback={
        <PageShell title="Practice" step={3} back="/sessions/new">
          <p className="text-ink-muted">Loading…</p>
        </PageShell>
      }
    >
      {params.then(({ id }) => <Practice id={id} />)}
    </Suspense>
  );
}

async function Practice({ id }: { id: string }) {
  const session = await getSession(id);
  if (!session) notFound();
  if (session.material.status !== "ready") redirect(`/sessions/${id}/material`);
  const { practice } = session;
  const ready = practice.status === "ready";
  const flagged = practice.questions.filter((q) => q.check_status === "flagged");
  const practiceFeatures = features.filter((f) => f.Practice);

  return (
    <PageShell step={3} back="/sessions/new">
      {!ready ? (
        <StartingPractice sessionId={id} status={practice.status} error={practice.error} count={mission.practice.count} />
      ) : (
        <form action={submitAnswers.bind(null, id)} className="grid gap-3">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-accent">Game · Guess which head looks where</span>
            <span className="text-ink-muted">{practice.questions.length} questions</span>
          </div>
          <div className="grid gap-3">
            {practice.questions.map((q) => {
              const name = `q_${q.id}`;
              return (
                <fieldset key={q.id} data-question-type={q.type} className="card rounded-card bg-surface p-4 shadow-card">
                  <legend className="sr-only">Question {q.position}</legend>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-accent">
                      {q.position} of {practice.questions.length}
                    </span>
                    {q.check_status === "flagged" && <Badge tone="warning">Needs a look</Badge>}
                  </div>
                  <p className="text-[16px] font-bold text-ink">{q.prompt}</p>

                  {q.type === "multiple_choice" && q.choices && (
                    <div className="mt-3 grid gap-1 text-sm">
                      {Object.entries(q.choices).map(([letter, text]) => (
                        <label key={letter} className="relative flex cursor-pointer items-center gap-2 rounded-control border-2 border-line p-2 text-ink has-focus-visible:shadow-glow has-checked:border-accent has-checked:bg-accent has-checked:font-bold has-checked:text-accent-ink">
                          <input type="radio" name={name} value={letter} className="absolute inset-0 z-10 cursor-pointer opacity-0" />
                          <span>
                            <span>{letter})</span> {text}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                  {q.type === "fill_in" && (
                    <input
                      name={name}
                      autoComplete="off"
                      placeholder="Your answer"
                      className="mt-3 h-11 w-full rounded-control border border-line bg-surface-muted px-3 text-ink placeholder:text-ink-muted focus:border-accent"
                    />
                  )}
                  {(q.type === "short_answer" || q.type === "scenario") && (
                    <textarea
                      name={name}
                      rows={3}
                      placeholder="Your answer"
                      className="mt-3 w-full resize-none rounded-control border border-line bg-surface-muted p-3 text-ink placeholder:text-ink-muted focus:border-accent"
                    />
                  )}
                  {q.type === "flashcard" && <FlashcardInput name={name} answer={q.answer} />}

                  <div className="mt-3 grid gap-3">
                    {q.hint && (
                      <details className="text-sm">
                        <summary className="inline-block cursor-pointer list-none rounded-full border-2 border-teal px-4 py-1 font-bold text-teal">Hint</summary>
                        <p className="mt-1 text-xs italic text-ink-muted">{q.hint}</p>
                      </details>
                    )}
                    {practiceFeatures.map((f) => (f.Practice ? <f.Practice key={f.id} question={q} /> : null))}
                  </div>
                </fieldset>
              );
            })}
          </div>

          {flagged.length > 0 && (
            <p className="text-sm text-ink-muted">
              {flagged.length} question{flagged.length === 1 ? "" : "s"} marked &quot;Needs a look&quot; — the app
              couldn&apos;t check {flagged.length === 1 ? "it" : "them"}, so an adult may want to glance at{" "}
              {flagged.length === 1 ? "it" : "them"} later.
            </p>
          )}

          <div>
            <Button type="submit" size="lg" className="w-full font-bold" data-step="submit-answers">
              Submit Answers →
            </Button>
          </div>
        </form>
      )}
    </PageShell>
  );
}
