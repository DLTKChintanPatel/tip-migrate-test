import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./chProcessReportType.component').then(m => m.ChProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'chprocessreporttypelist',
        pathMatch: 'full'
      },
      {
        path: 'chprocessreporttypelist',
        loadComponent: () => import('./chProcessReportTypeList/chProcessReportTypeList.component').then(m => m.ChProcessReportTypeList)
      },
      {
        path: 'chprocessreporttypegeneral',
        loadComponent: () => import('./chProcessReportTypeGeneral/chProcessReportTypeGeneral.component').then(m => m.ChProcessReportTypeGeneral)
      },
      {
        path: 'chprocessreporttypeintroduction',
        loadComponent: () => import('./chProcessReportTypeIntroduction/chProcessReportTypeIntroduction.component').then(m => m.ChProcessReportTypeIntroduction)
      },
      {
        path: 'chprocessreporttypebodyandclosing',
        loadComponent: () => import('./chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing.component').then(m => m.ChProcessReportTypeBodyAndClosing)
      }
    ]
  }
];

export const ChProcessReportTypeRoute = applyUnsavedChangesGuard(routes);
