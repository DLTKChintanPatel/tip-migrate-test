import { Routes } from '@angular/router';

export const departmentRoute: Routes = [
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
