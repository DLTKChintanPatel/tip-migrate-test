import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

/**
 * FME Type UI Config Screen Routes (Tier 3)
 *
 * Defines routes for the FME Type UI Config screen and its child views.
 * Colocated with the fmeTypeUiConfig component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeTypeUiConfig.component').then(m => m.FmeTypeUiConfigComponent),
    children: [
      {
        path: '',
        redirectTo: 'fmeidentification',
        pathMatch: 'full'
      },
      {
        path: 'fmeidentification',
        loadComponent: () => import('../../../../fmeIdentification/fmeIdentification.component').then(m => m.FmeIdentificationComponent)
      },
      {
        path: 'fmeprocessing',
        loadComponent: () => import('../../../../fmeProcessing/fmeProcessing.component').then(m => m.FmeProcessingComponent)
      },
      {
        path: 'fmeclosure',
        loadComponent: () => import('../../../../fmeClosure/fmeClosure.component').then(m => m.FmeClosureComponent)
      }
    ]
  }
];

export const FmeTypeUiConfigRoutes = applyUnsavedChangesGuard(routes);
