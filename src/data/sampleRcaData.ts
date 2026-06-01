import {
  getAutomationDecision,
  type Incident,
  type IncidentDashboardItem,
  type LogEntry,
  type RcaReport,
  type SuggestedFix,
} from '../types';

const createSuggestedFixes = (
  incidentId: string,
  titles: string[],
): SuggestedFix[] =>
  titles.map((title, index) => ({
    id: `${incidentId}-FIX-${index + 1}`,
    title,
    status: 'Proposed',
  }));

export const incidents: Incident[] = [
  {
    id: 'INC-101',
    title: 'Flutter app crash on startup',
    severity: 'Critical',
    status: 'Open',
    summary: 'Application crashes immediately after launch on Android 15 devices.',
    affectedServices: ['mobile-app', 'dependency-initializer'],
    reportedAt: '2026-06-01T08:30:00.000Z',
    updatedAt: '2026-06-01T09:05:00.000Z',
    currentRcaReportId: 'RCA-INC-101',
  },
  {
    id: 'INC-102',
    title: 'Podcast API timeout',
    severity: 'Medium',
    status: 'Investigating',
    summary: 'Content service requests are timing out intermittently.',
    affectedServices: ['podcast-api', 'content-service', 'content-database'],
    reportedAt: '2026-06-01T07:15:00.000Z',
    updatedAt: '2026-06-01T08:40:00.000Z',
    currentRcaReportId: 'RCA-INC-102',
  },
  {
    id: 'INC-103',
    title: 'Login failures',
    severity: 'High',
    status: 'Resolved',
    summary: 'Users are unable to login after recent deployment.',
    affectedServices: ['web-app', 'authentication-service'],
    reportedAt: '2026-05-31T19:20:00.000Z',
    updatedAt: '2026-06-01T06:50:00.000Z',
    currentRcaReportId: 'RCA-INC-103',
  },
];

export const rcaReports: RcaReport[] = [
  {
    id: 'RCA-INC-101',
    incidentId: 'INC-101',
    status: 'ReadyForAutomation',
    confidence: 92,
    summary: 'Application crashes immediately after launch on Android 15 devices.',
    rootCause: 'A null pointer exception occurs during dependency initialization.',
    suggestedFixes: createSuggestedFixes('INC-101', [
      'Add null safety check',
      'Initialize dependency before app launch',
      'Add startup validation',
    ]),
    evidenceLogIds: ['LOG-INC-101-1', 'LOG-INC-101-2'],
    automationDecision: getAutomationDecision(92),
    generatedAt: '2026-06-01T09:02:00.000Z',
    updatedAt: '2026-06-01T09:05:00.000Z',
  },
  {
    id: 'RCA-INC-102',
    incidentId: 'INC-102',
    status: 'NeedsHumanReview',
    confidence: 65,
    summary: 'Content service requests are timing out intermittently.',
    rootCause: 'Database query execution time increased significantly.',
    suggestedFixes: createSuggestedFixes('INC-102', [
      'Optimize SQL query',
      'Add database index',
      'Introduce caching layer',
    ]),
    evidenceLogIds: ['LOG-INC-102-1', 'LOG-INC-102-2'],
    automationDecision: getAutomationDecision(65),
    generatedAt: '2026-06-01T08:32:00.000Z',
    updatedAt: '2026-06-01T08:40:00.000Z',
  },
  {
    id: 'RCA-INC-103',
    incidentId: 'INC-103',
    status: 'Completed',
    confidence: 88,
    summary: 'Users are unable to login after recent deployment.',
    rootCause: 'Authentication token validation mismatch.',
    suggestedFixes: createSuggestedFixes('INC-103', [
      'Rollback token format change',
      'Invalidate stale tokens',
      'Deploy authentication hotfix',
    ]),
    evidenceLogIds: ['LOG-INC-103-1', 'LOG-INC-103-2'],
    automationDecision: getAutomationDecision(88),
    generatedAt: '2026-06-01T06:35:00.000Z',
    updatedAt: '2026-06-01T06:50:00.000Z',
  },
];

export const logs: LogEntry[] = [
  {
    id: 'LOG-INC-101-1',
    incidentId: 'INC-101',
    timestamp: '2026-06-01T08:29:51.000Z',
    source: 'Application',
    level: 'Fatal',
    serviceName: 'mobile-app',
    message: 'Startup failed: dependency container returned null instance.',
    metadata: {
      platform: 'Android',
      osVersion: '15',
      appVersion: '4.8.0',
    },
  },
  {
    id: 'LOG-INC-101-2',
    incidentId: 'INC-101',
    timestamp: '2026-06-01T08:29:52.000Z',
    source: 'Application',
    level: 'Error',
    serviceName: 'dependency-initializer',
    message: 'Null pointer exception during dependency initialization.',
  },
  {
    id: 'LOG-INC-102-1',
    incidentId: 'INC-102',
    timestamp: '2026-06-01T07:14:43.000Z',
    source: 'Database',
    level: 'Warn',
    serviceName: 'content-database',
    message: 'Query duration exceeded timeout threshold.',
    metadata: {
      durationMs: 12100,
      thresholdMs: 10000,
    },
  },
  {
    id: 'LOG-INC-102-2',
    incidentId: 'INC-102',
    timestamp: '2026-06-01T07:15:04.000Z',
    source: 'Application',
    level: 'Error',
    serviceName: 'podcast-api',
    message: 'Content service request timed out.',
  },
  {
    id: 'LOG-INC-103-1',
    incidentId: 'INC-103',
    timestamp: '2026-05-31T19:18:17.000Z',
    source: 'Authentication',
    level: 'Error',
    serviceName: 'authentication-service',
    message: 'Token validation failed due to unsupported token format.',
  },
  {
    id: 'LOG-INC-103-2',
    incidentId: 'INC-103',
    timestamp: '2026-05-31T19:19:02.000Z',
    source: 'Application',
    level: 'Warn',
    serviceName: 'web-app',
    message: 'Login flow rejected authentication response.',
  },
];

export const incidentDashboardItems: IncidentDashboardItem[] = incidents.map(
  (incident) => {
    const report = rcaReports.find(({ incidentId }) => incidentId === incident.id);

    if (!report) {
      throw new Error(`Missing RCA report for incident ${incident.id}`);
    }

    return {
      id: incident.id,
      title: incident.title,
      severity: incident.severity,
      status: incident.status,
      confidence: report.confidence,
      summary: report.summary,
      rootCause: report.rootCause,
      suggestedFixes: report.suggestedFixes.map(({ title }) => title),
    };
  },
);
