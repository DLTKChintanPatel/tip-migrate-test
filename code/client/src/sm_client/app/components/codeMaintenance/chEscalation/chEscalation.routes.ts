import { Routes } from '@angular/router';

export const ChEscalationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./chEscalation.component').then(m => m.ChEscalation),
    children: [
      {
        path: '',
        redirectTo: 'chescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'chescalationquery',
        loadComponent: () => import('./chEscalationQuery/chEscalationQuery.component').then(m => m.ChEscalationQuery)
      },
      {
        path: 'chescalationlist',
        loadComponent: () => import('./chEscalationList/chEscalationList.component').then(m => m.ChEscalationList)
      },
      {
        path: 'chescalationformview',
        loadComponent: () => import('./chEscalationFormView/chEscalationFormView.component').then(m => m.ChEscalationFormView)
      }
    ]
  }
];
