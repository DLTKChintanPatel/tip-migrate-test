import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caEscalation.component').then(m => m.CaEscalation),
    children: [
      {
        path: '',
        redirectTo: 'caescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'caescalationformview',
        loadComponent: () => import('./caEscalationFormView/caEscalationFormView.component').then(m => m.CaEscalationFormView)
      },
      {
        path: 'caescalationlist',
        loadComponent: () => import('./caEscalationList/caEscalationList.component').then(m => m.CaEscalationList)
      },
      {
        path: 'caescalationquery',
        loadComponent: () => import('./caEscalationQuery/caEscalationQuery.component').then(m => m.CaEscalationQuery)
      }
    ]
  }
];

export const CaEscalationRoute = applyUnsavedChangesGuard(routes);
