import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * FME Escalation Screen Routes (Tier 3)
 *
 * Defines routes for the FME Escalation screen and its child views.
 * Colocated with the fmeEscalation component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeEscalation.component').then(m => m.FmeEscalation),
    children: [
      {
        path: '',
        redirectTo: 'fmeescalationlist',
        pathMatch: 'full'
      },
      {
        path: 'fmeescalationlist',
        loadComponent: () => import('./fmeEscalationList/fmeEscalationList.component').then(m => m.FmeEscalationList)
      },
      {
        path: 'fmeescalationformview',
        loadComponent: () => import('./fmeEscalationFormView/fmeEscalationFormView.component').then(m => m.FmeEscalationFormView)
      },
      {
        path: 'fmeescalationquery',
        loadComponent: () => import('./fmeEscalationQuery/fmeEscalationQuery.component').then(m => m.FmeEscalationQuery)
      }
    ]
  }
];

export const FmeEscalationRoutes = applyUnsavedChangesGuard(routes);
