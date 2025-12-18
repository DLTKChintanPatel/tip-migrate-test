import { Routes } from '@angular/router';

export const AmTypeUiConfigRoute: Routes = [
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
