import type { Incident, RcaReport } from '../types';
import {
  AutomationBadge,
  RcaStatusBadge,
  SeverityBadge,
  StatusBadge,
} from './IncidentBadges';

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

interface IncidentHeaderProps {
  incident: Incident;
  report?: RcaReport;
}

export function IncidentHeader({ incident, report }: IncidentHeaderProps) {
  return (
    <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-cyan-300">
            {incident.id}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {incident.title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-300">{incident.summary}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <SeverityBadge severity={incident.severity} />
          <StatusBadge status={incident.status} />
          {report ? <RcaStatusBadge status={report.status} /> : null}
          {report ? <AutomationBadge confidence={report.confidence} /> : null}
        </div>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-zinc-800 pt-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Reported
          </dt>
          <dd className="mt-1 text-sm text-zinc-200">
            {dateFormatter.format(new Date(incident.reportedAt))}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Updated
          </dt>
          <dd className="mt-1 text-sm text-zinc-200">
            {dateFormatter.format(new Date(incident.updatedAt))}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Confidence
          </dt>
          <dd className="mt-1 text-sm font-semibold text-white">
            {report ? `${report.confidence}%` : 'Pending'}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Services
          </dt>
          <dd className="mt-1 flex flex-wrap gap-2">
            {incident.affectedServices.map((serviceName) => (
              <span
                key={serviceName}
                className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-200"
              >
                {serviceName}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
