// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riPriorityByPoLineNumberRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riPriorityByPoLineNumber.component').then(m => m.RiPriorityByPoLineNumber),
    children: [
      {
        path: '',
        redirectTo: 'riprioritybypolinenumberquery',
        pathMatch: 'full'
      },
      {
        path: 'riprioritybypolinenumberquery',
        loadComponent: () => import('./riPriorityByPoLineNumberQuery/riPriorityByPoLineNumberQuery.component').then(m => m.RiPriorityByPoLineNumberQuery)
      },
      {
        path: 'riprioritybypolinenumberlist',
        loadComponent: () => import('./riPriorityByPoLineNumberList/riPriorityByPoLineNumberList.component').then(m => m.RiPriorityByPoLineNumberList)
      },
      {
        path: 'riprioritybypolinenumberformview',
        loadComponent: () => import('./riPriorityByPoLineNumberFormView/riPriorityByPoLineNumberFormView.component').then(m => m.RiPriorityByPoLineNumberFormView)
      }
    ]
  }
];
