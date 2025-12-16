import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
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

export const AuditProcessRoute = applyUnsavedChangesGuard(routes);
