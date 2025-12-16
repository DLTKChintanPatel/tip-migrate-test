import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const clauseToCommonCritRoute = applyUnsavedChangesGuard(routes);
