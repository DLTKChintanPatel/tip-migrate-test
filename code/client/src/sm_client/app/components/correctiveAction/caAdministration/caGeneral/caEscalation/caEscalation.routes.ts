import { Routes } from '@angular/router';

export const CaEscalationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./caEscalation.component').then(m => m.CaEscalation),
    children: [
      {
        path: '',
        redirectTo: 'caescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'caescalationformview',
        loadComponent: () => import('./caEscalationFormView/caEscalationFormView.component').then(m => m.CaEscalationFormView)
      },
      {
        path: 'caescalationlist',
        loadComponent: () => import('./caEscalationList/caEscalationList.component').then(m => m.CaEscalationList)
      },
      {
        path: 'caescalationquery',
        loadComponent: () => import('./caEscalationQuery/caEscalationQuery.component').then(m => m.CaEscalationQuery)
      }
    ]
  }
];
