import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncEscalation.component').then(m => m.NcEscalation),
    children: [
      {
        path: '',
        redirectTo: 'ncescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'ncescalationquery',
        loadComponent: () => import('./ncEscalationQuery/ncEscalationQuery.component').then(m => m.NcEscalationQuery)
      },
      {
        path: 'ncescalationlist',
        loadComponent: () => import('./ncEscalationList/ncEscalationList.component').then(m => m.NcEscalationList)
      },
      {
        path: 'ncescalationformview',
        loadComponent: () => import('./ncEscalationFormView/ncEscalationFormView.component').then(m => m.NcEscalationFormView)
      }
    ]
  }
];

export const ncEscalationRoute = applyUnsavedChangesGuard(routes);
