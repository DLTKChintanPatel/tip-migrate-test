import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeProcessReportType.component').then(m => m.FmeProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'fmeprocessreporttypelist',
        pathMatch: 'full'
      },
      {
        path: 'fmeprocessreporttypelist',
        loadComponent: () => import('./fmeProcessReportTypeList/fmeProcessReportTypeList.component').then(m => m.FmeProcessReportTypeList)
      },
      {
        path: 'fmeprocessreporttypegeneral',
        loadComponent: () => import('./fmeProcessReportTypeGeneral/fmeProcessReportTypeGeneral.component').then(m => m.FmeProcessReportTypeGeneral)
      },
      {
        path: 'fmeprocessreporttypeintroduction',
        loadComponent: () => import('./fmeProcessReportTypeIntroduction/fmeProcessReportTypeIntroduction.component').then(m => m.FmeProcessReportTypeIntroduction)
      },
      {
        path: 'fmeprocessreporttypebodyandclosing',
        loadComponent: () => import('./fmeProcessReportTypeBodyAndClosing/fmeProcessReportTypeBodyAndClosing.component').then(m => m.FmeProcessReportTypeBodyAndClosing)
      }
    ]
  }
];

export const FmeProcessReportTypeRoutes = applyUnsavedChangesGuard(routes);
