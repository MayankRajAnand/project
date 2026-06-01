import { useEffect } from 'react';
import { IncidentTable } from '../components/IncidentTable';
import { AUTOMATION_CONFIDENCE_THRESHOLD } from '../types';
import { useIncidentStore } from '../store/incidentStore';

export function DashboardPage() {
  const dashboardItems = useIncidentStore((state) => state.dashboardItems);
  const error = useIncidentStore((state) => state.error);
  const isLoading = useIncidentStore((state) => state.isLoading);
  const loadDashboard = useIncidentStore((state) => state.loadDashboard);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const openIncidents = dashboardItems.filter(
    (incident) => incident.status !== 'Resolved' && incident.status !== 'Closed',
  ).length;
  const automationReady = dashboardItems.filter(
    (incident) => incident.confidence >= AUTOMATION_CONFIDENCE_THRESHOLD,
  ).length;
  const humanReview = dashboardItems.length - automationReady;

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
            Dashboard
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white">
            RCA investigation queue
          </h2>
        </div>
        {error ? <p className="text-sm text-red-200">{error}</p> : null}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Open work</p>
          <p className="mt-3 text-3xl font-semibold text-white">{openIncidents}</p>
        </article>
        <article className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Automation ready</p>
          <p className="mt-3 text-3xl font-semibold text-emerald-200">
            {automationReady}
          </p>
        </article>
        <article className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Human review</p>
          <p className="mt-3 text-3xl font-semibold text-amber-200">
            {humanReview}
          </p>
        </article>
      </section>

      <IncidentTable
        error={error}
        isLoading={isLoading}
        items={dashboardItems}
      />
    </div>
  );
}
