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
// to data/profile.json.
export default function OnboardPage() {
  return (
    <PageShell
      title="Get to know you"
      intro="One form, five fields, saved once. Lensify pitches questions from it."
      step={1}
      back="/"
    >
      <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
        <OnboardForm />
      </Suspense>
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
    <form action={saveOnboarding} className="grid gap-4">
      <Card className="grid gap-3 p-4 sm:p-4">
        <TextField label="Name" name="name" required maxLength={40} defaultValue={defaults.name} autoComplete="off" />
        <TextField label="Who you are" name="persona" maxLength={200} defaultValue={defaults.persona} autoComplete="off" />
        <TextField label="Goal" name="goal" maxLength={200} defaultValue={defaults.goal} autoComplete="off" />
        <TextField label="Topic" name="topic" maxLength={120} defaultValue={defaults.topic} autoComplete="off" />
        <fieldset className="grid gap-2">
          <legend className="field-label mb-2">Level</legend>
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((l) => (
              <label
                key={l.value}
                className="cursor-pointer rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent has-checked:bg-accent has-checked:text-accent-ink"
              >
                <input type="radio" name="level" value={l.value} defaultChecked={defaults.level === l.value} className="sr-only" />
                {l.label}
              </label>
            ))}
          </div>
        </fieldset>
      </Card>
      <Button type="submit" size="lg" className="h-14 w-full rounded-card font-bold" data-step="save-profile">
        Continue →
      </Button>
    </form>
  );
}
