import { logs } from '../data/sampleRcaData';
import type { IncidentId, LogEntry } from '../types';

const cloneLogEntry = (logEntry: LogEntry): LogEntry => ({
  ...logEntry,
  metadata: logEntry.metadata ? { ...logEntry.metadata } : undefined,
});

export const logsApi = {
  async getLogsByIncidentId(incidentId: IncidentId): Promise<LogEntry[]> {
    return logs
      .filter((logEntry) => logEntry.incidentId === incidentId)
      .map(cloneLogEntry);
  },
};
