import { Routes } from '@angular/router';

export const ChVoidComplaintRoute: Routes = [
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
