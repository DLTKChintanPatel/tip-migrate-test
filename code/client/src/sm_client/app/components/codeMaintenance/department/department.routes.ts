import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./department.component').then(m => m.Department),
    children: [
      {
        path: '',
        redirectTo: 'departmentquery',
        pathMatch: 'full'
      },
      {
        path: 'departmentquery',
        loadComponent: () => import('./departmentQuery/departmentQuery.component').then(m => m.DepartmentQuery)
      },
      {
        path: 'departmentlist',
        loadComponent: () => import('./departmentList/departmentList.component').then(m => m.DepartmentList)
      },
      {
        path: 'departmentformview',
        loadComponent: () => import('./departmentFormView/departmentFormView.component').then(m => m.DepartmentFormView)
      }
    ]
  }
];

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.department"
UI-Router: url: "/department"
UI-Router: abstract: true
Angular Router: Converted to lazy-loaded route with children
Child routes:
- departmentquery (default)
- departmentlist
- departmentformview
*/

export const departmentRoute = applyUnsavedChangesGuard(routes);
