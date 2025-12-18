import { Routes } from '@angular/router';

export const CmEscalationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmEscalation.component').then(m => m.CmEscalation),
    children: [
      {
        path: '',
        redirectTo: 'cmescalationquery',
        pathMatch: 'full'
      },

      // CM Escalation Query
      {
        path: 'cmescalationquery',
        loadComponent: () => import('./cmEscalationQuery/cmEscalationQuery.component').then(m => m.CmEscalationQuery)
      },

      // CM Escalation List
      {
        path: 'cmescalationlist',
        loadComponent: () => import('./cmEscalationList/cmEscalationList.component').then(m => m.CmEscalationList)
      },

      // CM Escalation Form View
      {
        path: 'cmescalationformview',
        loadComponent: () => import('./cmEscalationFormView/cmEscalationFormView.component').then(m => m.CmEscalationFormView)
      }
    ]
  }
];
