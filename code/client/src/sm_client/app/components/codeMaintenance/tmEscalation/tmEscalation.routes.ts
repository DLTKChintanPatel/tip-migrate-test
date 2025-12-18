import { Routes } from '@angular/router';

export const TmEscalationRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmEscalation.component').then(m => m.TmEscalation),
    children: [
      {
        path: '',
        redirectTo: 'tmescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'tmescalationquery',
        loadComponent: () => import('./tmEscalationQuery/tmEscalationQuery.component').then(m => m.TmEscalationQuery)
      },
      {
        path: 'tmescalationlist',
        loadComponent: () => import('./tmEscalationList/tmEscalationList.component').then(m => m.TmEscalationList)
      },
      {
        path: 'tmescalationformview',
        loadComponent: () => import('./tmEscalationFormView/tmEscalationFormView.component').then(m => m.TmEscalationFormView)
      }
    ]
  }
];
