import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riPriorityByPartNumber.component').then(m => m.RiPriorityByPartNumber),
    children: [
      {
        path: '',
        redirectTo: 'riprioritybypartnumberquery',
        pathMatch: 'full'
      },
      {
        path: 'riprioritybypartnumberquery',
        loadComponent: () => import('./riPriorityByPartNumberQuery/riPriorityByPartNumberQuery.component').then(m => m.RiPriorityByPartNumberQuery)
      },
      {
        path: 'riprioritybypartnumberlist',
        loadComponent: () => import('./riPriorityByPartNumberList/riPriorityByPartNumberList.component').then(m => m.RiPriorityByPartNumberList)
      },
      {
        path: 'riprioritybypartnumberformview',
        loadComponent: () => import('./riPriorityByPartNumberFormView/riPriorityByPartNumberFormView.component').then(m => m.RiPriorityByPartNumberFormView)
      }
    ]
  }
];

export const riPriorityByPartNumberRoute = applyUnsavedChangesGuard(routes);
