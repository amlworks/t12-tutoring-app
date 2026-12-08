import type { Metadata } from "next";
import { Suspense } from "react";
import { Button, Card, PageShell, TextField } from "@/components/ui";
import { mission } from "@mission";
import { getProfile } from "@/lib/store";
import { saveOnboarding } from "./actions";

export const metadata: Metadata = { title: "Get to know me" };

const LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

// Screen 1 of 4: who the app is for. Prefilled from mission.config.ts; saved
// to data/profile.json. Home redirects here until it's done.
export default function OnboardPage() {
  return (
    <PageShell title="Tell us about yourself" intro="We'll personalize your interpretability practice." step={1}>
      <Card className="max-w-xl">
        <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
          <OnboardForm />
        </Suspense>
      </Card>
    </PageShell>
  );
}

async function OnboardForm() {
  const profile = await getProfile();
  const defaults = {
    name: profile?.learnerName ?? mission.learner.name,
    persona: profile?.persona ?? mission.learner.persona,
    goal: profile?.goal ?? mission.learner.goal,
    topic: profile?.topic ?? mission.topic,
    level: (profile?.level ?? mission.level) as string,
  };

  return (
    <form action={saveOnboarding} className="grid gap-5">
      <TextField
        label="Your name"
        name="name"
        required
        maxLength={40}
        defaultValue={defaults.name}
        autoComplete="off"
      />
      <TextField
        label="What you're learning"
        name="topic"
        maxLength={120}
        defaultValue={defaults.topic}
        autoComplete="off"
      />
      <TextField
        label="Your goal"
        name="goal"
        maxLength={200}
        defaultValue={defaults.goal}
        hint="e.g. see how a transformer actually computes an answer."
        autoComplete="off"
      />
      <TextField
        label="About you (optional)"
        name="persona"
        maxLength={200}
        defaultValue={defaults.persona}
        hint="e.g. a student who knows basic ML fundamentals — used to pitch the questions."
        autoComplete="off"
      />
      <fieldset className="grid gap-2">
        <legend className="field-label font-medium text-ink">Current level</legend>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <label
              key={l.value}
              className="cursor-pointer rounded-full border border-line bg-surface-muted px-4 py-1.5 text-sm font-semibold text-ink-muted has-checked:border-accent has-checked:bg-accent has-checked:text-accent-ink"
            >
              <input
                type="radio"
                name="level"
                value={l.value}
                defaultChecked={defaults.level === l.value}
                className="sr-only"
              />
              {l.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2">
        <Button type="submit" size="lg" data-step="save-profile">
          Save &amp; Continue →
        </Button>
        <p className="text-center text-xs text-ink-muted">Your data stays on your device.</p>
      </div>
    </form>
  );
}
