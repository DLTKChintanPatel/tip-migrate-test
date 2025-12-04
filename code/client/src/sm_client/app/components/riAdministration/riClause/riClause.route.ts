// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riClauseRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riClause.component').then(m => m.RiClause),
    children: [
      {
        path: '',
        redirectTo: 'riclausequery',
        pathMatch: 'full'
      },
      {
        path: 'riclausequery',
        loadComponent: () => import('./riClauseQuery/riClauseQuery.component').then(m => m.RiClauseQuery)
      },
      {
        path: 'riclauselist',
        loadComponent: () => import('./riClauseList/riClauseList.component').then(m => m.RiClauseList)
      },
      {
        path: 'riclauseformview',
        loadComponent: () => import('./riClauseFormView/riClauseFormView.component').then(m => m.RiClauseFormView)
      }
    ]
  }
];
