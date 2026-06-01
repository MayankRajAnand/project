import { AUTOMATION_CONFIDENCE_THRESHOLD } from '../types';
import type { RcaReport } from '../types';

interface RcaSectionProps {
  isSubmitting: boolean;
  onRaisePullRequest: () => void;
  prUrl?: string;
  report?: RcaReport;
}

export function RcaSection({
  isSubmitting,
  onRaisePullRequest,
  prUrl,
  report,
}: RcaSectionProps) {
  if (!report) {
    return (
      <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-base font-semibold text-white">RCA</h2>
        <p className="mt-3 text-sm text-zinc-300">No RCA report is available.</p>
      </section>
    );
  }

  const canRaisePullRequest =
    report.automationDecision === 'AutomatedFixAllowed' &&
    report.status !== 'PrRaised' &&
    report.status !== 'Completed';

  return (
    <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">RCA</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-300">
            {report.summary}
          </p>
        </div>

        <button
          type="button"
          disabled={!canRaisePullRequest || isSubmitting}
          onClick={onRaisePullRequest}
          className="inline-flex min-h-10 items-center justify-center rounded-md bg-emerald-400 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
        >
          {report.status === 'PrRaised' ? 'PR Raised' : 'Raise PR'}
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div>
          <h3 className="text-sm font-semibold text-zinc-200">Root Cause</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-300">{report.rootCause}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-200">Suggested Fixes</h3>
          <ul className="mt-2 space-y-2 text-sm text-zinc-300">
            {report.suggestedFixes.map((fix) => (
              <li key={fix.id} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                <span>{fix.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-zinc-800 pt-4 text-sm">
        {report.automationDecision === 'HumanReviewRequired' ? (
          <p className="text-amber-100">
            Confidence is below {AUTOMATION_CONFIDENCE_THRESHOLD}%, so human
            intervention is required.
          </p>
        ) : (
          <p className="text-emerald-100">
            Confidence is high enough for automated remediation.
          </p>
        )}

        {prUrl ? (
          <a
            href={prUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex text-cyan-200 underline-offset-4 hover:underline"
          >
            View generated pull request
          </a>
        ) : null}
      </div>
    </section>
  );
}
