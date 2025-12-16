import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

/**
 * FME Type Relations Screen Routes (Tier 3)
 *
 * Defines routes for the FME Type Relations screen and its child views.
 * Colocated with the fmeTypeRelations component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeTypeRelations.component').then(m => m.FmeTypeRelationsComponent),
    children: [
      {
        path: '',
        redirectTo: 'fmetyperelapprovalgroup',
        pathMatch: 'full'
      },
      {
        path: 'fmetyperelapprovalgroup',
        loadComponent: () => import('./fmeTypeRelApprovalGroup/fmeTypeRelApprovalGroup.component').then(m => m.FmeTypeRelApprovalGroupComponent)
      },
      {
        path: 'fmetyperelcatype',
        loadComponent: () => import('./fmeTypeRelCaType/fmeTypeRelCaType.component').then(m => m.FmeTypeRelCaTypeComponent)
      },
      {
        path: 'fmetyperelprocessreport',
        loadComponent: () => import('./fmeTypeRelProcessReport/fmeTypeRelProcessReport.component').then(m => m.FmeTypeRelProcessReportComponent)
      }
    ]
  }
];

export const FmeTypeRelationsRoutes = applyUnsavedChangesGuard(routes);
