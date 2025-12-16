import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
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

export const programToNcrApprovalRelationRoute = applyUnsavedChangesGuard(routes);
