import { rcaReports } from '../data/sampleRcaData';
import type { IncidentId, RcaReport, SuggestedFix } from '../types';

export interface PullRequestResult {
  incidentId: IncidentId;
  branchName: string;
  pullRequestUrl: string;
}

const cloneSuggestedFix = (suggestedFix: SuggestedFix): SuggestedFix => ({
  ...suggestedFix,
});

const cloneRcaReport = (report: RcaReport): RcaReport => ({
  ...report,
  suggestedFixes: report.suggestedFixes.map(cloneSuggestedFix),
  evidenceLogIds: [...report.evidenceLogIds],
});

export const rcaApi = {
  async getRcaReports(): Promise<RcaReport[]> {
    return rcaReports.map(cloneRcaReport);
  },

  async getRcaReportByIncidentId(
    incidentId: IncidentId,
  ): Promise<RcaReport | undefined> {
    const report = rcaReports.find((rcaReport) => rcaReport.incidentId === incidentId);
    return report ? cloneRcaReport(report) : undefined;
  },

  async raisePullRequestForIncident(
    incidentId: IncidentId,
  ): Promise<PullRequestResult> {
    const report = rcaReports.find((rcaReport) => rcaReport.incidentId === incidentId);

    if (!report) {
      throw new Error(`Missing RCA report for incident ${incidentId}.`);
    }

    if (report.automationDecision === 'HumanReviewRequired') {
      throw new Error('Human review is required before raising a pull request.');
    }

    return {
      incidentId,
      branchName: `auto-rca/${incidentId.toLowerCase()}`,
      pullRequestUrl: `https://git.example.com/rca-dashboard/pulls/${incidentId}`,
    };
  },
};
