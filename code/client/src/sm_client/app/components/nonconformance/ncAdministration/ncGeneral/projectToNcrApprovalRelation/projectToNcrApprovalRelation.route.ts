// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const projectToNcrApprovalRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./projectToNcrApprovalRelation.component').then(m => m.ProjectToNcrApprovalRelation),
    children: [
      {
        path: '',
        redirectTo: 'projecttoncrapprovalrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'projecttoncrapprovalrelationquery',
        loadComponent: () => import('./projectToNcrApprovalRelationQuery/projectToNcrApprovalRelationQuery.component').then(m => m.ProjectToNcrApprovalRelationQuery)
      },
      {
        path: 'projecttoncrapprovalrelationlist',
        loadComponent: () => import('./projectToNcrApprovalRelationList/projectToNcrApprovalRelationList.component').then(m => m.ProjectToNcrApprovalRelationList)
      },
      {
        path: 'projecttoncrapprovalrelationresult',
        loadComponent: () => import('./projectToNcrApprovalRelationResult/projectToNcrApprovalRelationResult.component').then(m => m.ProjectToNcrApprovalRelationResult)
      }
    ]
  }
];
