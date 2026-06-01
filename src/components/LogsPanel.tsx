import type { LogEntry, LogLevel } from '../types';

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeStyle: 'medium',
});

const levelClasses: Record<LogLevel, string> = {
  Trace: 'text-zinc-300',
  Debug: 'text-blue-200',
  Info: 'text-cyan-200',
  Warn: 'text-amber-200',
  Error: 'text-red-200',
  Fatal: 'text-red-100',
};

interface LogsPanelProps {
  logs: LogEntry[];
}

export function LogsPanel({ logs }: LogsPanelProps) {
  return (
    <section className="rounded-lg border border-zinc-800 bg-zinc-900">
      <div className="border-b border-zinc-800 px-5 py-4">
        <h2 className="text-base font-semibold text-white">Logs</h2>
      </div>

      {logs.length === 0 ? (
        <p className="px-5 py-5 text-sm text-zinc-300">No logs collected.</p>
      ) : (
        <div className="divide-y divide-zinc-800">
          {logs.map((logEntry) => (
            <article key={logEntry.id} className="px-5 py-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-xs font-semibold ${levelClasses[logEntry.level]}`}
                  >
                    {logEntry.level}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {logEntry.serviceName}
                  </span>
                  <span className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-300">
                    {logEntry.source}
                  </span>
                </div>
                <time className="text-xs text-zinc-500">
                  {dateFormatter.format(new Date(logEntry.timestamp))}
                </time>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                {logEntry.message}
              </p>
              {logEntry.metadata ? (
                <dl className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(logEntry.metadata).map(([key, value]) => (
                    <div
                      key={key}
                      className="rounded-md border border-zinc-800 px-2 py-1 text-xs text-zinc-300"
                    >
                      <dt className="inline text-zinc-500">{key}: </dt>
                      <dd className="inline">{String(value)}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
