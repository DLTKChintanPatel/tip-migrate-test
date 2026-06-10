import { Routes } from '@angular/router';

export const OperationToCommonRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./operationToCommonRelation.component').then(m => m.OperationToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'operationtocommonquery',
        pathMatch: 'full'
      },

      // Operation to Common Query
      {
        path: 'operationtocommonquery',
        loadComponent: () => import('./operationToCommonQuery/operationToCommonQuery.component').then(m => m.OperationToCommonQuery)
      },

      // Operation to Common List
      {
        path: 'operationtocommonlist',
        loadComponent: () => import('./operationToCommonList/operationToCommonList.component').then(m => m.OperationToCommonList)
      },

      // Operation to Common Criteria
      {
        path: 'operationtocommoncriteria',
        loadComponent: () => import('./operationToCommonCrit/operationToCommonCrit.component').then(m => m.OperationToCommonCrit)
      }
    ]
  }
];
