import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caType.component').then(m => m.CaType),
    children: [
      {
        path: '',
        redirectTo: 'catypelist',
        pathMatch: 'full'
      },
      {
        path: 'activation',
        loadComponent: () => import('./activation/activation.component').then(m => m.CaTypeActivation)
      },
      {
        path: 'canotifications',
        loadComponent: () => import('./caNotifications/caNotifications.component').then(m => m.CaTypeNotifications),
        children: [
          {
            path: '',
            redirectTo: 'notification',
            pathMatch: 'full'
          },
          {
            path: 'escalation',
            loadComponent: () => import('./caNotifications/escalation/escalation.component').then(m => m.CaEscalation)
          },
          {
            path: 'notification',
            loadComponent: () => import('./caNotifications/notification/notification.component').then(m => m.CaNotification)
          }
        ]
      },
      {
        path: 'capopup',
        loadComponent: () => import('./caPopUp/caPopUp.component').then(m => m.CaTypeCaPopUp)
      },
      {
        path: 'catypecomments',
        loadComponent: () => import('./caTypeComments/caTypeComments.component').then(m => m.CaTypeComments)
      },
      {
        path: 'catypelist',
        loadComponent: () => import('./caTypeList/caTypeList.component').then(m => m.CaTypeList)
      },
      {
        path: 'catyperelations',
        loadComponent: () => import('./caTypeRelations/caTypeRelations.component').then(m => m.CaTypeRelations),
        children: [
          {
            path: '',
            redirectTo: 'catyperelapprovalgroup',
            pathMatch: 'full'
          },
          {
            path: 'catyperelapprovalgroup',
            loadComponent: () => import('./caTypeRelations/caTypeRelApprovalGroup/caTypeRelApprovalGroup.component').then(m => m.CaTypeRelApprovalGroup)
          },
          {
            path: 'catyperelcategorycode',
            loadComponent: () => import('./caTypeRelations/caTypeRelCategoryCode/caTypeRelCategoryCode.component').then(m => m.CaTypeRelCategoryCode)
          },
          {
            path: 'catyperelcausecode',
            loadComponent: () => import('./caTypeRelations/caTypeRelCauseCode/caTypeRelCauseCode.component').then(m => m.CaTypeRelCauseCode)
          },
          {
            path: 'catyperelcorrectiveaction',
            loadComponent: () => import('./caTypeRelations/caTypeRelCorrectiveAction/caTypeRelCorrectiveAction.component').then(m => m.CaTypeRelCorrectiveAction)
          },
          {
            path: 'catypereldefectlocation',
            loadComponent: () => import('./caTypeRelations/caTypeRelDefectLocation/caTypeRelDefectLocation.component').then(m => m.CaTypeRelDefectLocation)
          },
          {
            path: 'catyperelfactorycode',
            loadComponent: () => import('./caTypeRelations/caTypeRelFactoryCode/caTypeRelFactoryCode.component').then(m => m.CaTypeRelFactoryCode)
          },
          {
            path: 'catyperelprocesscode',
            loadComponent: () => import('./caTypeRelations/caTypeRelProcessCode/caTypeRelProcessCode.component').then(m => m.CaTypeRelProcessCode)
          },
          {
            path: 'catyperelreporttype',
            loadComponent: () => import('./caTypeRelations/caTypeRelReportType/caTypeRelReportType.component').then(m => m.CaTypeRelReportType)
          },
          {
            path: 'catyperelstandardtext',
            loadComponent: () => import('./caTypeRelations/caTypeRelStandardText/caTypeRelStandardText.component').then(m => m.CaTypeRelStandardText)
          },
          {
            path: 'catypereltaskplantemplate',
            loadComponent: () => import('./caTypeRelations/caTypeRelTaskPlanTemplate/caTypeRelTaskPlanTemplate.component').then(m => m.CaTypeRelTaskPlanTemplate)
          }
        ]
      },
      {
        path: 'catypeuiconfig',
        loadComponent: () => import('./caTypeUiConfig/caTypeUiConfig.component').then(m => m.CaTypeUiConfig),
        children: [
          {
            path: '',
            redirectTo: 'cacausecorrectiveaction',
            pathMatch: 'full'
          },
          {
            path: 'cacausecorrectiveaction',
            loadComponent: () => import('../../../caCauseCorrectiveAction/caCauseCorrectiveAction.component').then(m => m.CaCauseCorrectiveActionComponent)
          },
          {
            path: 'caclosure',
            loadComponent: () => import('../../../caClosure/caClosure.component').then(m => m.CaClosureComponent)
          },
          {
            path: 'cadiscrepancy',
            loadComponent: () => import('../../../caDiscrepancy/caDiscrepancy.component').then(m => m.CaDiscrepancyComponent)
          },
          {
            path: 'cafollowup',
            loadComponent: () => import('../../../caFollowUp/caFollowUp.component').then(m => m.CaFollowUpComponent)
          },
          {
            path: 'caidentification',
            loadComponent: () => import('../../../caIdentification/caIdentification.component').then(m => m.CaIdentificationComponent)
          }
        ]
      },
      {
        path: 'codeusage',
        loadComponent: () => import('./codeUsage/codeUsage.component').then(m => m.CaTypeCodeUsage)
      },
      {
        path: 'integration',
        loadComponent: () => import('./integration/integration.component').then(m => m.CaTypeIntegration)
      },
      {
        path: 'validation',
        loadComponent: () => import('./validation/validation.component').then(m => m.CaTypeValidation)
      },
      {
        path: 'voidrevisionreassignment',
        loadComponent: () => import('./voidRevisionReassignment/voidRevisionReassignment.component').then(m => m.CaTypeVoidRevisionReassignment)
      }
    ]
  }
];

export const CaTypeRoute = applyUnsavedChangesGuard(routes);
