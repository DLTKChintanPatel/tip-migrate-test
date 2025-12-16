import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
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

export const snProcessReportTypeRoute = applyUnsavedChangesGuard(routes);
