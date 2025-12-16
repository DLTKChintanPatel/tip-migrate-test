import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncProcessReportType.component').then(m => m.NcProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'ncprocessreporttypelist',
        pathMatch: 'full'
      },
      {
        path: 'ncprocessreporttypelist',
        loadComponent: () => import('./ncProcessReportTypeList/ncProcessReportTypeList.component').then(m => m.NcProcessReportTypeList)
      },
      {
        path: 'ncprocessreporttypegeneral',
        loadComponent: () => import('./ncProcessReportTypeGeneral/ncProcessReportTypeGeneral.component').then(m => m.NcProcessReportTypeGeneral)
      },
      {
        path: 'ncprocessreporttypeintroduction',
        loadComponent: () => import('./ncProcessReportTypeIntroduction/ncProcessReportTypeIntroduction.component').then(m => m.NcProcessReportTypeIntroduction)
      },
      {
        path: 'ncprocessreporttypebodyandclosing',
        loadComponent: () => import('./ncProcessReportTypeBodyAndClosing/ncProcessReportTypeBodyAndClosing.component').then(m => m.NcProcessReportTypeBodyAndClosing)
      }
    ]
  }
];

export const ncProcessReportTypeRoute = applyUnsavedChangesGuard(routes);
