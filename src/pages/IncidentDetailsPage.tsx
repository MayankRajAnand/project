import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { IncidentHeader } from '../components/IncidentHeader';
import { LogsPanel } from '../components/LogsPanel';
import { RcaSection } from '../components/RcaSection';
import { useIncidentStore } from '../store/incidentStore';

type IncidentRouteParams = {
  incidentId: string;
};

export function IncidentDetailsPage() {
  const { incidentId } = useParams<IncidentRouteParams>();
  const error = useIncidentStore((state) => state.error);
  const incidents = useIncidentStore((state) => state.incidents);
  const isLoading = useIncidentStore((state) => state.isLoading);
  const loadIncidentDetails = useIncidentStore(
    (state) => state.loadIncidentDetails,
  );
  const logs = useIncidentStore((state) => state.logs);
  const prLinks = useIncidentStore((state) => state.prLinks);
  const raisePullRequest = useIncidentStore((state) => state.raisePullRequest);
  const rcaReports = useIncidentStore((state) => state.rcaReports);

  useEffect(() => {
    if (incidentId) {
      void loadIncidentDetails(incidentId);
    }
  }, [incidentId, loadIncidentDetails]);

  if (!incidentId) {
    return <Navigate to="/dashboard" replace />;
  }

  const incident = incidents.find(({ id }) => id === incidentId);
  const report = rcaReports.find((rcaReport) => rcaReport.incidentId === incidentId);
  const incidentLogs = logs.filter((logEntry) => logEntry.incidentId === incidentId);

  const handleRaisePullRequest = () => {
    void raisePullRequest(incidentId);
  };

  if (isLoading && !incident) {
    return (
      <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-sm text-zinc-300">Loading incident details...</p>
      </section>
    );
  }

  if (!incident) {
    return (
      <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-xl font-semibold text-white">Incident not found</h2>
        <p className="mt-3 text-sm text-zinc-300">
          {error ?? `No incident exists for ${incidentId}.`}
        </p>
        <Link
          to="/dashboard"
          className="mt-5 inline-flex min-h-10 items-center rounded-md border border-zinc-700 px-4 text-sm font-semibold text-zinc-100 transition hover:border-cyan-400 hover:text-cyan-100"
        >
          Back to dashboard
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/dashboard"
        className="inline-flex min-h-9 items-center rounded-md border border-zinc-800 px-3 text-sm font-semibold text-zinc-200 transition hover:border-cyan-400 hover:text-cyan-100"
      >
        Back to dashboard
      </Link>

      {error ? (
        <section className="rounded-lg border border-red-500/40 bg-red-500/10 p-4">
          <p className="text-sm text-red-100">{error}</p>
        </section>
      ) : null}

      <IncidentHeader incident={incident} report={report} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(380px,0.7fr)]">
        <RcaSection
          isSubmitting={isLoading}
          onRaisePullRequest={handleRaisePullRequest}
          prUrl={prLinks[incidentId]}
          report={report}
        />
        <LogsPanel logs={incidentLogs} />
      </div>
    </div>
  );
}
