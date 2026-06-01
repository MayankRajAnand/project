#AI Powered RCA investigation dashboard.
Requirements
1) Automatic analysis of incident.
2) Collect logs.
3) KnowledgeBase from Documents.
4) Possible fixed
5) Pr for those fixes.

(id, title, status, ) -->Dashboard
[
  {
    "id": "INC-101",
    "title": "Flutter app crash on startup",
    "severity": "Critical",
    "status": "Open",
    "confidence": 92,
    "summary": "Application crashes immediately after launch on Android 15 devices.",
    "rootCause": "A null pointer exception occurs during dependency initialization.",
    "suggestedFixes": [
      "Add null safety check",
      "Initialize dependency before app launch",
      "Add startup validation"
    ]
  },
  {
    "id": "INC-102",
    "title": "Podcast API timeout",
    "severity": "Medium",
    "status": "Investigating",
    "confidence": 65,
    "summary": "Content service requests are timing out intermittently.",
    "rootCause": "Database query execution time increased significantly.",
    "suggestedFixes": [
      "Optimize SQL query",
      "Add database index",
      "Introduce caching layer"
    ]
  },
  {
    "id": "INC-103",
    "title": "Login failures",
    "severity": "High",
    "status": "Resolved",
    "confidence": 88,
    "summary": "Users are unable to login after recent deployment.",
    "rootCause": "Authentication token validation mismatch.",
    "suggestedFixes": [
      "Rollback token format change",
      "Invalidate stale tokens",
      "Deploy authentication hotfix"
    ]
  }
]


Functional Requirement
1) If confidence is less than 70% then human intervention, else its automated fully. It should be able to raise the PR.


Non Functional Requirement
2) 



#Structure

#Protecetd routes


we should be having 2 pages
/dashboard
/dashboard:/incident


#componnets
Header
IncidentTable.tsx
IncidentHeader common card
RCA section
LogsPanel


api
rcaAPi.ts
logsAPi.ts
incidentAPI.ts

Use zustand for state management

layout--> for a common layout for dashboards