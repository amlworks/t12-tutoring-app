import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Button, Card, PageShell } from "@/components/ui";
import { getProfile } from "@/lib/store";
import { mission } from "@mission";
import { MaterialForm } from "./MaterialForm";
import { useSample } from "./actions";

export const metadata: Metadata = { title: "What I'm studying" };

const SAMPLE_IDEAS = ["Tokens and embeddings", "Residual stream", "Attention heads", "Induction heads", "Logit lens"];

// Screen 2 of 4: the material to practice from — pasted notes, or the
// bundled sample material.
export default function NewSessionPage() {
  return (
    <PageShell title="Load your study material" step={2} back="/onboard">
      <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
        <MaterialGate />
      </Suspense>
    </PageShell>
  );
}

async function MaterialGate() {
  const profile = await getProfile();
  if (!profile) redirect("/onboard");
  return (
    <div className="grid gap-4">
      <Card className="p-4 sm:p-4">
        <MaterialForm kinds={mission.material.kinds} />
      </Card>
      <Card className="grid gap-3 p-4 sm:p-4">
        <span className="text-[15px] font-bold text-ink">Or use the sample</span>
        <p className="rounded-control bg-surface-muted p-3 text-[13px] leading-5 text-ink-muted">
          A tiny transformer digests &ldquo;The cat sat on&rdquo; and predicts the next word. Follow each step
          from tokens to prediction.
        </p>
        <span className="field-label">Key ideas Lensify picked out</span>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_IDEAS.map((k) => (
            <span key={k} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
              {k}
            </span>
          ))}
        </div>
        <form action={useSample}>
          <Button type="submit" size="lg" className="h-14 w-full rounded-card font-bold" data-step="use-sample">
            Use the sample →
          </Button>
        </form>
      </Card>
    </div>
  );
}
