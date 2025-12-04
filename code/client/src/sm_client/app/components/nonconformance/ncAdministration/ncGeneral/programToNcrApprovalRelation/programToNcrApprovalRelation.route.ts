// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const programToNcrApprovalRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./programToNcrApprovalRelation.component').then(m => m.ProgramToNcrApprovalRelation),
    children: [
      {
        path: '',
        redirectTo: 'programtoncrapprovalrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'programtoncrapprovalrelationquery',
        loadComponent: () => import('./programToNcrApprovalRelationQuery/programToNcrApprovalRelationQuery.component').then(m => m.ProgramToNcrApprovalRelationQuery)
      },
      {
        path: 'programtoncrapprovalrelationlist',
        loadComponent: () => import('./programToNcrApprovalRelationList/programToNcrApprovalRelationList.component').then(m => m.ProgramToNcrApprovalRelationList)
      },
      {
        path: 'programtoncrapprovalrelationresult',
        loadComponent: () => import('./programToNcrApprovalRelationResult/programToNcrApprovalRelationResult.component').then(m => m.ProgramToNcrApprovalRelationResult)
      }
    ]
  }
];
