import { Routes } from '@angular/router';

export const ProcedureToCommonRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./procedureToCommonRelation.component').then(m => m.ProcedureToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'proceduretocommonrelationquery',
        pathMatch: 'full'
      },

      // Procedure to Common Relation Query
      {
        path: 'proceduretocommonrelationquery',
        loadComponent: () => import('./procedureToCommonRelationQuery/procedureToCommonRelationQuery.component').then(m => m.ProcedureToCommonRelationQuery)
      },

      // Procedure to Common Relation List
      {
        path: 'proceduretocommonrelationlist',
        loadComponent: () => import('./procedureToCommonRelationList/procedureToCommonRelationList.component').then(m => m.ProcedureToCommonRelationList)
      },

      // Procedure to Common Relation Form View
      {
        path: 'proceduretocommonrelationformview',
        loadComponent: () => import('./procedureToCommonRelationFormView/procedureToCommonRelationFormView.component').then(m => m.ProcedureToCommonRelationFormView)
      }
    ]
  }
];
