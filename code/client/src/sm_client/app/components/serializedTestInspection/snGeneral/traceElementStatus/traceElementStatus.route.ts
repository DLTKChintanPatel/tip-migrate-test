// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const traceElementStatusRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./traceElementStatus.component').then(m => m.TraceElementStatus),
    children: [
      {
        path: '',
        redirectTo: 'traceelementstatusquery',
        pathMatch: 'full'
      },
      {
        path: 'traceelementstatusquery',
        loadComponent: () => import('./traceElementStatusQuery/traceElementStatusQuery.component').then(m => m.TraceElementStatusQuery)
      },
      {
        path: 'traceelementstatuslist',
        loadComponent: () => import('./traceElementStatusList/traceElementStatusList.component').then(m => m.TraceElementStatusList)
      },
      {
        path: 'traceelementstatusformview',
        loadComponent: () => import('./traceElementStatusFormView/traceElementStatusFormView.component').then(m => m.TraceElementStatusFormView)
      }
    ]
  }
];
