import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Escalation Routes
 *
 * Defines routes for the TM Escalation screen and its child views.
 * Colocated with the tmEscalation component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmEscalation.component').then(m => m.TmEscalation),
    children: [
      {
        path: '',
        redirectTo: 'tmescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'tmescalationquery',
        loadComponent: () => import('./tmEscalationQuery/tmEscalationQuery.component').then(m => m.TmEscalationQuery)
      },
      {
        path: 'tmescalationlist',
        loadComponent: () => import('./tmEscalationList/tmEscalationList.component').then(m => m.TmEscalationList)
      },
      {
        path: 'tmescalationformview',
        loadComponent: () => import('./tmEscalationFormView/tmEscalationFormView.component').then(m => m.TmEscalationFormView)
      }
    ]
  }
];

export const TmEscalationRoutes = applyUnsavedChangesGuard(routes);
