import { Routes } from '@angular/router';

export const FmeReportsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeReports.component').then(m => m.FmeReports),
    children: [
      {
        path: '',
        redirectTo: 'fmetrackingreport',
        pathMatch: 'full'
      },
      {
        path: 'fmetrackingreport',
        loadComponent: () => import('./fmeTrackingReport/fmeTrackingReport.component').then(m => m.FmeTrackingReport)
      }
    ]
  }
];
