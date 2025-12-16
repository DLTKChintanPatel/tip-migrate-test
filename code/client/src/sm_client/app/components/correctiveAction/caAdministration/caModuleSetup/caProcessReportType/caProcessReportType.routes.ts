import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caProcessReportType.component').then(m => m.CaProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'caprocessreporttypelist',
        pathMatch: 'full'
      },
      {
        path: 'caprocessreporttypebodyandclosing',
        loadComponent: () => import('./caProcessReportTypeBodyAndClosing/caProcessReportTypeBodyAndClosing.component').then(m => m.CaProcessReportTypeBodyAndClosing)
      },
      {
        path: 'caprocessreporttypegeneral',
        loadComponent: () => import('./caProcessReportTypeGeneral/caProcessReportTypeGeneral.component').then(m => m.CaProcessReportTypeGeneral)
      },
      {
        path: 'caprocessreporttypeintroduction',
        loadComponent: () => import('./caProcessReportTypeIntroduction/caProcessReportTypeIntroduction.component').then(m => m.CaProcessReportTypeIntroduction)
      },
      {
        path: 'caprocessreporttypelist',
        loadComponent: () => import('./caProcessReportTypeList/caProcessReportTypeList.component').then(m => m.CaProcessReportTypeList)
      }
    ]
  }
];

export const CaProcessReportTypeRoute = applyUnsavedChangesGuard(routes);
