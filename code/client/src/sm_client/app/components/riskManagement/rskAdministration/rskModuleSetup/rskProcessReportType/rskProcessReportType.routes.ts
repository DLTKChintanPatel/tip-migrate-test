import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * RSK Process Report Type Screen Routes (Tier 3)
 *
 * Defines routes for the RSK Process Report Type screen and its child views.
 * Colocated with the rskProcessReportType component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskProcessReportType.component').then(m => m.RskProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'rskprocessreporttypelist',
        pathMatch: 'full'
      },
      {
        path: 'rskprocessreporttypelist',
        loadComponent: () => import('./rskProcessReportTypeList/rskProcessReportTypeList.component').then(m => m.RskProcessReportTypeList)
      },
      {
        path: 'rskprocessreporttypegeneral',
        loadComponent: () => import('./rskProcessReportTypeGeneral/rskProcessReportTypeGeneral.component').then(m => m.RskProcessReportTypeGeneral)
      },
      {
        path: 'rskprocessreporttypeintroduction',
        loadComponent: () => import('./rskProcessReportTypeIntroduction/rskProcessReportTypeIntroduction.component').then(m => m.RskProcessReportTypeIntroduction)
      },
      {
        path: 'rskprocessreporttypebodyandclosing',
        loadComponent: () => import('./rskProcessReportTypeBodyAndClosing/rskProcessReportTypeBodyAndClosing.component').then(m => m.RskProcessReportTypeBodyAndClosing)
      }
    ]
  }
];

export const RskProcessReportTypeRoute = applyUnsavedChangesGuard(routes);
