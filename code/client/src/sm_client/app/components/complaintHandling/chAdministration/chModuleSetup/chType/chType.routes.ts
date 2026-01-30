import { Routes } from '@angular/router';

export const ChTypeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./chType.component').then(m => m.ChType),
    children: [
      {
        path: '',
        redirectTo: 'chtypelist',
        pathMatch: 'full'
      },
      {
        path: 'chtypelist',
        loadComponent: () => import('./chTypeList/chTypeList.component').then(m => m.ChTypeListComponent)
      },
      {
        path: 'chactivation',
        loadComponent: () => import('./chActivation/chActivation.component').then(m => m.ChActivationComponent)
      },
      {
        path: 'chcodeusage',
        loadComponent: () => import('./chCodeUsage/chCodeUsage.component').then(m => m.ChCodeUsageComponent),
        children: [
          {
            path: '',
            redirectTo: 'chgeneralcodeusage',
            pathMatch: 'full'
          },
          {
            path: 'chgeneralcodeusage',
            loadComponent: () => import('./chCodeUsage/chGeneralCodeUsage/chGeneralCodeUsage.component').then(m => m.ChGeneralCodeUsageComponent)
          },
          {
            path: 'chforcecodeusage',
            loadComponent: () => import('./chCodeUsage/chForceCodeUsage/chForceCodeUsage.component').then(m => m.ChForceCodeUsageComponent)
          }
        ]
      },
      {
        path: 'chdefaults',
        loadComponent: () => import('./chDefaults/chDefaults.component').then(m => m.ChDefaultsComponent)
      },
      {
        path: 'chvalidation',
        loadComponent: () => import('./chValidation/chValidation.component').then(m => m.ChValidation)
      },
      {
        path: 'chescalation',
        loadComponent: () => import('./chEscalation/chEscalation.component').then(m => m.ChEscalationComponent)
      },
      {
        path: 'chintegration',
        loadComponent: () => import('./chIntegration/chIntegration.component').then(m => m.ChIntegrationComponent)
      },
      {
        path: 'chtypecomments',
        loadComponent: () => import('./chTypeComments/chTypeComments.component').then(m => m.ChTypeCommentsComponent)
      },
      {
        path: 'chtypepopup',
        loadComponent: () => import('./chTypePopup/chTypePopup.component').then(m => m.ChTypePopup)
      },
      {
        path: 'chtyperelations',
        loadComponent: () => import('./chTypeRelations/chTypeRelations.component').then(m => m.ChTypeRelationsComponent),
        children: [
          {
            path: '',
            redirectTo: 'chtyperelapprovalgroup',
            pathMatch: 'full'
          },
          {
            path: 'chtyperelapprovalgroup',
            loadComponent: () => import('./chTypeRelations/chTypeRelApprovalGroup/ChTypeRelApprovalGroup.component').then(m => m.ChTypeRelApprovalGroupComponent)
          },
          {
            path: 'chtyperelcatype',
            loadComponent: () => import('./chTypeRelations/chTypeRelCaType/ChTypeRelCaType.component').then(m => m.ChTypeRelCaTypeComponent)
          },
          {
            path: 'chtyperelcausecode',
            loadComponent: () => import('./chTypeRelations/chTypeRelCauseCode/ChTypeRelCauseCode.component').then(m => m.ChTypeRelCauseCodeComponent)
          },
          {
            path: 'chtyperelcomplaintcode',
            loadComponent: () => import('./chTypeRelations/chTypeRelComplaintCode/ChTypeRelComplaintCode.component').then(m => m.ChTypeRelComplaintCodeComponent)
          },
          {
            path: 'chtyperelprocessreporttype',
            loadComponent: () => import('./chTypeRelations/chTypeRelProcessReportType/ChTypeRelProcessReportType.component').then(m => m.ChTypeRelProcessReportTypeComponent)
          },
          {
            path: 'chtyperelproductgroup',
            loadComponent: () => import('./chTypeRelations/chTypeRelProductGroup/ChTypeRelProductGroup.component').then(m => m.ChTypeRelProductGroupComponent)
          },
          {
            path: 'chtyperelproductsubgroup',
            loadComponent: () => import('./chTypeRelations/chTypeRelProductSubGroup/ChTypeRelProductSubGroup.component').then(m => m.ChTypeRelProductSubgroupComponent)
          },
          {
            path: 'chtyperelprogramcode',
            loadComponent: () => import('./chTypeRelations/chTypeRelProgramCode/ChTypeRelProgramCode.component').then(m => m.ChTypeRelProgramCodeComponent)
          },
          {
            path: 'chtyperelsourcecode',
            loadComponent: () => import('./chTypeRelations/chTypeRelSourceCode/ChTypeRelSourceCode.component').then(m => m.ChTypeRelSourceCodeComponent)
          }
        ]
      },
      {
        path: 'chtypeuiconfig',
        loadComponent: () => import('./chTypeUiConfig/chTypeUiConfig.component').then(m => m.ChTypeUiConfigComponent),
        children: [
          {
            path: '',
            redirectTo: 'identification',
            pathMatch: 'full'
          },
          {
            path: 'identification',
            loadComponent: () => import('../../../chIdentification/chIdentification.component').then(m => m.ChIdentificationComponent)
          },
          {
            path: 'productcomplaint',
            loadComponent: () => import('../../../chProductComplaint/chProductComplaint.component').then(m => m.ChProductComplaintComponent)
          },
          {
            path: 'evaluation',
            loadComponent: () => import('../../../chEvaluation/chEvaluation.component').then(m => m.ChEvaluationComponent)
          },
          {
            path: 'causecorrectiveaction',
            loadComponent: () => import('../../../chCauseCorrectiveAction/chCauseCorrectiveAction.component').then(m => m.ChCauseCorrectiveActionComponent)
          },
          {
            path: 'closure',
            loadComponent: () => import('../../../chClosure/chClosure.component').then(m => m.ChClosureComponent)
          }
        ]
      },
      {
        path: 'chvoidrevisionreassignment',
        loadComponent: () => import('./chVoidRevisionReassignment/chVoidRevisionReassignment.component').then(m => m.ChVoidRevisionReassignmentComponent)
      }
    ]
  }
];
