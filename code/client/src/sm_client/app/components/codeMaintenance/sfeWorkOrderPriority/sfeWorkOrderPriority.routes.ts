import { Routes } from '@angular/router';

export const SfeWorkOrderPriorityRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./sfeWorkOrderPriority.component').then(m => m.SfeWorkOrderPriority),
    children: [
      {
        path: '',
        redirectTo: 'sfeworkorderpriorityquery',
        pathMatch: 'full'
      },
      {
        path: 'sfeworkorderpriorityquery',
        loadComponent: () => import('./sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery.component').then(m => m.SfeWorkOrderPriorityQuery)
      },
      {
        path: 'sfeworkorderprioritylist',
        loadComponent: () => import('./sfeWorkOrderPriorityList/sfeWorkOrderPriorityList.component').then(m => m.SfeWorkOrderPriorityList)
      },
      {
        path: 'sfeworkorderpriorityformview',
        loadComponent: () => import('./sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView.component').then(m => m.SfeWorkOrderPriorityFormView)
      }
    ]
  }
];
