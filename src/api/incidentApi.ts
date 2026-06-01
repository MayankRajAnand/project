import { incidentDashboardItems, incidents } from '../data/sampleRcaData';
import type { Incident, IncidentDashboardItem, IncidentId } from '../types';

const cloneIncident = (incident: Incident): Incident => ({
  ...incident,
  affectedServices: [...incident.affectedServices],
});

const cloneDashboardItem = (
  incident: IncidentDashboardItem,
): IncidentDashboardItem => ({
  ...incident,
  suggestedFixes: [...incident.suggestedFixes],
});

export const incidentApi = {
  async getDashboardItems(): Promise<IncidentDashboardItem[]> {
    return incidentDashboardItems.map(cloneDashboardItem);
  },

  async getIncidents(): Promise<Incident[]> {
    return incidents.map(cloneIncident);
  },

  async getIncidentById(incidentId: IncidentId): Promise<Incident | undefined> {
    const incident = incidents.find(({ id }) => id === incidentId);
    return incident ? cloneIncident(incident) : undefined;
  },
};
