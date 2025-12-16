import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./chVoidComplaint.component').then(m => m.ChVoidComplaint),
    children: [
      {
        path: '',
        redirectTo: 'chvoidcomplaintquery',
        pathMatch: 'full'
      },
      {
        path: 'chvoidcomplaintquery',
        loadComponent: () => import('./chVoidComplaintQuery/chVoidComplaintQuery.component').then(m => m.ChVoidComplaintQuery)
      },
      {
        path: 'chvoidcomplaintlist',
        loadComponent: () => import('./chVoidComplaintList/chVoidComplaintList.component').then(m => m.ChVoidComplaintList)
      },
      {
        path: 'chvoidcomplaintformview',
        loadComponent: () => import('./chVoidComplaintFormView/chVoidComplaintFormView.component').then(m => m.ChVoidComplaintFormView)
      }
    ]
  }
];

export const ChVoidComplaintRoute = applyUnsavedChangesGuard(routes);
