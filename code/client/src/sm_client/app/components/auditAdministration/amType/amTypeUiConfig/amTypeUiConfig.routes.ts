import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amTypeUiConfig.component").then(m => m.AmTypeUiConfigComponent),
    children: [
      {
        path: "",
        redirectTo: "identification",
        pathMatch: "full"
      },
      {
        path: "identification",
        loadComponent: () => import("../../../auditProcess/auditIdentification/auditIdentification.component").then(m => m.AuditIdentificationComponent)
      },
      {
        path: "result",
        loadComponent: () => import("../../../auditProcess/auditResult/auditResult.component").then(m => m.AuditResultComponent)
      }
    ]
  }
];

export const AmTypeUiConfigRoute = applyUnsavedChangesGuard(routes);
