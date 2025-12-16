import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./charManagement.component').then(m => m.CharManagement),
    children: [
      {
        path: 'charmanagementformview',
        loadComponent: () => import('./charManagementFormView/charManagementFormView.component').then(m => m.CharManagementFormView)
      },
      {
        path: 'charmanagementlist',
        loadComponent: () => import('./charManagementList/charManagementList.component').then(m => m.CharManagementList)
      },
      {
        path: 'charmanagementquery',
        loadComponent: () => import('./charManagementQuery/charManagementQuery.component').then(m => m.CharManagementQuery)
      }
    ]
  }
];

export const charManagementRoute = applyUnsavedChangesGuard(routes);
