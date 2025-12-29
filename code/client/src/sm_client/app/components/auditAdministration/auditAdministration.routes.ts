import { Routes } from '@angular/router';

export const AuditAdministrationRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./auditAdministration.component').then(m => m.AuditAdministrationComponent),
    children: [
      {
        path: '',
        redirectTo: 'amtocarelationreport',
        pathMatch: 'full'
      },
      {
        path: 'amtocarelationreport',
        loadComponent: () => import('./amToCaRelationReport/amToCaRelationReport.component').then(m => m.AmToCaRelationReport)
      },
      {
        path: 'auditcompletionreport',
        loadComponent: () => import('./auditCompletionReport/auditCompletionReport.component').then(m => m.AuditCompletionReport)
      },
      {
        path: 'auditschedulereport',
        loadComponent: () => import('./auditScheduleReport/auditScheduleReport.component').then(m => m.AuditScheduleReport)
      },
      {
        path: 'auditschedulecalendarreport',
        loadComponent: () => import('./auditScheduleCalendarReport/auditScheduleCalendarReport.component').then(m => m.AuditScheduleCalendarReport)
      }
    ]
  }
];
