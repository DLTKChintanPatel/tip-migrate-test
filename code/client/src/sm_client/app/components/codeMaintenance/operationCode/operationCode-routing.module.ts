import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * Operation Code Router configuration
 * 
 * Converted from UI-Router states:
 * - app.operationcode (abstract) -> /operation-code (container)
 * - app.operationcode.operationcodequery -> /operation-code/query
 * - app.operationcode.operationcodelist -> /operation-code/list  
 * - app.operationcode.operationcodedetails -> /operation-code/details
 * - app.operationcode.operationcustomdatacapture -> /operation-code/custom-data-capture
 * - app.operationcode.operationcodeskilllevelrelation -> /operation-code/skill-level-relation
 * - app.operationcode.operationcodedefectrelation -> /operation-code/defect-relation
 * - app.operationcode.operationcodeapprovals -> /operation-code/approvals
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./operationCode.component').then(m => m.OperationCodeComponent),
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        loadComponent: () => import('./operationCodeQuery/operationCodeQuery.component').then(m => m.OperationCodeQueryComponent),
        data: { 
          title: 'Operation Code Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        loadComponent: () => import('./operationCodeList/operationCodeList.component').then(m => m.OperationCodeListComponent),
        data: { 
          title: 'Operation Code List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'details',
        loadComponent: () => import('./operationCodeDetails/operationCodeDetails.component').then(m => m.OperationCodeDetailsComponent),
        data: { 
          title: 'Operation Code Details',
          breadcrumb: 'Details'
        }
      },
      {
        path: 'custom-data-capture',
        loadComponent: () => import('./operationCustomDataCapture/operationCustomDataCapture.component').then(m => m.OperationCustomDataCaptureComponent),
        data: { 
          title: 'Operation Code Custom Data Capture',
          breadcrumb: 'Custom Data Capture'
        }
      },
      {
        path: 'skill-level-relation',
        loadComponent: () => import('./operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component').then(m => m.OperationCodeSkillLevelRelationComponent),
        data: { 
          title: 'Operation Code Skill Level Relation',
          breadcrumb: 'Skill Level Relation'
        }
      },
      {
        path: 'defect-relation',
        loadComponent: () => import('./operationCodeDefectRelation/operationCodeDefectRelation.component').then(m => m.OperationCodeDefectRelationComponent),
        data: { 
          title: 'Operation Code Defect Relation',
          breadcrumb: 'Defect Relation'
        }
      },
      {
        path: 'approvals',
        loadComponent: () => import('./operationCodeApprovals/operationCodeApprovals.component').then(m => m.OperationCodeApprovalsComponent),
        data: { 
          title: 'Operation Code Approvals',
          breadcrumb: 'Approvals'
        }
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OperationCodeRoutingModule {
  
  constructor() {
    // console.log('OperationCode Angular Router configured - 8 routes migrated from UI-Router');
  }
}

export { routes };