import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./failureMode.component').then(m => m.FailureMode),
    children: [
      {
        path: '',
        redirectTo: 'failuremodequery',
        pathMatch: 'full'
      },
      {
        path: 'failuremodequery',
        loadComponent: () => import('./failureModeQuery/failureModeQuery.component').then(m => m.FailureModeQuery)
      },
      {
        path: 'failuremodelist',
        loadComponent: () => import('./failureModeList/failureModeList.component').then(m => m.FailureModeList)
      },
      {
        path: 'failuremodeformview',
        loadComponent: () => import('./failureModeFormView/failureModeFormView.component').then(m => m.FailureModeFormView)
      }
    ]
  }
];

export const failureModeRoute = applyUnsavedChangesGuard(routes);
