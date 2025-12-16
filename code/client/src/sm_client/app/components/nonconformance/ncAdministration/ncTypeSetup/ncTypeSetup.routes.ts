import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncTypeSetup.component').then(m => m.NcTypeSetup),
    children: [
      {
        path: '',
        redirectTo: 'nctypelist',
        pathMatch: 'full'
      },
      {
        path: 'nctypelist',
        loadComponent: () => import('./ncTypeSetupNcTypeList/ncTypeSetupNcTypeList.component').then(m => m.NcTypeSetupNcTypeList)
      },
      {
        path: 'nctypesetupactivation',
        loadComponent: () => import('./ncTypeSetupActivation/ncTypeSetupActivation.component').then(m => m.NcTypeSetupActivation),
        children: [
          {
            path: '',
            redirectTo: 'general',
            pathMatch: 'full'
          },
          {
            path: 'general',
            loadComponent: () => import('./ncTypeSetupActivation/ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral.component').then(m => m.NcTypeSetupActivationGeneral)
          },
          {
            path: 'autoassign',
            loadComponent: () => import('./ncTypeSetupActivation/ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign.component').then(m => m.NcTypeSetupActivationAutoAssign)
          }
        ]
      },
      {
        path: 'nctypesetupcodeusage',
        loadComponent: () => import('./ncTypeSetupCodeUsage/ncTypeSetupCodeUsage.component').then(m => m.NcTypeSetupCodeUsage),
        children: [
          {
            path: '',
            redirectTo: 'force',
            pathMatch: 'full'
          },
          {
            path: 'general',
            loadComponent: () => import('./ncTypeSetupCodeUsage/ncTypeSetupCodeUsageGeneral/ncTypeSetupCodeUsageGeneral.component').then(m => m.NcTypeSetupCodeUsageGeneral)
          },
          {
            path: 'force',
            loadComponent: () => import('./ncTypeSetupCodeUsage/ncTypeSetupCodeUsageForce/ncTypeSetupCodeUsageForce.component').then(m => m.NcTypeSetupCodeUsageForce)
          }
        ]
      },
      {
        path: 'comments',
        loadComponent: () => import('./ncTypeSetupComments/ncTypeSetupComments.component').then(m => m.NcTypeSetupComments)
      },
      {
        path: 'nctypesetupdefectcoderelation',
        loadComponent: () => import('./ncTypeSetupDefectCodeRelation/ncTypeSetupDefectCodeRelation.component').then(m => m.NcTypeSetupDefectCodeRelation)
      },
      {
        path: 'nctypesetupdispcoderelation',
        loadComponent: () => import('./ncTypeSetupDispCodeRelation/ncTypeSetupDispCodeRelation.component').then(m => m.NcTypeSetupDispCodeRelation)
      },
      {
        path: 'nctypesetupcausecoderelation',
        loadComponent: () => import('./ncTypeSetupCauseCodeRelation/ncTypeSetupCauseCodeRelation.component').then(m => m.NcTypeSetupCauseCodeRelation)
      },
      {
        path: 'catyperelation',
        loadComponent: () => import('./ncTypeSetupCaTypeRelation/ncTypeSetupCaTypeRelation.component').then(m => m.NcTypeSetupCaTypeRelation)
      },
      {
        path: 'history',
        loadComponent: () => import('./ncTypeSetupHistory/ncTypeSetupHistory.component').then(m => m.NcTypeSetupHistory)
      },
      {
        path: 'approvalgroup',
        loadComponent: () => import('./ncTypeSetupApprovalGroup/ncTypeSetupApprovalGroup.component').then(m => m.NcTypeSetupApprovalGroup)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./ncTypeSetupNotifications/ncTypeSetupNotifications.component').then(m => m.NcTypeSetupNotifications),
        children: [
          {
            path: '',
            redirectTo: 'notification',
            pathMatch: 'full'
          },
          {
            path: 'notification',
            loadComponent: () => import('./ncTypeSetupNotifications/ncTypeSetupNotification/ncTypeSetupNotification.component').then(m => m.NcTypeSetupNotification)
          },
          {
            path: 'escalation',
            loadComponent: () => import('./ncTypeSetupNotifications/ncTypeSetupEscalation/ncTypeSetupEscalation.component').then(m => m.NcTypeSetupEscalation)
          }
        ]
      },
      {
        path: 'nctypesetupintegration',
        loadComponent: () => import('./ncTypeSetupIntegration/ncTypeSetupIntegration.component').then(m => m.NcTypeSetupIntegration),
        children: [
          {
            path: '',
            redirectTo: 'module',
            pathMatch: 'full'
          },
          {
            path: 'module',
            loadComponent: () => import('./ncTypeSetupIntegration/ncTypeSetupIntegrationModule/ncTypeSetupIntegrationModule.component').then(m => m.NcTypeSetupIntegrationModule)
          },
          {
            path: 'type',
            loadComponent: () => import('./ncTypeSetupIntegration/ncTypeSetupIntegrationType/ncTypeSetupIntegrationType.component').then(m => m.NcTypeSetupIntegrationType)
          }
        ]
      },
      {
        path: 'popup',
        loadComponent: () => import('./ncTypeSetupPopup/ncTypeSetupPopup.component').then(m => m.NcTypeSetupPopup)
      },
      {
        path: 'processreporttyperelation',
        loadComponent: () => import('./ncTypeSetupProcessReportTypeRelation/ncTypeSetupProcessReportTypeRelation.component').then(m => m.NcTypeSetupProcessReportTypeRelation)
      },
      {
        path: 'taskplantemplate',
        loadComponent: () => import('./ncTypeSetupTaskPlanTemplate/ncTypeSetupTaskPlanTemplate.component').then(m => m.NcTypeSetupTaskPlanTemplate)
      },
      {
        path: 'validation',
        loadComponent: () => import('./ncTypeSetupValidation/ncTypeSetupValidation.component').then(m => m.NcTypeSetupValidation)
      },
      {
        path: 'voidrevreassign',
        loadComponent: () => import('./ncTypeSetupVoidRevReassign/ncTypeSetupVoidRevReassign.component').then(m => m.NcTypeSetupVoidRevReassign)
      },
      {
        path: 'nctypesetupuiconfig',
        loadComponent: () => import('./ncTypeSetupUiConfig/ncTypeSetupUiConfig.component').then(m => m.NcTypeSetupUiConfig),
        children: [
          {
            path: '',
            redirectTo: 'identification',
            pathMatch: 'full'
          },
          {
            path: 'identification',
            loadComponent: () => import('../../ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
          },
          {
            path: 'discrepancy',
            loadComponent: () => import('../../ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
          },
          {
            path: 'causecorrectiveaction',
            loadComponent: () => import('../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
          },
          {
            path: 'disposition',
            loadComponent: () => import('../../ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
          },
          {
            path: 'closure',
            loadComponent: () => import('../../ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
          }
        ]
      }
    ]
  }
];

export const ncTypeSetupRoute = applyUnsavedChangesGuard(routes);
