import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./approvalGroup.component').then(m => m.ApprovalGroupComponent),
    children: [
      {
        path: '',
        redirectTo: 'approvalgroupquery',
        pathMatch: 'full'
      },
      {
        path: 'approvalgroupquery',
        loadComponent: () => import('./approvalGroupQuery/approvalGroupQuery.component').then(m => m.ApprovalGroupQueryComponent)
      },
      {
        path: 'approvalgrouplist',
        loadComponent: () => import('./approvalGroupList/approvalGroupList.component').then(m => m.ApprovalGroupListComponent)
      },
      {
        path: 'approvalgroupformview',
        loadComponent: () => import('./approvalGroupFromView/approvalGroupFormView.component').then(m => m.ApprovalGroupFormViewComponent),
        children: [
          {
            path: '',
            redirectTo: 'amloginidrelation',
            pathMatch: 'full'
          },
          {
            path: 'apprgrprelationoverview',
            loadComponent: () => import('./approvalGroupFromView/apprGrpRelationOverview/apprGrpRelationOverview.component').then(m => m.ApprGrpRelationOverviewComponent)
          },
          {
            path: 'amloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/amLoginIdRelation/amLoginIdRelation.component').then(m => m.AmLoginIdRelationComponent)
          },
          {
            path: 'apqloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/apqLoginIdRelation/apqLoginIdRelation.component').then(m => m.ApqLoginIdRelationComponent)
          },
          {
            path: 'caloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/caLoginIdRelation/caLoginIdRelation.component').then(m => m.CaLoginIdRelationComponent)
          },
          {
            path: 'chloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/chLoginIdRelation/chLoginIdRelation.component').then(m => m.ChLoginIdRelationComponent)
          },
          {
            path: 'cmloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/cmLoginIdRelation/cmLoginIdRelation.component').then(m => m.CmLoginIdRelationComponent)
          },
          {
            path: 'dmloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/dmLoginIdRelation/dmLoginIdRelation.component').then(m => m.DmLoginIdRelationComponent)
          },
          {
            path: 'fmeloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/fmeLoginIdRelation/fmeLoginIdRelation.component').then(m => m.FmeLoginIdRelationComponent)
          },
          {
            path: 'ncloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/ncLoginIdRelation/ncLoginIdRelation.component').then(m => m.NcLoginIdRelationComponent)
          },
          {
            path: 'rskloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/rskLoginIdRelation/rskLoginIdRelation.component').then(m => m.RskLoginIdRelationComponent)
          },
          {
            path: 'sfeloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/sfeLoginIdRelation/sfeLoginIdRelation.component').then(m => m.SfeLoginIdRelationComponent)
          },
          {
            path: 'tmloginidrelation',
            loadComponent: () => import('./approvalGroupFromView/tmLoginIdRelation/tmLoginIdRelation.component').then(m => m.TmLoginIdRelationComponent)
          }
        ]
      },
      {
        path: 'approvalgroupsupplieraccess',
        loadComponent: () => import('./approvalGroupSupplierAccess/approvalGroupSupplierAccess.component').then(m => m.ApprovalGroupSupplierAccessComponent)
      }
    ]
  }
];

export const ApprovalGroupRoute = applyUnsavedChangesGuard(routes);
