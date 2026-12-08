import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Button, Card, PageShell } from "@/components/ui";
import { getProfile } from "@/lib/store";
import { mission } from "@mission";
import { MaterialForm } from "./MaterialForm";
import { useSample } from "./actions";

export const metadata: Metadata = { title: "What I'm studying" };

// Screen 2 of 4: the material to practice from — pasted text and/or photos or
// a PDF, or the bundled sample material.
export default function NewSessionPage() {
  return (
    <PageShell
      title="Load your study material"
      intro={mission.material.prompt}
      step={2}
    >
      <Card className="max-w-xl">
        <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
          <MaterialGate />
        </Suspense>
      </Card>
    </PageShell>
  );
}

async function MaterialGate() {
  const profile = await getProfile();
  if (!profile) redirect("/onboard");
  return (
    <div className="grid gap-5">
      <MaterialForm kinds={mission.material.kinds} />
      <div className="rounded-card border border-accent bg-accent-soft p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-accent">Source</p>
        <p className="mt-1 font-semibold text-ink">A tiny transformer reads &ldquo;The cat sat on&rdquo;</p>
        <p className="mb-3 mt-1 text-sm text-ink-muted">
          Nothing handy? Use the bundled sample material — tokens, the residual stream, attention
          heads, induction heads and the logit lens, all built from one small prompt.
        </p>
        <form action={useSample}>
          <Button type="submit" data-step="use-sample">
            Use the sample material →
          </Button>
        </form>
      </div>
    </div>
  );
}
