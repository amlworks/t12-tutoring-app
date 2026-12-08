import Link from "next/link";
import type { ReactNode } from "react";
import { APP_NAME } from "@/theme/brand";
import { cx } from "./cx";

const STEPS = ["Know me", "Studying", "Practice", "Results"] as const;
const STEP_LINKS = ["/onboard", "/sessions/new"] as const;

/** Where in the four-screen flow a page sits, 1–4. */
export type Step = 1 | 2 | 3 | 4;

const stepIcons = [
  // person
  <svg key="s1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>,
  // book
  <svg key="s2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></svg>,
  // pencil
  <svg key="s3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4"><path d="M4 20l4-1L20 7l-3-3L5 16l-1 4z" /></svg>,
  // chart
  <svg key="s4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4"><path d="M5 20V10M12 20V4M19 20v-7" /></svg>,
];

function StepNav({ step }: { step: Step }) {
  return (
    <nav aria-label="Progress" className="step-track text-brand-ink">
      <ol className="mx-auto flex w-full max-w-4xl items-center gap-2 px-4 py-3 sm:px-6">
        {STEPS.map((label, i) => {
          const n = (i + 1) as Step;
          const done = n < step;
          const current = n === step;
          return (
            <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
              <span
                aria-current={current ? "step" : undefined}
                className={cx(
                  "flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                  done && "bg-accent text-accent-ink",
                  current && "border-2 border-accent text-accent",
                  !done && !current && "border border-line text-ink-muted",
                )}
              >
                {done ? "✓" : n}
              </span>
              <span
                className={cx(
                  "hidden text-xs font-semibold sm:inline",
                  current ? "text-accent" : done ? "text-ink" : "text-ink-muted",
                )}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <span className={cx("h-px flex-1", done ? "bg-accent" : "bg-line")} aria-hidden />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function TabBar({ step }: { step?: Step }) {
  return (
    <nav aria-label="Sections" className="tab-bar sticky bottom-0 mt-auto text-brand-ink">
      <ol className="mx-auto flex w-full max-w-4xl items-stretch px-4 sm:px-6">
        {STEPS.map((label, i) => {
          const n = (i + 1) as Step;
          const current = n === step;
          const href = STEP_LINKS[i as 0 | 1];
          const item = (
            <>
              <span className={cx(current ? "text-accent" : "text-ink-muted")}>{stepIcons[i]}</span>
              <span className={cx("text-[11px] font-semibold", current ? "text-accent" : "text-ink-muted")}>
                {label}
              </span>
            </>
          );
          return (
            <li key={label} className="flex-1">
              {href ? (
                <Link
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className="flex flex-col items-center gap-1 py-2.5"
                >
                  {item}
                </Link>
              ) : (
                <span className="flex flex-col items-center gap-1 py-2.5" aria-current={current ? "page" : undefined}>
                  {item}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The frame around every screen: the app bar, step tracker, page title, content, tab bar. */
export function PageShell({
  title,
  intro,
  actions,
  step,
  dark,
  children,
}: {
  title?: ReactNode;
  intro?: ReactNode;
  /** Controls on the right of the app bar, e.g. a sign-out button. */
  actions?: ReactNode;
  /** Which step this page is; also renders the tracker and tab bar. */
  step?: Step;
  /** Dark "focus mode" for Practice and Results. */
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cx("flex min-h-full flex-1 flex-col", dark && "screen-dark")}>
      <header className="app-bar bg-brand text-brand-ink">
        <div className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="app-name font-display text-lg font-bold tracking-tight">
            {APP_NAME}
          </Link>
          <div className="flex items-center gap-3">
            {actions}
            <span
              aria-hidden
              className="flex size-8 items-center justify-center rounded-full border border-line bg-surface-muted text-ink-muted"
            >
              {stepIcons[0]}
            </span>
          </div>
        </div>
      </header>
      {step && <StepNav step={step} />}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {(title || intro) && (
          <div className="mb-8">
            {title && <h1 className="font-display text-3xl font-bold tracking-tight text-ink">{title}</h1>}
            {intro && <p className="mt-2 max-w-2xl text-ink-muted">{intro}</p>}
          </div>
        )}
        {children}
      </main>
      {step && <TabBar step={step} />}
    </div>
  );
}
