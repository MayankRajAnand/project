import { NavLink } from 'react-router-dom';
import { AUTOMATION_CONFIDENCE_THRESHOLD } from '../types';
import { useIncidentStore } from '../store/incidentStore';

const getNavClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-md px-3 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-zinc-100 text-zinc-950'
      : 'text-zinc-300 hover:bg-zinc-800 hover:text-white',
  ].join(' ');

export function Header() {
  const incidentCount = useIncidentStore((state) => state.incidents.length);
  const automatedCount = useIncidentStore(
    (state) =>
      state.dashboardItems.filter(
        (incident) => incident.confidence >= AUTOMATION_CONFIDENCE_THRESHOLD,
      ).length,
  );

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/95">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
            AI RCA
          </p>
          <h1 className="mt-1 text-xl font-semibold text-white">
            Investigation Dashboard
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <nav className="flex items-center gap-1" aria-label="Dashboard navigation">
            <NavLink to="/dashboard" end className={getNavClassName}>
              Dashboard
            </NavLink>
          </nav>

          <div className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm">
            <span className="text-zinc-400">Incidents</span>
            <span className="font-semibold text-white">{incidentCount}</span>
            <span className="h-5 w-px bg-zinc-700" />
            <span className="text-zinc-400">Auto-ready</span>
            <span className="font-semibold text-emerald-200">{automatedCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
