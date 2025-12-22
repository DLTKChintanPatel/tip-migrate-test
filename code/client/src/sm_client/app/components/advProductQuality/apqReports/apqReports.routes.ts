import { Routes } from '@angular/router';

export const ApqReportsRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./apqReports.component').then(m => m.ApqReports),
    children: [
      {
        path: '',
        redirectTo: 'apqtrackingreport',
        pathMatch: 'full'
      },
      {
        path: 'apqtrackingreport',
        loadComponent: () => import('./apqTrackingReport/apqTrackingReport.component').then(m => m.ApqTrackingReport)
      }
    ]
  }
];
