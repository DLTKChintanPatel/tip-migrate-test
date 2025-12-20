// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const charManagementRoute: Routes = [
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
