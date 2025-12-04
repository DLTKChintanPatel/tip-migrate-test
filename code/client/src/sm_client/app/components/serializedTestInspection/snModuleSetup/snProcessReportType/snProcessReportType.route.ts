// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const snProcessReportTypeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./snProcessReportType.component').then(m => m.SnProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'snprocreporttypelist',
        pathMatch: 'full'
      },
      {
        path: 'snprocreporttypelist',
        loadComponent: () => import('./snProcessReportTypeList/snProcessReportTypeList.component').then(m => m.SnProcessReportTypeList)
      },
      {
        path: 'snprocreporttypegeneral',
        loadComponent: () => import('./snProcessReportTypeGeneral/snProcessReportTypeGeneral.component').then(m => m.SnProcessReportTypeGeneral)
      },
      {
        path: 'snprocreporttypebody',
        loadComponent: () => import('./snProcessReportTypeBodyAndClosing/snProcessReportTypeBodyAndClosing.component').then(m => m.SnProcessReportTypeBodyAndClosing)
      }
    ]
  }
];
