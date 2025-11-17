// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const clauseToCommonCritRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./clauseToCommonCrit.component').then(m => m.ClauseToCommonCrit),
    children: [
      {
        path: '',
        redirectTo: 'riclausetocritclausequery',
        pathMatch: 'full'
      },
      {
        path: 'riclausetocritclausequery',
        loadComponent: () => import('./clauseToCommonCritQuery/clauseToCommonCritQuery.component').then(m => m.ClauseToCommonCritQuery)
      },
      {
        path: 'riclauseidlist',
        loadComponent: () => import('./riClauseIdList/riClauseIdList.component').then(m => m.RiClauseIdList)
      },
      {
        path: 'riclausetocommoncrit',
        loadComponent: () => import('./riClauseToCommonCrit/riClauseToCommonCrit.component').then(m => m.RiClauseToCommonCriteria)
      }
    ]
  }
];
