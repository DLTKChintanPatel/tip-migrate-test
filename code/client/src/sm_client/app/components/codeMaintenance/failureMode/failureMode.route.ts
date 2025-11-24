// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const failureModeRoute: Routes = [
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
