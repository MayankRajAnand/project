import { AUTOMATION_CONFIDENCE_THRESHOLD } from '../types';
import type {
  ConfidenceScore,
  IncidentSeverity,
  IncidentStatus,
  RcaReportStatus,
} from '../types';

const severityClasses: Record<IncidentSeverity, string> = {
  Critical: 'border-red-400/40 bg-red-500/15 text-red-100',
  High: 'border-orange-400/40 bg-orange-500/15 text-orange-100',
  Medium: 'border-amber-400/40 bg-amber-500/15 text-amber-100',
  Low: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100',
};

const statusClasses: Record<IncidentStatus, string> = {
  Open: 'border-red-400/40 bg-red-500/15 text-red-100',
  Investigating: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-100',
  Mitigated: 'border-blue-400/40 bg-blue-500/15 text-blue-100',
  Resolved: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100',
  Closed: 'border-zinc-400/40 bg-zinc-500/15 text-zinc-100',
};

const rcaStatusClasses: Record<RcaReportStatus, string> = {
  Draft: 'border-zinc-400/40 bg-zinc-500/15 text-zinc-100',
  Analyzing: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-100',
  NeedsHumanReview: 'border-amber-400/40 bg-amber-500/15 text-amber-100',
  ReadyForAutomation: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100',
  PrRaised: 'border-violet-400/40 bg-violet-500/15 text-violet-100',
  Completed: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100',
};

interface BadgeProps {
  children: string;
  className: string;
}

function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-md border px-2.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: IncidentSeverity }) {
  return <Badge className={severityClasses[severity]}>{severity}</Badge>;
}

export function StatusBadge({ status }: { status: IncidentStatus }) {
  return <Badge className={statusClasses[status]}>{status}</Badge>;
}

export function RcaStatusBadge({ status }: { status: RcaReportStatus }) {
  const label = status.replace(/([A-Z])/g, ' $1').trim();
  return <Badge className={rcaStatusClasses[status]}>{label}</Badge>;
}

export function AutomationBadge({
  confidence,
}: {
  confidence: ConfidenceScore;
}) {
  const isAutomated = confidence >= AUTOMATION_CONFIDENCE_THRESHOLD;

  return (
    <Badge
      className={
        isAutomated
          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
          : 'border-amber-400/40 bg-amber-500/15 text-amber-100'
      }
    >
      {isAutomated ? 'Automated' : 'Human review'}
    </Badge>
  );
}
