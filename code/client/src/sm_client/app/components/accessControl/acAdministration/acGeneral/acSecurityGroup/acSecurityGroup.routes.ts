import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * AC Security Group Screen Routes (Tier 3)
 *
 * Defines routes for the AC Security Group screen and its child views.
 * Colocated with the acSecurityGroup component for better maintainability.
 * Complex route with 17 children including type relations and UI config.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./acSecurityGroup.component').then(m => m.AcSecurityGroupComponent),
    children: [
      {
        path: '',
        redirectTo: 'acsecuritygroupquery',
        pathMatch: 'full'
      },
      {
        path: 'acsecuritygroupquery',
        loadComponent: () => import('./acSecurityGroupQuery/acSecurityGroupQuery.component').then(m => m.AcSecurityGroupQueryComponent)
      },
      {
        path: 'acsecuritygrouplist',
        loadComponent: () => import('./acSecurityGroupList/acSecurityGroupList.component').then(m => m.AcSecurityGroupListComponent)
      },
      {
        path: 'acsecuritygrouploginid',
        loadComponent: () => import('./acSecurityGroupLoginId/acSecurityGroupLoginId.component').then(m => m.AcSecurityGroupLoginIdComponent)
      },
      {
        path: 'acsecuritygroupsecurityview',
        loadComponent: () => import('./acSecurityGroupSecurityView/acSecurityGroupSecurityView.component').then(m => m.AcSecurityGroupSecurityViewComponent)
      },
      {
        path: 'acsecuritygroupapprovalrel',
        loadComponent: () => import('./acSecurityGroupApprovalRel/acSecurityGroupApprovalRel.component').then(m => m.AcSecurityGroupApprovalRelComponent)
      },
      {
        path: 'acsecuritygroupcmtyperel',
        loadComponent: () => import('./acSecurityGroupCmTypeRel/acSecurityGroupCmTypeRel.component').then(m => m.AcSecurityGroupCmTypeRelComponent)
      },
      {
        path: 'acsecuritygroupdispcdrel',
        loadComponent: () => import('./acSecurityGroupDispCdRel/acSecurityGroupDispCdRel.component').then(m => m.AcSecurityGroupDispCdRelComponent)
      },
      {
        path: 'acsecuritygroupdmtyperel',
        loadComponent: () => import('./acSecurityGroupDmTypeRel/acSecurityGroupDmTypeRel.component').then(m => m.AcSecurityGroupDmTypeRelComponent)
      },
      {
        path: 'acsecuritygroupfmetyperel',
        loadComponent: () => import('./acSecurityGroupFmETypeRel/acSecurityGroupFmETypeRel.component').then(m => m.AcSecurityGroupFmeTypeRelComponent)
      },
      {
        path: 'acsecuritygroupgttyperel',
        loadComponent: () => import('./acSecurityGroupGtTypeRel/acSecurityGroupGtTypeRel.component').then(m => m.AcSecurityGroupGtTypeRelComponent)
      },
      {
        path: 'acsecuritygroupnctyperel',
        loadComponent: () => import('./acSecurityGroupNcTypeRel/acSecurityGroupNcTypeRel.component').then(m => m.AcSecurityGroupNcTypeRelComponent)
      },
      {
        path: 'acsecuritygrouprsktyperel',
        loadComponent: () => import('./acSecurityGroupRskTypeRel/acSecurityGroupRskTypeRel.component').then(m => m.AcSecurityGroupRskTypeRelComponent)
      },
      {
        path: 'acsecuritygroupsprtyperel',
        loadComponent: () => import('./acSecurityGroupSprTypeRel/acSecurityGroupSprTypeRel.component').then(m => m.AcSecurityGroupSprTypeRelComponent)
      },
      {
        path: 'acsecuritygroupcatyperel',
        loadComponent: () => import('./acSecurityGroupCaTypeRel/acSecurityGroupCaTypeRel.component').then(m => m.AcSecurityGroupCaTypeRelComponent)
      },
      {
        path: 'acsecuritygroupamtyperel',
        loadComponent: () => import('./acSecurityGroupAmTypeRel/acSecurityGroupAmTypeRel.component').then(m => m.AcSecurityGroupAmTypeRelComponent)
      },
      {
        path: 'acsecuritygroupchtyperel',
        loadComponent: () => import('./acSecurityGroupChTypeRel/acSecurityGroupChTypeRel.component').then(m => m.AcSecurityGroupChTypeRelComponent)
      },
      {
        path: 'acsecuritygroupapqtyperel',
        loadComponent: () => import('./acSecurityGroupApqTypeRel/acSecurityGroupApqTypeRel.component').then(m => m.AcSecurityGroupApqTypeRelComponent)
      },
      {
        path: 'itemmasteruiconfig',
        loadChildren: () => import('./itemMasterUiConfig/itemMasterUiConfig.routes').then(m => m.ItemMasterUiConfigRoute)
      }
    ]
  }
];

export const AcSecurityGroupRoute = applyUnsavedChangesGuard(routes);
