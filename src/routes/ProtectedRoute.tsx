import type { ReactNode } from 'react';
import { useIncidentStore } from '../store/incidentStore';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const canAccessDashboard = useIncidentStore((state) => state.canAccessDashboard);

  if (!canAccessDashboard) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 text-zinc-100">
        <section className="max-w-md rounded-lg border border-zinc-800 bg-zinc-900 p-6">
          <h1 className="text-xl font-semibold text-white">Dashboard access required</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-300">
            Your current session does not have access to the RCA dashboard.
          </p>
        </section>
      </main>
    );
  }

  return <>{children}</>;
}
