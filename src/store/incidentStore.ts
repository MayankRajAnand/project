import { create } from 'zustand';
import { incidentApi } from '../api/incidentApi';
import { logsApi } from '../api/logsApi';
import { rcaApi } from '../api/rcaApi';
import type {
  Incident,
  IncidentDashboardItem,
  IncidentId,
  LogEntry,
  RcaReport,
} from '../types';

interface IncidentStoreState {
  canAccessDashboard: boolean;
  dashboardItems: IncidentDashboardItem[];
  error: string | null;
  incidents: Incident[];
  isLoading: boolean;
  logs: LogEntry[];
  prLinks: Partial<Record<IncidentId, string>>;
  rcaReports: RcaReport[];
  selectedIncidentId: IncidentId | null;
  loadDashboard: () => Promise<void>;
  loadIncidentDetails: (incidentId: IncidentId) => Promise<void>;
  raisePullRequest: (incidentId: IncidentId) => Promise<void>;
}

const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : 'Something went wrong.';

const upsertById = <Item extends { id: string }>(items: Item[], item: Item): Item[] => {
  const exists = items.some(({ id }) => id === item.id);
  return exists
    ? items.map((existingItem) => (existingItem.id === item.id ? item : existingItem))
    : [...items, item];
};

const replaceLogsForIncident = (
  logs: LogEntry[],
  incidentId: IncidentId,
  incidentLogs: LogEntry[],
): LogEntry[] => [
  ...logs.filter((logEntry) => logEntry.incidentId !== incidentId),
  ...incidentLogs,
];

export const useIncidentStore = create<IncidentStoreState>((set) => ({
  canAccessDashboard: true,
  dashboardItems: [],
  error: null,
  incidents: [],
  isLoading: false,
  logs: [],
  prLinks: {},
  rcaReports: [],
  selectedIncidentId: null,

  async loadDashboard() {
    set({ error: null, isLoading: true });

    try {
      const [dashboardItems, incidents, rcaReports] = await Promise.all([
        incidentApi.getDashboardItems(),
        incidentApi.getIncidents(),
        rcaApi.getRcaReports(),
      ]);

      set({
        dashboardItems,
        error: null,
        incidents,
        isLoading: false,
        rcaReports,
      });
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  async loadIncidentDetails(incidentId) {
    set({ error: null, isLoading: true, selectedIncidentId: incidentId });

    try {
      const [incident, rcaReport, incidentLogs] = await Promise.all([
        incidentApi.getIncidentById(incidentId),
        rcaApi.getRcaReportByIncidentId(incidentId),
        logsApi.getLogsByIncidentId(incidentId),
      ]);

      if (!incident) {
        throw new Error(`Incident ${incidentId} was not found.`);
      }

      set((state) => ({
        error: null,
        incidents: upsertById(state.incidents, incident),
        isLoading: false,
        logs: replaceLogsForIncident(state.logs, incidentId, incidentLogs),
        rcaReports: rcaReport
          ? upsertById(state.rcaReports, rcaReport)
          : state.rcaReports.filter((report) => report.incidentId !== incidentId),
      }));
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  async raisePullRequest(incidentId) {
    set({ error: null, isLoading: true });

    try {
      const pullRequest = await rcaApi.raisePullRequestForIncident(incidentId);
      const updatedAt = new Date().toISOString();

      set((state) => ({
        error: null,
        isLoading: false,
        prLinks: {
          ...state.prLinks,
          [incidentId]: pullRequest.pullRequestUrl,
        },
        rcaReports: state.rcaReports.map((report) =>
          report.incidentId === incidentId
            ? { ...report, status: 'PrRaised', updatedAt }
            : report,
        ),
      }));
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },
}));
