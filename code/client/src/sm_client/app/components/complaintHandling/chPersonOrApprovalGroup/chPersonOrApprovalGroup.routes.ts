import { Routes } from '@angular/router';

export const ChPersonOrApprovalGroupRoute: Routes = [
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
