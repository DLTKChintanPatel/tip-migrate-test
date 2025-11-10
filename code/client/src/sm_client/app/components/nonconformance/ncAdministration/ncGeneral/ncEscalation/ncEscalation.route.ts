// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ncEscalationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncEscalation.component').then(m => m.NcEscalation),
    children: [
      {
        path: '',
        redirectTo: 'ncescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'ncescalationquery',
        loadComponent: () => import('./ncEscalationQuery/ncEscalationQuery.component').then(m => m.NcEscalationQuery)
      },
      {
        path: 'ncescalationlist',
        loadComponent: () => import('./ncEscalationList/ncEscalationList.component').then(m => m.NcEscalationList)
      },
      {
        path: 'ncescalationformview',
        loadComponent: () => import('./ncEscalationFormView/ncEscalationFormView.component').then(m => m.NcEscalationFormView)
      }
    ]
  }
];
