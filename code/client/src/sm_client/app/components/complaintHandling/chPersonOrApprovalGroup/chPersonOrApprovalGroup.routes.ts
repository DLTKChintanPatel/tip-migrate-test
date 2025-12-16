import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./chPersonOrApprovalGroup.component').then(m => m.ChPersonOrApprovalGroup),
    children: [
      {
        path: '',
        redirectTo: 'chpersonorapprovalgroupquery',
        pathMatch: 'full'
      },
      {
        path: 'chpersonorapprovalgroupquery',
        loadComponent: () => import('./chPersonOrApprovalGroupQuery/chPersonOrApprovalGroupQuery.component').then(m => m.ChPersonOrApprovalGroupQuery)
      },
      {
        path: 'chpersonorapprovalgrouplist',
        loadComponent: () => import('./chPersonOrApprovalGroupList/chPersonOrApprovalGroupList.component').then(m => m.ChPersonOrApprovalGroupList)
      }
    ]
  }
];

export const ChPersonOrApprovalGroupRoute = applyUnsavedChangesGuard(routes);
