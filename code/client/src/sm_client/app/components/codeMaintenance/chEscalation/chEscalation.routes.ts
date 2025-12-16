import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./chEscalation.component').then(m => m.ChEscalation),
    children: [
      {
        path: '',
        redirectTo: 'chescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'chescalationquery',
        loadComponent: () => import('./chEscalationQuery/chEscalationQuery.component').then(m => m.ChEscalationQuery)
      },
      {
        path: 'chescalationlist',
        loadComponent: () => import('./chEscalationList/chEscalationList.component').then(m => m.ChEscalationList)
      },
      {
        path: 'chescalationformview',
        loadComponent: () => import('./chEscalationFormView/chEscalationFormView.component').then(m => m.ChEscalationFormView)
      }
    ]
  }
];

export const ChEscalationRoute = applyUnsavedChangesGuard(routes);
