import { Routes } from '@angular/router';

export const RskReportsRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskReports.component').then(m => m.RskReports),
    children: [
      {
        path: '',
        redirectTo: 'rsktrackingreport',
        pathMatch: 'full'
      },
      {
        path: 'rsktrackingreport',
        loadComponent: () => import('./rskTrackingReport/rskTrackingReport.component').then(m => m.RskTrackingReport)
      }
    ]
  }
];
