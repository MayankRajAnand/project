import { Link } from 'react-router-dom';
import type { IncidentDashboardItem } from '../types';
import {
  AutomationBadge,
  SeverityBadge,
  StatusBadge,
} from './IncidentBadges';

interface IncidentTableProps {
  error: string | null;
  isLoading: boolean;
  items: IncidentDashboardItem[];
}

export function IncidentTable({ error, isLoading, items }: IncidentTableProps) {
  if (isLoading && items.length === 0) {
    return (
      <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-sm text-zinc-300">Loading incidents...</p>
      </section>
    );
  }

  if (error && items.length === 0) {
    return (
      <section className="rounded-lg border border-red-500/40 bg-red-500/10 p-6">
        <p className="text-sm font-medium text-red-100">{error}</p>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-sm text-zinc-300">No incidents found.</p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
      <div className="border-b border-zinc-800 px-5 py-4">
        <h2 className="text-base font-semibold text-white">Incidents</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-800 text-left text-sm">
          <thead className="bg-zinc-950/60 text-xs uppercase tracking-wide text-zinc-400">
            <tr>
              <th scope="col" className="w-28 px-5 py-3 font-semibold">
                ID
              </th>
              <th scope="col" className="min-w-64 px-5 py-3 font-semibold">
                Title
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Severity
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Status
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Confidence
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Decision
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {items.map((incident) => (
              <tr key={incident.id} className="align-top">
                <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-zinc-300">
                  {incident.id}
                </td>
                <td className="px-5 py-4">
                  <div className="max-w-xl">
                    <p className="font-medium text-white">{incident.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-zinc-400">
                      {incident.summary}
                    </p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <SeverityBadge severity={incident.severity} />
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <StatusBadge status={incident.status} />
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <span className="font-semibold text-white">
                    {incident.confidence}%
                  </span>
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <AutomationBadge confidence={incident.confidence} />
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <Link
                    to={`/dashboard/${incident.id}`}
                    className="inline-flex min-h-9 items-center rounded-md border border-zinc-700 px-3 text-sm font-semibold text-zinc-100 transition hover:border-cyan-400 hover:text-cyan-100"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
