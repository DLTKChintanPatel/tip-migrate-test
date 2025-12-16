import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
  path: '',
  loadComponent: () => import('./dmType.component').then(m => m.DmType),
  children: [
    {
      path: '',
      redirectTo: 'dmtypelist',
      pathMatch: 'full'
    },
    {
      path: 'dmtypelist',
      loadComponent: () => import('./dmTypeList/dmTypeList.component').then(m => m.DmTypeList)
    },
    {
      path: 'dmtypeactivation',
      loadComponent: () => import('./dmTypeActivation/dmTypeActivation.component').then(m => m.DmTypeActivation)
    },
    {
      path: 'dmtypeintegration',
      loadComponent: () => import('./dmTypeIntegration/dmTypeIntegration.component').then(m => m.DmTypeIntegration)
    },
    {
      path: 'dmtypecodeusage',
      loadComponent: () => import('./dmTypeCodeUsage/dmTypeCodeUsage.component').then(m => m.DmTypeCodeUsage)
    },
    {
      path: 'dmtypevalidation',
      loadComponent: () => import('./dmTypeValidation/dmTypeValidation.component').then(m => m.DmTypeValidation)
    },
    {
      path: 'dmtypeuiconfig',
      loadComponent: () => import('./dmTypeUiConfig/dmTypeUiConfig.component').then(m => m.DmTypeUiConfig),
      children: [
        {
          path: '',
          redirectTo: 'parentdocument',
          pathMatch: 'full'
        },
        {
          path: 'parentdocument',
          loadComponent: () => import('src/sm_client/app/components/documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.component').then(m => m.DmParentDocumentComponent)
        }
      ]
    },
    {
      path: 'dmtypevoidrevreassign',
      loadComponent: () => import('./dmTypeVoidRevReassign/dmTypeVoidRevReassign.component').then(m => m.DmTypeVoidRevReassign)
    },
    {
      path: 'dmtypeapprovalgroup',
      loadComponent: () => import('./dmTypeApprovalGroup/dmTypeApprovalGroup.component').then(m => m.DmTypeApprovalGroup)
    },
    {
      path: 'dmtypecategoryrelation',
      loadComponent: () => import('./dmTypeCategoryRelation/dmTypeCategoryRelation.component').then(m => m.DmTypeCategoryRelation)
    },
    {
      path: 'dmtypeescalation',
      loadComponent: () => import('./dmTypeEscalation/dmTypeEscalation.component').then(m => m.DmTypeEscalation)
    },
    {
      path: 'dmtypecomments',
      loadComponent: () => import('./dmTypeComments/dmTypeComments.component').then(m => m.DmTypeComments)
    },
    {
      path: 'dmtypehistory',
      loadComponent: () => import('./dmTypeHistory/dmTypeHistory.component').then(m => m.DmTypeHistory)
    }
  ]
}];

export const DmTypeRoute = applyUnsavedChangesGuard(routes);

// Original UI-Router state (converted):
/*
UI-Router: name: "/app/dmtype"
UI-Router: url: "/dmtype"
UI-Router: abstract: true
Angular Router: path: "" with children array

Child routes:
  - dmtypelist: DM Type List
  - dmtypeactivation: DM Type Activation
  - dmtypeintegration: DM Type Integration
  - dmtypecodeusage: DM Type Code Usage
  - dmtypevalidation: DM Type Validation
  - dmtypeuiconfig/parentdocument: DM Type UI Configuration
  - dmtypevoidrevreassign: DM Type Void/Rev/Reassign
  - dmtypeapprovalgroup: DM Type Approval Group
  - dmtypecategoryrelation: DM Type Category Relation
  - dmtypeescalation: DM Type Escalation
  - dmtypecomments: DM Type Comments
  - dmtypehistory: DM Type History
*/
