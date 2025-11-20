import { Routes } from '@angular/router';

export const AuditProcessRoute: Routes = [
  {
    path: '',
    loadComponent: () => import("./auditProcess.component").then(m => m.AuditProcessComponent),
    children: [
      {
        path: "",
        redirectTo: "auditlist",
        pathMatch: "full"
      },
      {
        path: "auditlist",
        loadComponent: () => import("./auditList/auditList.component").then(m => m.AuditListComponent)
      },
      {
        path: "auditidentification",
        loadComponent: () => import("./auditIdentification/auditIdentification.component").then(m => m.AuditIdentificationComponent)
      },
      {
        path: "auditresult",
        loadComponent: () => import("./auditResult/auditResult.component").then(m => m.AuditResultComponent)
      },
      {
        path: "offlineaudit",
        loadComponent: () => import("./offlineAudit/offlineAudit.component").then(m => m.OfflineAuditComponent)
      }
    ]
  }
];
