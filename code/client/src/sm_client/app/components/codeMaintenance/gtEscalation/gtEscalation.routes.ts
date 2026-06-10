import { Routes } from '@angular/router';

export const GtEscalationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./gtEscalation.component').then(m => m.GtEscalation),
    children: [
      {
        path: '',
        redirectTo: 'gtescalationquery',
        pathMatch: 'full'
      },

      // GT Escalation Query
      {
        path: 'gtescalationquery',
        loadComponent: () => import('./gtEscalationQuery/gtEscalationQuery.component').then(m => m.GtEscalationQuery)
      },

      // GT Escalation List
      {
        path: 'gtescalationlist',
        loadComponent: () => import('./gtEscalationList/gtEscalationList.component').then(m => m.GtEscalationList)
      },

      // GT Escalation Form View
      {
        path: 'gtescalationformview',
        loadComponent: () => import('./gtEscalationFormView/gtEscalationFormView.component').then(m => m.GtEscalationFormView)
      }
    ]
  }
];
