import { Routes } from '@angular/router';

export const FmeEscalationRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeEscalation.component').then(m => m.FmeEscalation),
    children: [
      {
        path: '',
        redirectTo: 'fmeescalationlist',
        pathMatch: 'full'
      },
      {
        path: 'fmeescalationlist',
        loadComponent: () => import('./fmeEscalationList/fmeEscalationList.component').then(m => m.FmeEscalationList)
      },
      {
        path: 'fmeescalationformview',
        loadComponent: () => import('./fmeEscalationFormView/fmeEscalationFormView.component').then(m => m.FmeEscalationFormView)
      },
      {
        path: 'fmeescalationquery',
        loadComponent: () => import('./fmeEscalationQuery/fmeEscalationQuery.component').then(m => m.FmeEscalationQuery)
      }
    ]
  }
];
