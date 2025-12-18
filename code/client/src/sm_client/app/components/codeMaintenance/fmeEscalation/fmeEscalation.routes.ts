import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
