import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./correctiveActionCode.component').then(m => m.CorrectiveActionCode),
    children: [
      {
        path: '',
        redirectTo: 'correctiveactioncodequery',
        pathMatch: 'full'
      },
      {
        path: 'correctiveactioncodequery',
        loadComponent: () => import('./correctiveActionCodeQuery/correctiveActionCodeQuery.component').then(m => m.CorrectiveActionCodeQuery)
      },
      {
        path: 'correctiveactioncodelist',
        loadComponent: () => import('./correctiveActionCodeList/correctiveActionCodeList.component').then(m => m.CorrectiveActionCodeList)
      },
      {
        path: 'correctiveactioncodeformview',
        loadComponent: () => import('./correctiveActionCodeFormView/correctiveActionCodeFormView.component').then(m => m.CorrectiveActionCodeFormView)
      }
    ]
  }
];

export const CorrectiveActionCodeRoutes = applyUnsavedChangesGuard(routes);
