import Link from "next/link";
import type { ReactNode } from "react";
import { APP_NAME } from "@/theme/brand";
import { cx } from "./cx";

/** Where in the four-screen flow a page sits, 1–4. */
export type Step = 1 | 2 | 3 | 4;

/** The eye mark from the Lensify prototype. */
export function EyeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={cx("size-5", className)}>
      <path d="M12 5C6.5 5 2.3 8.6 1 12c1.3 3.4 5.5 7 11 7s9.7-3.6 11-7c-1.3-3.4-5.5-7-11-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
    </svg>
  );
}

function StepBar({ step }: { step: Step }) {
  return (
    <div className="flex gap-2" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step} aria-label={`Step ${step} of 4`}>
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className={cx("h-2 flex-1 rounded-full", n === step ? "bg-accent" : n < step ? "bg-accent opacity-40" : "bg-line")}
        />
      ))}
    </div>
  );
}

/** The frame around every screen: the app bar, step bar, page title and content. */
export function PageShell({
  title,
  intro,
  actions,
  step,
  back,
  children,
}: {
  title?: ReactNode;
  intro?: ReactNode;
  /** Controls on the right of the app bar, e.g. a sign-out button. */
  actions?: ReactNode;
  /** Which step this page is; shows the four-part step bar. */
  step?: Step;
  /** Where "← Back" goes. */
  back?: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="app-bar bg-brand">
        <div className="relative mx-auto flex h-14 w-full max-w-md items-center justify-center px-4">
          {back && (
            <Link href={back} className="absolute left-4 text-sm font-bold text-teal">
              ← Back
            </Link>
          )}
          <Link href="/" className="app-name flex items-center gap-2 text-xl font-bold">
            <EyeIcon />
            {APP_NAME}
          </Link>
          {actions && <div className="absolute right-4">{actions}</div>}
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-5">
        {step && <StepBar step={step} />}
        {(title || intro) && (
          <div>
            {title && <h1 className="font-display text-[22px] font-bold leading-tight">{title}</h1>}
            {intro && <p className="mt-1 text-sm text-ink-muted">{intro}</p>}
          </div>
        )}
        {children}
      </main>
    </>
  );
}
