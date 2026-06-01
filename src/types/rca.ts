export const AUTOMATION_CONFIDENCE_THRESHOLD = 70;

export type IncidentId = string;
export type RcaReportId = string;
export type LogEntryId = string;
export type IsoDateTimeString = string;
export type ConfidenceScore = number;

export type IncidentSeverity = 'Critical' | 'High' | 'Medium' | 'Low';

export type IncidentStatus =
  | 'Open'
  | 'Investigating'
  | 'Mitigated'
  | 'Resolved'
  | 'Closed';

export interface Incident {
  id: IncidentId;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  summary: string;
  affectedServices: string[];
  reportedAt: IsoDateTimeString;
  updatedAt: IsoDateTimeString;
  currentRcaReportId?: RcaReportId;
}

export type RcaReportStatus =
  | 'Draft'
  | 'Analyzing'
  | 'NeedsHumanReview'
  | 'ReadyForAutomation'
  | 'PrRaised'
  | 'Completed';

export type AutomationDecision = 'HumanReviewRequired' | 'AutomatedFixAllowed';

export type SuggestedFixStatus =
  | 'Proposed'
  | 'Approved'
  | 'InProgress'
  | 'Implemented'
  | 'Rejected';

export interface SuggestedFix {
  id: string;
  title: string;
  description?: string;
  status: SuggestedFixStatus;
}

export interface RcaReport {
  id: RcaReportId;
  incidentId: IncidentId;
  status: RcaReportStatus;
  confidence: ConfidenceScore;
  summary: string;
  rootCause: string;
  suggestedFixes: SuggestedFix[];
  evidenceLogIds: LogEntryId[];
  automationDecision: AutomationDecision;
  generatedAt: IsoDateTimeString;
  updatedAt: IsoDateTimeString;
}

export type LogLevel = 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal';

export type LogSource =
  | 'Application'
  | 'Infrastructure'
  | 'Database'
  | 'Authentication'
  | 'ThirdParty';

export type LogMetadataValue = string | number | boolean | null;
export type LogMetadata = Record<string, LogMetadataValue>;

export interface LogEntry {
  id: LogEntryId;
  incidentId: IncidentId;
  timestamp: IsoDateTimeString;
  source: LogSource;
  level: LogLevel;
  serviceName: string;
  message: string;
  metadata?: LogMetadata;
}

export interface IncidentDashboardItem {
  id: IncidentId;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  confidence: ConfidenceScore;
  summary: string;
  rootCause: string;
  suggestedFixes: string[];
}

export function getAutomationDecision(
  confidence: ConfidenceScore,
): AutomationDecision {
  return confidence < AUTOMATION_CONFIDENCE_THRESHOLD
    ? 'HumanReviewRequired'
    : 'AutomatedFixAllowed';
}
