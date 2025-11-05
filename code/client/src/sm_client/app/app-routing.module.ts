import { Routes } from '@angular/router';
import { AuthGuard, AuthChildGuard } from './services/auth.guard';
import { ModuleAccessGuard } from './services/module-access.guard';

/**
 * Main Angular Router configuration - Angular 20 Optimized
 * Migrated from NgModule to standalone configuration with Component Input Binding
 * 
 * Migration Status: Phase 2 - Angular 20 Optimization
 * Features: withComponentInputBinding(), functional guards, loadComponent for standalone components
 */
export const routes: Routes = [
  // Start with basic route structure
  { 
    path: '', 
    redirectTo: '/app', 
    pathMatch: 'full'
  },
  
  // Error route at root level (optimized for standalone component)
  {
    path: 'error',
    loadComponent: () => import('./components/error/error.component').then(m => m.ErrorComponent)
  },
  
  // Main app route will be the container for all feature routes (optimized for standalone component)
  {
    path: 'app',
    loadComponent: () => import('./app-shell/app-shell.component').then(m => m.AppShellComponent),
    canActivate: [AuthGuard],
    canActivateChild: [AuthChildGuard, ModuleAccessGuard],
    children: [
      // Feature routes will be added here as modules are migrated
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'dayofweek',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/dayOfWeek/dayOfWeek.component').then(m => m.DayOfWeek)
      },
      {
        path: 'nonconformance',
        loadComponent: () => import('./components/nonconformance/nonconformance.component').then(m => m.NonconformanceComponent),
        children: [
          {
            path: 'nclist',
            loadComponent: () => import('./components/nonconformance/ncList/ncList.component').then(m => m.NcListComponent)
          },
          {
            path: 'ncidentification',
            loadComponent: () => import('./components/nonconformance/ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
          },
          {
            path: 'ncdiscrepancy',
            loadComponent: () => import('./components/nonconformance/ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
          },
          {
            path: 'ncdisposition',
            loadComponent: () => import('./components/nonconformance/ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
          },
          {
            path: 'nccausecorrectiveaction',
            loadComponent: () => import('./components/nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
          },
          {
            path: 'ncapprovals',
            loadComponent: () => import('./components/nonconformance/ncApprovals/ncApprovals.component').then(m => m.NcApprovalsComponent)
          },
          {
            path: 'ncclosure',
            loadComponent: () => import('./components/nonconformance/ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
          },
          {
            path: 'nctaskplan',
            loadComponent: () => import('./components/nonconformance/ncTaskPlan/ncTaskPlan.component').then(m => m.NcTaskPlanComponent)
          },
          {
            path: 'ncactionhistory',
            loadComponent: () => import('./components/nonconformance/ncActionHistory/ncActionHistory.component').then(m => m.NcActionHistoryComponent)
          }
        ]
      },
      {
        path: 'nctypesetup',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetup.component').then(m => m.NcTypeSetup),
        children: [
          {
            path: '',
            redirectTo: 'nctypelist',
            pathMatch: 'full'
          },
          {
            path: 'nctypelist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupNcTypeList/ncTypeSetupNcTypeList.component').then(m => m.NcTypeSetupNcTypeList)
          },
          {
            path: 'nctypesetupactivation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupActivation/ncTypeSetupActivation.component').then(m => m.NcTypeSetupActivation),
            children: [
              {
                path: '',
                redirectTo: 'general',
                pathMatch: 'full'
              },
              {
                path: 'general',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupActivation/ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral.component').then(m => m.NcTypeSetupActivationGeneral)
              },
              {
                path: 'autoassign',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupActivation/ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign.component').then(m => m.NcTypeSetupActivationAutoAssign)
              }
            ]
          },
          {
            path: 'nctypesetupcodeusage',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCodeUsage/ncTypeSetupCodeUsage.component').then(m => m.NcTypeSetupCodeUsage),
            children: [
              {
                path: '',
                redirectTo: 'force',
                pathMatch: 'full'
              },
              {
                path: 'general',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCodeUsage/ncTypeSetupCodeUsageGeneral/ncTypeSetupCodeUsageGeneral.component').then(m => m.NcTypeSetupCodeUsageGeneral)
              },
              {
                path: 'force',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCodeUsage/ncTypeSetupCodeUsageForce/ncTypeSetupCodeUsageForce.component').then(m => m.NcTypeSetupCodeUsageForce)
              }
            ]
          },
          {
            path: 'comments',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupComments/ncTypeSetupComments.component').then(m => m.NcTypeSetupComments)
          },
          {
            path: 'nctypesetupdefectcoderelation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupDefectCodeRelation/ncTypeSetupDefectCodeRelation.component').then(m => m.NcTypeSetupDefectCodeRelation)
          },
          {
            path: 'nctypesetupdispcoderelation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupDispCodeRelation/ncTypeSetupDispCodeRelation.component').then(m => m.NcTypeSetupDispCodeRelation)
          },
          {
            path: 'nctypesetupcausecoderelation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCauseCodeRelation/ncTypeSetupCauseCodeRelation.component').then(m => m.NcTypeSetupCauseCodeRelation)
          },
          {
            path: 'catyperelation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCATypeRelation/ncTypeSetupCaTypeRelation.component').then(m => m.NcTypeSetupCaTypeRelation)
          },
          {
            path: 'history',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupHistory/ncTypeSetupHistory.component').then(m => m.NcTypeSetupHistory)
          },
          {
            path: 'approvalgroup',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupApprovalGroup/ncTypeSetupApprovalGroup.component').then(m => m.NcTypeSetupApprovalGroup)
          },
          {
            path: 'notifications',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupNotifications/ncTypeSetupNotifications.component').then(m => m.NcTypeSetupNotifications),
            children: [
              {
                path: '',
                redirectTo: 'notification',
                pathMatch: 'full'
              },
              {
                path: 'notification',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupNotifications/ncTypeSetupNotification/ncTypeSetupNotification.component').then(m => m.NcTypeSetupNotification)
              },
              {
                path: 'escalation',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupNotifications/ncTypeSetupEscalation/ncTypeSetupEscalation.component').then(m => m.NcTypeSetupEscalation)
              }
            ]
          },
          {
            path: 'nctypesetupintegration',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupIntegration/ncTypeSetupIntegration.component').then(m => m.NcTypeSetupIntegration),
            children: [
              {
                path: '',
                redirectTo: 'module',
                pathMatch: 'full'
              },
              {
                path: 'module',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupIntegration/ncTypeSetupIntegrationModule/ncTypeSetupIntegrationModule.component').then(m => m.NcTypeSetupIntegrationModule)
              },
              {
                path: 'type',
                loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupIntegration/ncTypeSetupIntegrationType/ncTypeSetupIntegrationType.component').then(m => m.NcTypeSetupIntegrationType)
              }
            ]
          },
          {
            path: 'popup',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupPopup/ncTypeSetupPopup.component').then(m => m.NcTypeSetupPopup)
          },
          {
            path: 'processreporttyperelation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupProcessReportTypeRelation/ncTypeSetupProcessReportTypeRelation.component').then(m => m.NcTypeSetupProcessReportTypeRelation)
          },
          {
            path: 'taskplantemplate',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupTaskPlanTemplate/ncTypeSetupTaskPlanTemplate.component').then(m => m.NcTypeSetupTaskPlanTemplate)
          },
          {
            path: 'validation',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupValidation/ncTypeSetupValidation.component').then(m => m.NcTypeSetupValidation)
          },
          {
            path: 'voidrevreassign',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupVoidRevReassign/ncTypeSetupVoidRevReassign.component').then(m => m.NcTypeSetupVoidRevReassign)
          },
          {
            path: 'nctypesetupuiconfig',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupUiConfig/ncTypeSetupUiConfig.component').then(m => m.NcTypeSetupUiConfig),
            children: [
              {
                path: '',
                redirectTo: 'identification',
                pathMatch: 'full'
              },
              {
                path: 'identification',
                loadComponent: () => import('./components/nonconformance/ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
              },
              {
                path: 'discrepancy',
                loadComponent: () => import('./components/nonconformance/ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
              },
              {
                path: 'causecorrectiveaction',
                loadComponent: () => import('./components/nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
              },
              {
                path: 'disposition',
                loadComponent: () => import('./components/nonconformance/ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
              },
              {
                path: 'closure',
                loadComponent: () => import('./components/nonconformance/ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
              }
            ]
          }
        ]
      },
      {
        path: 'correctiveaction',
        loadComponent: () => import('./components/correctiveAction/correctiveAction.component').then(m => m.CorrectiveActionComponent),
        children: [
          {
            path: 'caactionhistory',
            loadComponent: () => import('./components/correctiveAction/caActionHistory/caActionHistory.component').then(m => m.CaActionHistoryComponent)
          },
          {
            path: 'administration',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReports.component').then(m => m.CaReports)
          },
          {
            path: 'caapprovals',
            loadComponent: () => import('./components/correctiveAction/caApprovals/caApprovals.component').then(m => m.CaApprovalsComponent)
          },
          {
            path: 'cacausecorrectiveaction',
            loadComponent: () => import('./components/correctiveAction/caCauseCorrectiveAction/caCauseCorrectiveAction.component').then(m => m.CaCauseCorrectiveActionComponent)
          },
          {
            path: 'caclosure',
            loadComponent: () => import('./components/correctiveAction/caClosure/caClosure.component').then(m => m.CaClosureComponent)
          },
          {
            path: 'cadiscrepancy',
            loadComponent: () => import('./components/correctiveAction/caDiscrepancy/caDiscrepancy.component').then(m => m.CaDiscrepancyComponent)
          },
          {
            path: 'cafollowup',
            loadComponent: () => import('./components/correctiveAction/caFollowUp/caFollowUp.component').then(m => m.CaFollowUpComponent)
          },
          {
            path: 'caidentification',
            loadComponent: () => import('./components/correctiveAction/caIdentification/caIdentification.component').then(m => m.CaIdentificationComponent)
          },
          {
            path: 'calist',
            loadComponent: () => import('./components/correctiveAction/caList/caList.component').then(m => m.CaListComponent)
          },
          {
            path: 'cataskplan',
            loadComponent: () => import('./components/correctiveAction/caTaskPlan/caTaskPlan.component').then(m => m.CaTaskPlanComponent)
          }
        ]
      },
      {
        path: 'careports',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReports.component').then(m => m.CaReports),
        children: [
          {
            path: 'careportsactionpending',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsActionPending/caReportsActionPending.component').then(m => m.CaReportsActionPending)
          },
          {
            path: 'careportsaging',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsAging/caReportsAging.component').then(m => m.CaReportsAging)
          },
          {
            path: 'careportshistory',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsHistory/caReportsHistory.component').then(m => m.CaReportsHistory)
          },
          {
            path: 'careportslateletter',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsLateLetter/caReportsLateLetter.component').then(m => m.CaReportsLateLetter)
          },
          {
            path: 'careportslisting',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsListing/caReportsListing.component').then(m => m.CaReportsListing)
          },
          {
            path: 'careportspareto',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsPareto/caReportsPareto.component').then(m => m.CaReportsPareto)
          },
          {
            path: 'careportstoamrelation',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsToAmRelation/caReportsToAmRelation.component').then(m => m.CaReportsToAmRelation)
          },
          {
            path: 'careportstochrelation',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsToChRelation/caReportsToChRelation.component').then(m => m.CaReportsToChRelation)
          },
          {
            path: 'careportstoncrelation',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsToNcRelation/caReportsToNcRelation.component').then(m => m.CaReportsToNcRelation)
          },
          {
            path: 'caresponsepending',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caReports/caReportsCaResponsePending/caResponsePending.component').then(m => m.CaResponsePending)
          }
        ]
      },
      {
        path: 'caescalation',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalation.component').then(m => m.CaEscalation),
        children: [
          {
            path: 'caescalationformview',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationFormView/caEscalationFormView.component').then(m => m.CaEscalationFormView)
          },
          {
            path: 'caescalationlist',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationList/caEscalationList.component').then(m => m.CaEscalationList)
          },
          {
            path: 'caescalationquery',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationQuery/caEscalationQuery.component').then(m => m.CaEscalationQuery)
          }
        ]
      },
      {
        path: 'cataskplantemplate',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate),
        children: [
          {
            path: 'cataskplantemplateformview',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.component').then(m => m.CaTaskPlanTemplateFormView)
          },
          {
            path: 'cataskplantemplatelist',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateList/caTaskPlanTemplateList.component').then(m => m.CaTaskPlanTemplateList)
          },
          {
            path: 'cataskplantemplatequery',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.component').then(m => m.CaTaskPlanTemplateQuery)
          }
        ]
      },
      {
        path: 'caletter',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caLetter/caLetter.component').then(m => m.CaLetter)
      },
      {
        path: 'caprocessreporttype',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caProcessReportType/caProcessReportType.component').then(m => m.CaProcessReportType),
        children: [
          {
            path: 'caprocessreporttypebodyandclosing',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caProcessReportType/caProcessReportTypeBodyAndClosing/caProcessReportTypeBodyAndClosing.component').then(m => m.CaProcessReportTypeBodyAndClosing)
          },
          {
            path: 'caprocessreporttypegeneral',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caProcessReportType/caProcessReportTypeGeneral/caProcessReportTypeGeneral.component').then(m => m.CaProcessReportTypeGeneral)
          },
          {
            path: 'caprocessreporttypeintroduction',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caProcessReportType/caProcessReportTypeIntroduction/caProcessReportTypeIntroduction.component').then(m => m.CaProcessReportTypeIntroduction)
          },
          {
            path: 'caprocessreporttypelist',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caProcessReportType/caProcessReportTypeList/caProcessReportTypeList.component').then(m => m.CaProcessReportTypeList)
          }
        ]
      },
      {
        path: 'canotificationtemplate',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caNotificationTemplate/caNotificationTemplate.component').then(m => m.CaNotificationTemplate)
      },
      {
        path: 'catype',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caType.component').then(m => m.CaType),
        children: [
          {
            path: 'activation',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/activation/activation.component').then(m => m.CaTypeActivation)
          },
          {
            path: 'canotifications',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caNotifications/caNotifications.component').then(m => m.CaTypeNotifications),
            children: [
              {
                path: 'escalation',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caNotifications/escalation/escalation.component').then(m => m.CaEscalation)
              },
              {
                path: 'notification',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caNotifications/notification/notification.component').then(m => m.CaNotification)
              }
            ]
          },
          {
            path: 'capopup',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caPopUp/caPopUp.component').then(m => m.CaTypeCaPopUp)
          },
          {
            path: 'catypecomments',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeComments/caTypeComments.component').then(m => m.CaTypeComments)
          },
          {
            path: 'catypelist',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeList/caTypeList.component').then(m => m.CaTypeList)
          },
          {
            path: 'catyperelations',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelations.component').then(m => m.CaTypeRelations),
            children: [
              {
                path: 'catyperelapprovalgroup',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelApprovalGroup/caTypeRelApprovalGroup.component').then(m => m.CaTypeRelApprovalGroup)
              },
              {
                path: 'catyperelcategorycode',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelCategoryCode/caTypeRelCategoryCode.component').then(m => m.CaTypeRelCategoryCode)
              },
              {
                path: 'catyperelcausecode',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelCauseCode/caTypeRelCauseCode.component').then(m => m.CaTypeRelCauseCode)
              },
              {
                path: 'catyperelcorrectiveaction',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelCorrectiveAction/caTypeRelCorrectiveAction.component').then(m => m.CaTypeRelCorrectiveAction)
              },
              {
                path: 'catypereldefectlocation',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelDefectLocation/caTypeRelDefectLocation.component').then(m => m.CaTypeRelDefectLocation)
              },
              {
                path: 'catyperelfactorycode',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelFactoryCode/caTypeRelFactoryCode.component').then(m => m.CaTypeRelFactoryCode)
              },
              {
                path: 'catyperelprocesscode',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelProcessCode/caTypeRelProcessCode.component').then(m => m.CaTypeRelProcessCode)
              },
              {
                path: 'catyperelreporttype',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelReportType/caTypeRelReportType.component').then(m => m.CaTypeRelReportType)
              },
              {
                path: 'catyperelstandardtext',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelStandardText/caTypeRelStandardText.component').then(m => m.CaTypeRelStandardText)
              },
              {
                path: 'catypereltaskplantemplate',
                loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeRelations/caTypeRelTaskPlanTemplate/caTypeRelTaskPlanTemplate.component').then(m => m.CaTypeRelTaskPlanTemplate)
              }
            ]
          },
          {
            path: 'catypeuiconfig',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caTypeUiConfig/caTypeUiConfig.component').then(m => m.CaTypeUiConfig),
            children: [
              {
                path: 'cacausecorrectiveaction',
                loadComponent: () => import('./components/correctiveAction/caCauseCorrectiveAction/caCauseCorrectiveAction.component').then(m => m.CaCauseCorrectiveActionComponent)
              },
              {
                path: 'caclosure',
                loadComponent: () => import('./components/correctiveAction/caClosure/caClosure.component').then(m => m.CaClosureComponent)
              },
              {
                path: 'cadiscrepancy',
                loadComponent: () => import('./components/correctiveAction/caDiscrepancy/caDiscrepancy.component').then(m => m.CaDiscrepancyComponent)
              },
              {
                path: 'cafollowup',
                loadComponent: () => import('./components/correctiveAction/caFollowUp/caFollowUp.component').then(m => m.CaFollowUpComponent)
              },
              {
                path: 'caidentification',
                loadComponent: () => import('./components/correctiveAction/caIdentification/caIdentification.component').then(m => m.CaIdentificationComponent)
              }
            ]
          },
          {
            path: 'codeusage',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/codeUsage/codeUsage.component').then(m => m.CaTypeCodeUsage)
          },
          {
            path: 'integration',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/integration/integration.component').then(m => m.CaTypeIntegration)
          },
          {
            path: 'validation',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/validation/validation.component').then(m => m.CaTypeValidation)
          },
          {
            path: 'voidrevisionreassignment',
            loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/voidRevisionReassignment/voidRevisionReassignment.component').then(m => m.CaTypeVoidRevisionReassignment)
          }
        ]
      },
      {
        path: 'cahumanfactorycategory',
        loadComponent: () => import('./components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategory.component').then(m => m.CaHumanFactoryCategory),
        children: [
          {
            path: 'cahumanfactorycategoryformview',
            loadComponent: () => import('./components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.component').then(m => m.CaHumanFactoryCategoryFormView)
          },
          {
            path: 'cahumanfactorycategorylist',
            loadComponent: () => import('./components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategoryList/caHumanFactoryCategoryList.component').then(m => m.CaHumanFactoryCategoryList)
          },
          {
            path: 'cahumanfactorycategoryquery',
            loadComponent: () => import('./components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.component').then(m => m.CaHumanFactoryCategoryQuery)
          }
        ]
      },
      // ===== CH REPORTS MODULE =====
      {
        path: 'chreports',
        loadComponent: () => import('./components/complaintHandling/chAdministration/chReports/chReports.component').then(m => m.ChReports),
        children: [
          {
            path: '',
            redirectTo: 'chletter',
            pathMatch: 'full'
          },
          {
            path: 'chletter',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chReports/chLetter/chLetter.component').then(m => m.ChLetter)
          },
          {
            path: 'chlisting',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chReports/chListing/chListing.component').then(m => m.ChListing)
          },
          {
            path: 'chpareto',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chReports/chPareto/chPareto.component').then(m => m.ChPareto)
          },
          {
            path: 'chtocarelation',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chReports/chToCaRelation/chToCaRelation.component').then(m => m.ChToCaRelation)
          },
          {
            path: 'chtoncrelation',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chReports/chToNcRelation/chToNcRelation.component').then(m => m.ChToNcRelation)
          }
        ]
      },
      // ===== COMPLAINT HANDLING MODULE =====
      {
        path: 'complainthandling',
        loadComponent: () => import('./components/complaintHandling/complaintHandling.component').then(m => m.ComplaintHandlingComponent),
        children: [
          {
            path: '',
            redirectTo: 'chlist',
            pathMatch: 'full'
          },
          {
            path: 'chidentification',
            loadComponent: () => import('./components/complaintHandling/chIdentification/chIdentification.component').then(m => m.ChIdentification)
          },
          {
            path: 'chevaluation',
            loadComponent: () => import('./components/complaintHandling/chEvaluation/chEvaluation.component').then(m => m.ChEvaluation)
          },
          {
            path: 'chcausecorrectiveaction',
            loadComponent: () => import('./components/complaintHandling/chCauseCorrectiveAction/chCauseCorrectiveAction.component').then(m => m.ChCauseCorrectiveAction)
          },
          {
            path: 'chclosure',
            loadComponent: () => import('./components/complaintHandling/chClosure/chClosure.component').then(m => m.ChClosure)
          },
          {
            path: 'chapprovals',
            loadComponent: () => import('./components/complaintHandling/chApprovals/chApprovals.component').then(m => m.ChApprovals)
          },
          {
            path: 'chlist',
            loadComponent: () => import('./components/complaintHandling/chList/chList.component').then(m => m.ChList)
          },
          {
            path: 'chactionhistory',
            loadComponent: () => import('./components/complaintHandling/chActionHistory/chActionHistory.component').then(m => m.ChActionHistory)
          },
          {
            path: 'chproductcomplaint',
            loadComponent: () => import('./components/complaintHandling/chProductComplaint/chProductComplaint.component').then(m => m.ChProductComplaint)
          }
        ]
      },
      // ===== CH ADMINISTRATION MODULE =====
      {
        path: 'chescalation',
        loadComponent: () => import('./components/codeMaintenance/chEscalation/chEscalation.component').then(m => m.ChEscalation),
        children: [
          {
            path: '',
            redirectTo: 'chescalationquery',
            pathMatch: 'full'
          },
          {
            path: 'chescalationquery',
            loadComponent: () => import('./components/codeMaintenance/chEscalation/chEscalationQuery/chEscalationQuery.component').then(m => m.ChEscalationQuery)
          },
          {
            path: 'chescalationlist',
            loadComponent: () => import('./components/codeMaintenance/chEscalation/chEscalationList/chEscalationList.component').then(m => m.ChEscalationList)
          },
          {
            path: 'chescalationformview',
            loadComponent: () => import('./components/codeMaintenance/chEscalation/chEscalationFormView/chEscalationFormView.component').then(m => m.ChEscalationFormView)
          }
        ]
      },
      {
        path: 'chpersonorapprovalgroup',
        loadComponent: () => import('./components/complaintHandling/chPersonOrApprovalGroup/chPersonOrApprovalGroup.component').then(m => m.ChPersonOrApprovalGroup),
        children: [
          {
            path: '',
            redirectTo: 'chpersonorapprovalgroupquery',
            pathMatch: 'full'
          },
          {
            path: 'chpersonorapprovalgroupquery',
            loadComponent: () => import('./components/complaintHandling/chPersonOrApprovalGroup/chPersonOrApprovalGroupQuery/chPersonOrApprovalGroupQuery.component').then(m => m.ChPersonOrApprovalGroupQuery)
          },
          {
            path: 'chpersonorapprovalgrouplist',
            loadComponent: () => import('./components/complaintHandling/chPersonOrApprovalGroup/chPersonOrApprovalGroupList/chPersonOrApprovalGroupList.component').then(m => m.ChPersonOrApprovalGroupList)
          }
        ]
      },
      {
        path: 'chvoidcomplaint',
        loadComponent: () => import('./components/complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaint.component').then(m => m.ChVoidComplaint),
        children: [
          {
            path: '',
            redirectTo: 'chvoidcomplaintquery',
            pathMatch: 'full'
          },
          {
            path: 'chvoidcomplaintquery',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaintQuery/chVoidComplaintQuery.component').then(m => m.ChVoidComplaintQuery)
          },
          {
            path: 'chvoidcomplaintlist',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaintList/chVoidComplaintList.component').then(m => m.ChVoidComplaintList)
          },
          {
            path: 'chvoidcomplaintformview',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaintFormView/chVoidComplaintFormView.component').then(m => m.ChVoidComplaintFormView)
          }
        ]
      },
      {
        path: 'chlettertype',
        loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterType.component').then(m => m.ChLetterType),
        children: [
          {
            path: '',
            redirectTo: 'chlettertypelist',
            pathMatch: 'full'
          },
          {
            path: 'chlettertypelist',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterTypeList/chLetterTypeList.component').then(m => m.ChLetterTypeList)
          },
          {
            path: 'chlettertypegeneral',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterTypeGeneral/chLetterTypeGeneral.component').then(m => m.ChLetterTypeGeneral)
          },
          {
            path: 'chlettertypeintroduction',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterTypeIntroduction/chLetterTypeIntroduction.component').then(m => m.ChLetterTypeIntroduction)
          },
          {
            path: 'chlettertypeclosing',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterTypeClosing/chLetterTypeClosing.component').then(m => m.ChLetterTypeClosing)
          }
        ]
      },
      {
        path: 'chprocessreporttype',
        loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportType.component').then(m => m.ChProcessReportType),
        children: [
          {
            path: '',
            redirectTo: 'chprocessreporttypelist',
            pathMatch: 'full'
          },
          {
            path: 'chprocessreporttypelist',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportTypeList/chProcessReportTypeList.component').then(m => m.ChProcessReportTypeList)
          },
          {
            path: 'chprocessreporttypegeneral',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportTypeGeneral/chProcessReportTypeGeneral.component').then(m => m.ChProcessReportTypeGeneral)
          },
          {
            path: 'chprocessreporttypeintroduction',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportTypeIntroduction/chProcessReportTypeIntroduction.component').then(m => m.ChProcessReportTypeIntroduction)
          },
          {
            path: 'chprocessreporttypebodyandclosing',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing.component').then(m => m.ChProcessReportTypeBodyAndClosing)
          }
        ]
      },
      {
        path: 'chtype',
        loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chType.component').then(m => m.ChType),
        children: [
          {
            path: '',
            redirectTo: 'chtypelist',
            pathMatch: 'full'
          },
          {
            path: 'chtypelist',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeList/chTypeList.component').then(m => m.ChTypeListComponent)
          },
          {
            path: 'chactivation',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chActivation/chActivation.component').then(m => m.ChActivationComponent)
          },
          {
            path: 'chcodeusage',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chCodeUsage/chCodeUsage.component').then(m => m.ChCodeUsageComponent),
            children: [
              {
                path: '',
                redirectTo: 'chgeneralcodeusage',
                pathMatch: 'full'
              },
              {
                path: 'chgeneralcodeusage',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chCodeUsage/chGeneralCodeUsage/chGeneralCodeUsage.component').then(m => m.ChGeneralCodeUsageComponent)
              },
              {
                path: 'chforcecodeusage',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chCodeUsage/chForceCodeUsage/chForceCodeUsage.component').then(m => m.ChForceCodeUsageComponent)
              }
            ]
          },
          {
            path: 'chdefaults',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chDefaults/chDefaults.component').then(m => m.ChDefaultsComponent)
          },
          {
            path: 'chescalation',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chEscalation/chEscalation.component').then(m => m.ChEscalationComponent)
          },
          {
            path: 'chintegration',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chIntegration/chIntegration.component').then(m => m.ChIntegrationComponent)
          },
          {
            path: 'chtypecomments',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeComments/chTypeComments.component').then(m => m.ChTypeCommentsComponent)
          },
          {
            path: 'chtypepopup',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypePopup/chTypePopup.component').then(m => m.ChTypePopup)
          },
          {
            path: 'chtyperelations',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelations.component').then(m => m.ChTypeRelationsComponent),
            children: [
              {
                path: '',
                redirectTo: 'chtyperelapprovalgroup',
                pathMatch: 'full'
              },
              {
                path: 'chtyperelapprovalgroup',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelApprovalGroup/ChTypeRelApprovalGroup.component').then(m => m.ChTypeRelApprovalGroupComponent)
              },
              {
                path: 'chtyperelcatype',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelCaType/ChTypeRelCaType.component').then(m => m.ChTypeRelCaTypeComponent)
              },
              {
                path: 'chtyperelcausecode',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelCauseCode/ChTypeRelCauseCode.component').then(m => m.ChTypeRelCauseCodeComponent)
              },
              {
                path: 'chtyperelcomplaintcode',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelComplaintCode/ChTypeRelComplaintCode.component').then(m => m.ChTypeRelComplaintCodeComponent)
              },
              {
                path: 'chtyperelprocessreporttype',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelProcessReportType/ChTypeRelProcessReportType.component').then(m => m.ChTypeRelProcessReportTypeComponent)
              },
              {
                path: 'chtyperelproductgroup',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelProductGroup/ChTypeRelProductGroup.component').then(m => m.ChTypeRelProductGroupComponent)
              },
              {
                path: 'chtyperelproductsubgroup',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelProductSubGroup/ChTypeRelProductSubGroup.component').then(m => m.ChTypeRelProductSubgroupComponent)
              },
              {
                path: 'chtyperelprogramcode',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelProgramCode/ChTypeRelProgramCode.component').then(m => m.ChTypeRelProgramCodeComponent)
              },
              {
                path: 'chtyperelsourcecode',
                loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeRelations/chTypeRelSourceCode/ChTypeRelSourceCode.component').then(m => m.ChTypeRelSourceCodeComponent)
              }
            ]
          },
          {
            path: 'chtypeuiconfig',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chTypeUiConfig/chTypeUiConfig.component').then(m => m.ChTypeUiConfigComponent),
            children: [
              {
                path: '',
                redirectTo: 'identification',
                pathMatch: 'full'
              },
              {
                path: 'identification',
                loadComponent: () => import('./components/complaintHandling/chIdentification/chIdentification.component').then(m => m.ChIdentificationComponent)
              },
              {
                path: 'productcomplaint',
                loadComponent: () => import('./components/complaintHandling/chProductComplaint/chProductComplaint.component').then(m => m.ChProductComplaintComponent)
              },
              {
                path: 'evaluation',
                loadComponent: () => import('./components/complaintHandling/chEvaluation/chEvaluation.component').then(m => m.ChEvaluationComponent)
              },
              {
                path: 'causecorrectiveaction',
                loadComponent: () => import('./components/complaintHandling/chCauseCorrectiveAction/chCauseCorrectiveAction.component').then(m => m.ChCauseCorrectiveActionComponent)
              },
              {
                path: 'closure',
                loadComponent: () => import('./components/complaintHandling/chClosure/chClosure.component').then(m => m.ChClosureComponent)
              }
            ]
          },
          {
            path: 'chvoidrevisionreassignment',
            loadComponent: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chVoidRevisionReassignment/chVoidRevisionReassignment.component').then(m => m.ChVoidRevisionReassignmentComponent)
          }
        ]
      },
      {
        path: 'chnotificationtemplate',
        loadComponent: () => import('./components/complaintHandling/chNotificationTemplate/chNotificationTemplate.component').then(m => m.ChNotificationTemplate)
      },
      {
        path: 'documentmanagement',
        loadComponent: () => import('./components/documentManagement/documentManagement.component').then(m => m.DocumentManagement)
      },
      {
        path: 'masterdata',
        loadComponent: () => import('./components/masterData/masterData.component').then(m => m.MasterDataComponent),
        children: [
          {
            path: 'mdmanufacturingplan',
            loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlan.component').then(m => m.MdManufacturingPlanComponent),
            children: [
              {
                path: 'mdmanufacturingplanapproval',
                loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanApproval/mdManufacturingPlanApproval.component').then(m => m.MdManufacturingPlanApprovalComponent)
              },
              {
                path: 'mdmanufacturingplanformview',
                loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanFormView/mdManufacturingPlanFormView.component').then(m => m.MdManufacturingPlanFormViewComponent)
              },
              {
                path: 'mdmanufacturingplanlist',
                loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanList/mdManufacturingPlanList.component').then(m => m.MdManufacturingPlanListComponent)
              },
              {
                path: 'mdmanufacturingplanoperationcode',
                loadComponent: () => import('./components/codeMaintenance/operationCode/operationCode.component').then(m => m.OperationCodeComponent),
                children: [
                  {
                    path: 'mdmanufacturingplanoperationcodeapprovals',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeApprovals/operationCodeApprovals.component').then(m => m.OperationCodeApprovalsComponent)
                  },
                  {
                    path: 'mdmanufacturingplanoperationcodedatacapture',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCustomDataCapture/operationCustomDataCapture.component').then(m => m.OperationCustomDataCaptureComponent)
                  },
                  {
                    path: 'mdmanufacturingplanoperationcodedefectcoderelation',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeDefectRelation/operationCodeDefectRelation.component').then(m => m.OperationCodeDefectRelationComponent)
                  },
                  {
                    path: 'mdmanufacturingplanoperationcodedetails',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeDetails/operationCodeDetails.component').then(m => m.OperationCodeDetailsComponent)
                  },
                  {
                    path: 'mdmanufacturingplanoperationcodelist',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeList/operationCodeList.component').then(m => m.OperationCodeListComponent)
                  },
                  {
                    path: 'mdmanufacturingplanoperationcodequery',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component').then(m => m.OperationCodeQueryComponent)
                  },
                  {
                    path: 'mdmanufacturingplanoperationcodeskilllevelrelation',
                    loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component').then(m => m.OperationCodeSkillLevelRelationComponent)
                  }
                ]
              },
              {
                path: 'mdmanufacturingplanrouting',
                loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanRouting/mdManufacturingPlanRouting.component').then(m => m.MdManufacturingPlanRoutingComponent),
                children: [
                  {
                    path: 'mdmanufacturingplanroutingapprovals',
                    loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanRouting/mdManufacturingPlanRoutingApprovals/mdManufacturingPlanRoutingApprovals.component').then(m => m.MdManufacturingPlanRoutingApprovalsComponent)
                  },
                  {
                    path: 'mdmanufacturingplanroutingopstep',
                    loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanRouting/mdManufacturingPlanRoutingOpStep/mdManufacturingPlanRoutingOpStep.component').then(m => m.MdManufacturingPlanRoutingOpStepComponent)
                  },
                  {
                    path: 'mdmanufacturingplanroutingroute',
                    loadComponent: () => import('./components/masterData/mdManufacturingPlan/mdManufacturingPlanRouting/mdManufacturingPlanRoutingRoute/mdManufacturingPlanRoutingRoute.component').then(m => m.MdManufacturingPlanRoutingRouteComponent)
                  }
                ]
              },
              {
                path: 'mdmanufacturingplanspecificinstructions',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstruction.component').then(m => m.SpecificInstructionComponent),
                children: [
                  {
                    path: 'mfgspecificinstructiondetails',
                    loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionDetails/specificInstructionDetails.component').then(m => m.SpecificInstructionDetailsComponent)
                  },
                  {
                    path: 'mfgspecificinstructionlist',
                    loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionList/specificInstructionList.component').then(m => m.SpecificInstructionListComponent)
                  },
                  {
                    path: 'mfgspecificinstructionquery',
                    loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionQuery/specificInstructionQuery.component').then(m => m.SpecificInstructionQueryComponent)
                  },
                  {
                    path: 'mdmanufacturingplanspecificsnstructionapprovals',
                    loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionApprovals/specificInstructionApprovals.component').then(m => m.SpecificInstructionApprovalsComponent)
                  }
                ]
              }
            ]
          },
          {
            path: 'mdrouting',
            loadComponent: () => import('./components/masterData/mdRouting/mdRouting.component').then(m => m.MdRoutingComponent),
            children: [
              {
                path: '',
                redirectTo: 'mdroutingquery',
                pathMatch: 'full'
              },
              {
                path: 'mdroutingquery',
                loadComponent: () => import('./components/masterData/mdRouting/mdRoutingQuery/mdRoutingQuery.component').then(m => m.MdRoutingQueryComponent)
              },
              {
                path: 'mdroutinglist',
                loadComponent: () => import('./components/masterData/mdRouting/mdRoutingList/mdRoutingList.component').then(m => m.MdRoutingListComponent)
              },
              {
                path: 'mdroutingroute',
                loadComponent: () => import('./components/masterData/mdRouting/mdRoutingRoute/mdRoutingRoute.component').then(m => m.MdRoutingRouteComponent)
              },
              {
                path: 'mdroutingopstep',
                loadComponent: () => import('./components/masterData/mdRouting/mdRoutingOpStep/mdRoutingOpStep.component').then(m => m.MdRoutingOpStepComponent)
              }
            ]
          },
          {
            path: 'mdworkorder',
            loadComponent: () => import('./components/masterData/mdWorkOrder/mdWorkOrder.component').then(m => m.MdWorkOrderComponent),
            children: [
              {
                path: '',
                redirectTo: 'woquery',
                pathMatch: 'full'
              },
              {
                path: 'woquery',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woQuery/woQuery.component').then(m => m.WOQueryComponent)
              },
              {
                path: 'wolist',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woList/woList.component').then(m => m.WOListComponent)
              },
              {
                path: 'workorder',
                loadComponent: () => import('./components/masterData/mdWorkOrder/workOrder/workOrder.component').then(m => m.WorkOrderComponent)
              },
              {
                path: 'wopriority',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woPriority/woPriority.component').then(m => m.WOPriorityComponent)
              },
              {
                path: 'wonotes',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woNotes/woNotes.component').then(m => m.WONotesComponent)
              },
              {
                path: 'woserialnumbers',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woSerialNumbers/woSerialNumbers.component').then(m => m.WOSerialNumbersComponent)
              },
              {
                path: 'wopicklist',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woPickList/woPickList.component').then(m => m.WOPickListComponent)
              },
              {
                path: 'wobom',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woBOM/woBom.component').then(m => m.WOBomComponent)
              },
              {
                path: 'woopsteprel',
                loadComponent: () => import('./components/masterData/mdWorkOrder/woOpStepRel/woOpStepRel.component').then(m => m.WOOpStepRelComponent)
              },
              {
                path: 'mdworkorderapprovals',
                loadComponent: () => import('./components/masterData/mdWorkOrder/mdWorkOrderApproval/mdWorkOrderApprovals.component').then(m => m.MdWorkOrderApprovalsComponent)
              }
            ]
          },
          {
            path: 'planningtype',
            loadComponent: () => import('./components/masterData/General/planningType/planningType.component').then(m => m.PlanningType),
            children: [
              {
                path: '',
                redirectTo: 'planningtypequery',
                pathMatch: 'full'
              },
              {
                path: 'planningtypequery',
                loadComponent: () => import('./components/masterData/General/planningType/planningTypeQuery/planningTypeQuery.component').then(m => m.PlanningTypeQuery)
              },
              {
                path: 'planningtypelist',
                loadComponent: () => import('./components/masterData/General/planningType/planningTypeList/planningTypeList.component').then(m => m.PlanningTypeList)
              },
              {
                path: 'planningtypeformview',
                loadComponent: () => import('./components/masterData/General/planningType/planningTypeFormView/planningTypeFormView.component').then(m => m.PlanningTypeFormView)
              }
            ]
          }
        ]
      },
      {
        path: 'mdriskassessmentlevel',
        loadChildren: () => import("./components/codeMaintenance/riskAssessmentLevel/riskAssessmentLevel.route").then(m => m.RiskAssesmentLevelRoute)
      },
      {
        path: 'traceablebom',
        loadChildren: () => import("./components/snTestInspectionTracebleConfigMaintenance/traceableBOM/traceableBOM.route").then(m => m.TraceableBomRoute)
      },
      {
        path: 'traceableconfiguration',
        loadComponent: () => import('./components/traceableConfiguration/traceableConfiguration.component').then(m => m.TraceableConfiguration),
        children: [
          {
            path: '',
            redirectTo: 'tclist',
            pathMatch: 'full'
          },
          {
            path: 'tclist',
            loadComponent: () => import('./components/traceableConfiguration/tcList/tcList.component').then(m => m.TcList)
          },
          {
            path: 'tcdetail',
            loadComponent: () => import('./components/traceableConfiguration/tcDetail/tcDetail.component').then(m => m.TcDetail)
          },
          {
            path: 'deviceapproval',
            loadComponent: () => import('./components/traceableConfiguration/deviceApproval/deviceApproval.component').then(m => m.DeviceApproval)
          },
          {
            path: 'tcmassdataentry',
            loadComponent: () => import('./components/traceableConfiguration/tcMassDataEntry/tcMassDataEntry.component').then(m => m.TcMassDataEntry)
          },
          {
            path: 'tcmanageindenture',
            loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent),
            children: [
              {
                path: '',
                redirectTo: 'tcmanageindentureconfig',
                pathMatch: 'full'
              },
              {
                path: 'tcmanageindentureconfig',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.component').then(m => m.TcManageIndentureConfigComponent)
              },
              {
                path: 'tcmanageindenturedm',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.component').then(m => m.TcManageIndentureDmComponent)
              },
              {
                path: 'tcmanageindentureip',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.component').then(m => m.TcManageIndentureIpComponent)
              },
              {
                path: 'tcmanageindenturenc',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.component').then(m => m.TcManageIndentureNcComponent)
              },
              {
                path: 'tcmanageindentureri',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.component').then(m => m.TcManageIndentureRiComponent)
              },
              {
                path: 'tcmanageindenturerouting',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.component').then(m => m.TcManageIndentureRoutingComponent)
              },
              {
                path: 'tcmanageindentureti',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.component').then(m => m.TcManageIndentureTiComponent)
              },
              {
                path: 'tcmanageindentureeventhistory',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureEventHistory/tcManageIndentureEventHistory.component').then(m => m.TcManageIndentureEventHistoryComponent)
              }
            ]
          }
        ]
      },
      {
        path: 'workinstruction',
        loadComponent: () => import('./components/workInstruction/workInstruction.component').then(m => m.WorkInstructionController),
        children: [
          {
            path: 'workinstructionquery',
            loadComponent: () => import('./components/workInstruction/workInstructionQuery/workInstructionQuery.component').then(m => m.WorkInstructionQueryComponent)
          },
          {
            path: 'workinstructionlist',
            loadComponent: () => import('./components/workInstruction/workInstructionList/workInstructionList.component').then(m => m.WorkInstructionListComponent)
          },
          {
            path: 'workinstructionspecificinstructions',
            loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
            children: [
              {
                path: 'workinstructionspecificinstructionsdata',
                loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent)
              },
              {
                path: 'workinstructionspecificinstructionslist',
                loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component').then(m => m.WorkInstructionSpecificInstructionsListComponent)
              }
            ]
          },
          {
            path: 'workinstructionspecificcriteria',
            loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
            children: [
              {
                path: 'workinstructionspeccritformview',
                loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
              },
              {
                path: 'workinstructionspeccritlist',
                loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
              },
              {
                path: 'workinstructionspeccritreview',
                loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
              },
              {
                path: 'workinstructionspeccritusage',
                loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
              }
            ]
          },
          {
            path: 'workinstructionsteprelation',
            loadComponent: () => import('./components/workInstruction/workInstructionStepRelation/workInstructionStepRelation.component').then(m => m.WorkInstructionStepRelationComponent),
            children: [
              {
                path: 'workinstructionstepspecificinstructions',
                loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
                children: [
                  {
                    path: 'workinstructionstepspecificinstructionsdata',
                    loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent)
                  },
                  {
                    path: 'workinstructionstepspecificinstructionslist',
                    loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component').then(m => m.WorkInstructionSpecificInstructionsListComponent)
                  }
                ]
              },
              {
                path: 'workinstructionstepspecificcriteria',
                loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
                children: [
                  {
                    path: 'workinstructionstepspeccritformview',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
                  },
                  {
                    path: 'workinstructionstepspeccritlist',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
                  },
                  {
                    path: 'workinstructionstepspeccritreview',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
                  },
                  {
                    path: 'workinstructionstepspeccritusage',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
                  }
                ]
              }
            ]
          },
          {
            path: 'workordersteprelation',
            loadComponent: () => import('./components/workInstruction/workOrderStepRelation/workOrderStepRelation.component').then(m => m.WorkOrderStepRelationComponent),
            children: [
              {
                path: 'workorderstepspecificinstructions',
                loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
                children: [
                  {
                    path: 'workorderstepspecificinstructionsdata',
                    loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent)
                  },
                  {
                    path: 'workorderstepspecificinstructionslist',
                    loadComponent: () => import('./components/workInstruction/workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component').then(m => m.WorkInstructionSpecificInstructionsListComponent)
                  }
                ]
              },
              {
                path: 'workorderstepspecificcriteria',
                loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
                children: [
                  {
                    path: 'workorderstepspeccritformview',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
                  },
                  {
                    path: 'workorderstepspeccritlist',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
                  },
                  {
                    path: 'workorderstepspeccritreview',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
                  },
                  {
                    path: 'workorderstepspeccritusage',
                    loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
                  }
                ]
              },
              {
                path: 'workorderstepworkorderapproval',
                loadComponent: () => import('./components/workInstruction/workOrderApproval/workOrderApproval.component').then(m => m.WorkOrderApprovalComponent)
              }
            ]
          },
          {
            path: 'workorderapproval',
            loadComponent: () => import('./components/workInstruction/workOrderApproval/workOrderApproval.component').then(m => m.WorkOrderApprovalComponent)
          }
        ]
      },
      {
        path: 'cavoid',
        loadComponent: () => import('./components/caVoid/caVoid.component').then(m => m.CaVoid),
        children: [
          {
            path: 'cavoidform',
            loadComponent: () => import('./components/caVoid/caVoidFormView/caVoidFormView.component').then(m => m.CaVoidFormView)
          },
          {
            path: 'cavoidlist',
            loadComponent: () => import('./components/caVoid/caVoidList/caVoidList.component').then(m => m.CaVoidList)
          },
          {
            path: 'cavoidquery',
            loadComponent: () => import('./components/caVoid/caVoidQuery/caVoidQuery.component').then(m => m.CaVoidQuery)
          }
        ]
      },
      {
        path: 'ncvoid',
        loadComponent: () => import('./components/ncVoid/ncVoid.component').then(m => m.NcVoid)
      },
      {
        path: 'apqreports',
        children: [
          {
            path: 'apqtrackingreport',
            loadComponent: () => import('./components/advProductQuality/apqReports/apqTrackingReport/apqTrackingReport.component').then(m => m.ApqTrackingReport)
          }
        ]
      },
      {
        path: 'advproductquality',
        loadComponent: () => import('./components/advProductQuality/advProductQuality.component').then(m => m.AdvProductQualityComponent),
        children: [
          {
            path: '',
            redirectTo: 'apqlist',
            pathMatch: 'full'
          },
          {
            path: 'apqlist',
            loadComponent: () => import('./components/advProductQuality/apqList/apqList.component').then(m => m.ApqListComponent)
          },
          {
            path: 'apqidentification',
            loadComponent: () => import('./components/advProductQuality/apqIdentification/apqIdentification.component').then(m => m.ApqIdentificationComponent)
          },
          {
            path: 'apqprocessing',
            loadComponent: () => import('./components/advProductQuality/apqProcessing/apqProcessing.component').then(m => m.ApqProcessingComponent)
          },
          {
            path: 'apqapprovals',
            loadComponent: () => import('./components/advProductQuality/apqApprovals/apqApprovals.component').then(m => m.ApqApprovalsComponent)
          },
          {
            path: 'apqclosure',
            loadComponent: () => import('./components/advProductQuality/apqClosure/apqClosure.component').then(m => m.ApqClosureComponent)
          },
          {
            path: 'apqtaskplan',
            loadComponent: () => import('./components/advProductQuality/apqTaskPlan/apqTaskPlan.component').then(m => m.ApqTaskPlanComponent)
          },
          {
            path: 'apqactionhistory',
            loadComponent: () => import('./components/advProductQuality/apqActionHistory/apqActionHistory.component').then(m => m.ApqActionHistoryComponent)
          },
          {
            path: 'apqreports',
            loadComponent: () => import('./components/advProductQuality/apqReports/apqReports.component').then(m => m.ApqReports),
            children: [
              {
                path: '',
                redirectTo: 'apqtrackingreport',
                pathMatch: 'full'
              },
              {
                path: 'apqtrackingreport',
                loadComponent: () => import('./components/advProductQuality/apqReports/apqTrackingReport/apqTrackingReport.component').then(m => m.ApqTrackingReport)
              }
            ]
          }
        ]
      },
      {
        path: 'auditmanagement',
        loadComponent: () => import('./components/auditAdministration/auditAdministration.component').then(m => m.AuditAdministrationComponent),
        children: [
          {
            path: '',
            redirectTo: 'audit-process',
            pathMatch: 'full'
          },
          {
            path: 'audit-process',
            loadComponent: () => import('./components/auditProcess/auditProcess.component').then(m => m.AuditProcessComponent)
          }
        ]
      },
      {
        path: 'changemanagement',
        loadComponent: () => import('./components/changeManagement/changeManagement.component').then(m => m.ChangeManagementComponent),
        children: [
          {
            path: '',
            redirectTo: 'cmlist',
            pathMatch: 'full'
          },
          {
            path: 'cmlist',
            loadComponent: () => import('./components/changeManagement/cmList/cmList.component').then(m => m.CmListComponent)
          },
          {
            path: 'cmidentification',
            loadComponent: () => import('./components/changeManagement/cmIdentification/cmIdentification.component').then(m => m.CmIdentificationComponent)
          },
          {
            path: 'cmprocessing',
            loadComponent: () => import('./components/changeManagement/cmProcessing/cmProcessing.component').then(m => m.CmProcessingComponent)
          },
          {
            path: 'cmapprovals',
            loadComponent: () => import('./components/changeManagement/cmApprovals/cmApprovals.component').then(m => m.CmApprovalsComponent)
          },
          {
            path: 'cmclosure',
            loadComponent: () => import('./components/changeManagement/cmClosure/cmClosure.component').then(m => m.CmClosureComponent)
          },
          {
            path: 'cmtaskplan',
            loadComponent: () => import('./components/changeManagement/cmTaskPlan/cmTaskPlan.component').then(m => m.CmTaskPlanComponent)
          },
          {
            path: 'cmactionhistory',
            loadComponent: () => import('./components/changeManagement/cmActionHistory/cmActionHistory.component').then(m => m.CmActionHistoryComponent)
          }
        ]
      },
      {
        path: 'cmtype',
        loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmType.component').then(m => m.CmTypeComponent),
        children: [
          {
            path: '',
            redirectTo: 'cmtypelist',
            pathMatch: 'full'
          },
          {
            path: 'cmtypeactivation',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeActivation/cmTypeActivation.component').then(m => m.CmTypeActivationComponent)
          },
          {
            path: 'cmtypecomments',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeComments/cmTypeComments.component').then(m => m.CmTypeCommentsComponent)
          },
          {
            path: 'cmtypeintegration',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeIntegration/cmTypeIntegration.component').then(m => m.CmTypeIntegrationComponent),
            children: [
              {
                path: '',
                redirectTo: 'cmtypeintegrationintegration',
                pathMatch: 'full'
              },
              {
                path: 'cmtypeintegrationintegration',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeIntegration/cmTypeIntegrationIntegration/cmTypeIntegrationIntegration.component').then(m => m.CmTypeIntegrationIntegrationComponent)
              },
              {
                path: 'cmtypemoduleintegration',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeIntegration/cmTypeModuleIntegration/cmTypeModuleIntegration.component').then(m => m.CmTypeModuleIntegrationComponent)
              }
            ]
          },
          {
            path: 'cmtypelist',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeList/cmTypeList.component').then(m => m.CmTypeListComponent)
          },
          {
            path: 'cmtypenotifications',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeNotifications/cmTypeNotifications.component').then(m => m.CmTypeNotificationsComponent),
            children: [
              {
                path: '',
                redirectTo: 'cmtypenotification',
                pathMatch: 'full'
              },
              {
                path: 'cmtypeescalation',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeNotifications/cmTypeEscalation/cmTypeEscalation.component').then(m => m.CmTypeEscalationComponent)
              },
              {
                path: 'cmtypenotification',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeNotifications/cmTypeNotification/cmTypeNotification.component').then(m => m.CmTypeNotificationComponent)
              }
            ]
          },
          {
            path: 'cmtyperelations',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeRelations/cmTypeRelations.component').then(m => m.CmTypeRelationsComponent),
            children: [
              {
                path: '',
                redirectTo: 'cmtyperelapprovalgroup',
                pathMatch: 'full'
              },
              {
                path: 'cmtyperelapprovalgroup',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeRelations/cmTypeRelApprovalGroup/cmTypeRelApprovalGroup.component').then(m => m.CmTypeRelApprovalGroupComponent)
              },
              {
                path: 'cmtyperelcatype',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeRelations/cmTypeRelCaType/cmTypeRelCaType.component').then(m => m.CmTypeRelCaTypeComponent)
              },
              {
                path: 'cmtyperelprocessreport',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeRelations/cmTypeRelProcessReport/cmTypeRelProcessReport.component').then(m => m.CmTypeRelProcessReportComponent)
              },
              {
                path: 'cmtypereltaskplantemplate',
                loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeRelations/cmTypeRelTaskPlanTemplate/cmTypeRelTaskPlanTemplate.component').then(m => m.CmTypeRelTaskPlanTemplateComponent)
              }
            ]
          },
          {
            path: 'cmtypeuiconfig',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/uiConfig/uiConfig.component').then(m => m.CmTypeUiConfig),
            children: [
              {
                path: '',
                redirectTo: 'cmidentification',
                pathMatch: 'full'
              },
              {
                path: 'cmclosure',
                loadComponent: () => import('./components/changeManagement/cmClosure/cmClosure.component').then(m => m.CmClosureComponent)
              },
              {
                path: 'cmidentification',
                loadComponent: () => import('./components/changeManagement/cmIdentification/cmIdentification.component').then(m => m.CmIdentificationComponent)
              },
              {
                path: 'cmprocessing',
                loadComponent: () => import('./components/changeManagement/cmProcessing/cmProcessing.component').then(m => m.CmProcessingComponent)
              }
            ]
          },
          {
            path: 'cmtypevalidation',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeValidation/cmTypeValidation.component').then(m => m.CmTypeValidationComponent)
          },
          {
            path: 'cmtypevoidrevisionreassign',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmTypeVoidRevisionReassign/cmTypeVoidRevisionReassign.component').then(m => m.CmTypeVoidRevisionReassignComponent)
          }
        ]
      },
      {
        path: 'operationcode',
        loadComponent: () => import('./components/codeMaintenance/operationCode/operationCode.component').then(m => m.OperationCodeComponent),
        children: [
          {
            path: '',
            redirectTo: 'operationcodequery',
            pathMatch: 'full'
          },
          {
            path: 'operationcodequery',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component').then(m => m.OperationCodeQueryComponent)
          },
          {
            path: 'operationcodelist',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeList/operationCodeList.component').then(m => m.OperationCodeListComponent)
          },
          {
            path: 'operationcodedetails',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeDetails/operationCodeDetails.component').then(m => m.OperationCodeDetailsComponent)
          },
          {
            path: 'operationcustomdatacapture',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCustomDataCapture/operationCustomDataCapture.component').then(m => m.OperationCustomDataCaptureComponent)
          },
          {
            path: 'operationcodeskilllevelrelation',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component').then(m => m.OperationCodeSkillLevelRelationComponent)
          },
          {
            path: 'operationcodedefectrelation',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeDefectRelation/operationCodeDefectRelation.component').then(m => m.OperationCodeDefectRelationComponent)
          },
          {
            path: 'operationcodeapprovals',
            loadComponent: () => import('./components/codeMaintenance/operationCode/operationCodeApprovals/operationCodeApprovals.component').then(m => m.OperationCodeApprovalsComponent)
          }
        ]
      },
      {
        path: 'gttype',
        loadComponent: () => import('./components/codeMaintenance/gtType/gtType.component').then(m => m.GtType),
        children: [
          {
            path: '',
            redirectTo: 'gttypelist',
            pathMatch: 'full'
          },
          {
            path: 'gttypelist',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeList/gtTypeList.component').then(m => m.GtTypeList)
          },
          {
            path: 'gttypeactivation',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeActivation/gtTypeActivation.component').then(m => m.GtTypeActivation)
          },
          {
            path: 'gttypeintegration',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeIntegration/gtTypeIntegration.component').then(m => m.GtTypeIntegration)
          },
          {
            path: 'gttypeescalation',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeEscalation/gtTypeEscalation.component').then(m => m.GtTypeEscalation)
          },
          {
            path: 'gttypecalibration',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeCalibration/gtTypeCalibration.component').then(m => m.GtTypeCalibration)
          },
          {
            path: 'gttypevalidation',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeValidation/gtTypeValidation.component').then(m => m.GtTypeValidation)
          },
          {
            path: 'gttypecomments',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeComments/gtTypeComments.component').then(m => m.GtTypeComments)
          },
          {
            path: 'gttypehistory',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeHistory/gtTypeHistory.component').then(m => m.GtTypeHistory)
          },
          {
            path: 'gttypeuiconfig',
            loadComponent: () => import('./components/codeMaintenance/gtType/gtTypeUiConfig/gtTypeUiConfig.component').then(m => m.GtTypeUiConfigComponent),
            children: [
              {
                path: '',
                redirectTo: 'identification',
                pathMatch: 'full'
              },
              {
                path: 'identification',
                loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterIdentification/gtMasterIdentification.component').then(m => m.GtMasterIdentificationComponent)
              },
              {
                path: 'propertyrecord',
                loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.component').then(m => m.GtMasterPropertyRecordComponent)
              },
              {
                path: 'calibration',
                loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterCalibration/gtMasterCalibration.component').then(m => m.GtMasterCalibrationComponent)
              },
              {
                path: 'toolstatus',
                loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterToolStatus/gtMasterToolStatus.component').then(m => m.GtMasterToolStatusComponent)
              }
            ]
          }
        ]
      },
      {
        path: 'gtescalation',
        loadComponent: () => import('./components/codeMaintenance/gtEscalation/gtEscalation.component').then(m => m.GtEscalation),
        children: [
          {
            path: '',
            redirectTo: 'gtescalationquery',
            pathMatch: 'full'
          },
          {
            path: 'gtescalationquery',
            loadComponent: () => import('./components/codeMaintenance/gtEscalation/gtEscalationQuery/gtEscalationQuery.component').then(m => m.GtEscalationQuery)
          },
          {
            path: 'gtescalationlist',
            loadComponent: () => import('./components/codeMaintenance/gtEscalation/gtEscalationList/gtEscalationList.component').then(m => m.GtEscalationList)
          },
          {
            path: 'gtescalationformview',
            loadComponent: () => import('./components/codeMaintenance/gtEscalation/gtEscalationFormView/gtEscalationFormView.component').then(m => m.GtEscalationFormView)
          }
        ]
      },
      {
        path: 'codemaintenance',
        loadComponent: () => import('./components/codeMaintenance/codeMaintenance.component').then(m => m.CodeMaintenanceComponent),
        children: [
          {
            path: '',
            redirectTo: 'action',
            pathMatch: 'full'
          },
          {
            path: 'action',
            loadComponent: () => import('./components/codeMaintenance/action/action.component').then(m => m.Action),
            children: [
              {
                path: '',
                redirectTo: 'actionquery',
                pathMatch: 'full'
              },
              {
                path: 'actionquery',
                loadComponent: () => import('./components/codeMaintenance/action/actionQuery/actionQuery.component').then(m => m.ActionQuery)
              },
              {
                path: 'actionlist',
                loadComponent: () => import('./components/codeMaintenance/action/actionList/actionList.component').then(m => m.ActionList)
              },
              {
                path: 'actionformview',
                loadComponent: () => import('./components/codeMaintenance/action/actionFormView/actionFormView.component').then(m => m.ActionFormView)
              }
            ]
          },
          {
            path: 'apprreject',
            loadComponent: () => import('./components/codeMaintenance/apprReject/apprReject.component').then(m => m.ApprReject),
            children: [
              {
                path: '',
                redirectTo: 'apprrejectquery',
                pathMatch: 'full'
              },
              {
                path: 'apprrejectquery',
                loadComponent: () => import('./components/codeMaintenance/apprReject/apprRejectQuery/apprRejectQuery.component').then(m => m.ApprRejectQuery)
              },
              {
                path: 'apprrejectlist',
                loadComponent: () => import('./components/codeMaintenance/apprReject/apprRejectList/apprRejectList.component').then(m => m.ApprRejectList)
              },
              {
                path: 'apprrejectformview',
                loadComponent: () => import('./components/codeMaintenance/apprReject/apprRejectFormView/apprRejectFormView.component').then(m => m.ApprRejectFormView)
              }
            ]
          },
          {
            path: 'assetfamily',
            loadComponent: () => import('./components/codeMaintenance/assetFamily/assetFamily.component').then(m => m.AssetFamily),
            children: [
              {
                path: '',
                redirectTo: 'assetfamilyquery',
                pathMatch: 'full'
              },
              {
                path: 'assetfamilyquery',
                loadComponent: () => import('./components/codeMaintenance/assetFamily/assetFamilyQuery/assetFamilyQuery.component').then(m => m.AssetFamilyQuery)
              },
              {
                path: 'assetfamilylist',
                loadComponent: () => import('./components/codeMaintenance/assetFamily/assetFamilyList/assetFamilyList.component').then(m => m.AssetFamilyList)
              },
              {
                path: 'assetfamilyformview',
                loadComponent: () => import('./components/codeMaintenance/assetFamily/assetFamilyFormView/assetFamilyFormView.component').then(m => m.AssetFamilyFormView)
              }
            ]
          },
          {
            path: 'assetcategory',
            loadComponent: () => import('./components/codeMaintenance/assetCategory/assetCategory.component').then(m => m.AssetCategory),
            children: [
              {
                path: '',
                redirectTo: 'assetcategoryquery',
                pathMatch: 'full'
              },
              {
                path: 'assetcategoryquery',
                loadComponent: () => import('./components/codeMaintenance/assetCategory/assetCategoryQuery/assetCategoryQuery.component').then(m => m.AssetCategoryQuery)
              },
              {
                path: 'assetcategorylist',
                loadComponent: () => import('./components/codeMaintenance/assetCategory/assetCategoryList/assetCategoryList.component').then(m => m.AssetCategoryList)
              },
              {
                path: 'assetcategoryformview',
                loadComponent: () => import('./components/codeMaintenance/assetCategory/assetCategoryFormView/assetCategoryFormView.component').then(m => m.AssetCategoryFormView)
              }
            ]
          },
          {
            path: 'assetclassification',
            loadComponent: () => import('./components/codeMaintenance/assetClassification/assetClassification.component').then(m => m.AssetClassification),
            children: [
              {
                path: '',
                redirectTo: 'assetclassificationquery',
                pathMatch: 'full'
              },
              {
                path: 'assetclassificationquery',
                loadComponent: () => import('./components/codeMaintenance/assetClassification/assetClassificationQuery/assetClassificationQuery.component').then(m => m.AssetClassificationQuery)
              },
              {
                path: 'assetclassificationlist',
                loadComponent: () => import('./components/codeMaintenance/assetClassification/assetClassificationList/assetClassificationList.component').then(m => m.AssetClassificationList)
              },
              {
                path: 'assetclassificationformview',
                loadComponent: () => import('./components/codeMaintenance/assetClassification/assetClassificationFormView/assetClassificationFormView.component').then(m => m.AssetClassificationFormView)
              }
            ]
          },
          {
            path: 'assetcriticalitycode',
            loadComponent: () => import('./components/codeMaintenance/assetCriticalitycode/assetCriticalityCode.component').then(m => m.AssetCriticalityCode),
            children: [
              {
                path: '',
                redirectTo: 'assetcriticalitycodequery',
                pathMatch: 'full'
              },
              {
                path: 'assetcriticalitycodequery',
                loadComponent: () => import('./components/codeMaintenance/assetCriticalitycode/assetCriticalitycodeQuery/assetCriticalityCodeQuery.component').then(m => m.AssetCriticalityCodeQuery)
              },
              {
                path: 'assetcriticalitycodelist',
                loadComponent: () => import('./components/codeMaintenance/assetCriticalitycode/assetCriticalitycodeList/assetCriticalityCodeList.component').then(m => m.AssetCriticalityCodeList)
              },
              {
                path: 'assetcriticalitycodeformview',
                loadComponent: () => import('./components/codeMaintenance/assetCriticalitycode/assetCriticalitycodeFormView/assetCriticalityCodeFormView.component').then(m => m.AssetCriticalityCodeFormView)
              }
            ]
          },
          {
            path: 'assetlimitation',
            loadComponent: () => import('./components/codeMaintenance/assetLimitation/assetLimitation.component').then(m => m.AssetLimitation),
            children: [
              {
                path: '',
                redirectTo: 'assetlimitationquery',
                pathMatch: 'full'
              },
              {
                path: 'assetlimitationquery',
                loadComponent: () => import('./components/codeMaintenance/assetLimitation/assetLimitationQuery/assetLimitationQuery.component').then(m => m.AssetLimitationQuery)
              },
              {
                path: 'assetlimitationlist',
                loadComponent: () => import('./components/codeMaintenance/assetLimitation/assetLimitationList/assetLimitationList.component').then(m => m.AssetLimitationList)
              },
              {
                path: 'assetlimitationformview',
                loadComponent: () => import('./components/codeMaintenance/assetLimitation/assetLimitationFormView/assetLimitationFormView.component').then(m => m.AssetLimitationFormView)
              }
            ]
          },
          {
            path: 'assetstatus',
            loadComponent: () => import('./components/codeMaintenance/assetStatus/assetStatus.component').then(m => m.AssetStatus),
            children: [
              {
                path: '',
                redirectTo: 'assetstatusquery',
                pathMatch: 'full'
              },
              {
                path: 'assetstatusquery',
                loadComponent: () => import('./components/codeMaintenance/assetStatus/assetStatusQuery/assetStatusQuery.component').then(m => m.AssetStatusQuery)
              },
              {
                path: 'assetstatuslist',
                loadComponent: () => import('./components/codeMaintenance/assetStatus/assetStatusList/assetStatusList.component').then(m => m.AssetStatusList)
              },
              {
                path: 'assetstatusformview',
                loadComponent: () => import('./components/codeMaintenance/assetStatus/assetStatusFormView/assetStatusFormView.component').then(m => m.AssetStatusFormView)
              }
            ]
          },
          {
            path: 'binlocation',
            loadComponent: () => import('./components/codeMaintenance/binLocation/binLocation.component').then(m => m.BinLocation),
            children: [
              {
                path: '',
                redirectTo: 'binlocationquery',
                pathMatch: 'full'
              },
              {
                path: 'binlocationquery',
                loadComponent: () => import('./components/codeMaintenance/binLocation/binLocationQuery/binLocationQuery.component').then(m => m.BinLocationQuery)
              },
              {
                path: 'binlocationlist',
                loadComponent: () => import('./components/codeMaintenance/binLocation/binLocationList/binLocationList.component').then(m => m.BinLocationList)
              },
              {
                path: 'binlocationformview',
                loadComponent: () => import('./components/codeMaintenance/binLocation/binLocationFormView/binLocationFormView.component').then(m => m.BinLocationFormView)
              }
            ]
          },
          {
            path: 'defectcode',
            loadComponent: () => import('./components/codeMaintenance/defectCode/defectCode.component').then(m => m.DefectCode),
            children: [
              {
                path: '',
                redirectTo: 'defectcodequery',
                pathMatch: 'full'
              },
              {
                path: 'defectcodequery',
                loadComponent: () => import('./components/codeMaintenance/defectCode/defectCodeQuery/defectCodeQuery.component').then(m => m.DefectCodeQuery)
              },
              {
                path: 'defectcodelist',
                loadComponent: () => import('./components/codeMaintenance/defectCode/defectCodeList/defectCodeList.component').then(m => m.DefectCodeList)
              },
              {
                path: 'defectcodeformview',
                loadComponent: () => import('./components/codeMaintenance/defectCode/defectCodeFormView/defectCodeFormView.component').then(m => m.DefectCodeFormView)
              }
            ]
          },
          {
            path: 'causecode',
            loadComponent: () => import('./components/codeMaintenance/causeCode/causeCode.component').then(m => m.CauseCode),
            children: [
              {
                path: '',
                redirectTo: 'causecodequery',
                pathMatch: 'full'
              },
              {
                path: 'causecodequery',
                loadComponent: () => import('./components/codeMaintenance/causeCode/causeCodeQuery/causeCodeQuery.component').then(m => m.CauseCodeQuery)
              },
              {
                path: 'causecodelist',
                loadComponent: () => import('./components/codeMaintenance/causeCode/causeCodeList/causeCodeList.component').then(m => m.CauseCodeList)
              },
              {
                path: 'causecodeformview',
                loadComponent: () => import('./components/codeMaintenance/causeCode/causeCodeFormView/causeCodeFormView.component').then(m => m.CauseCodeFormView)
              }
            ]
          },
          {
            path: 'commoditycode',
            loadComponent: () => import('./components/codeMaintenance/commodityCode/commodityCode.component').then(m => m.CommodityCode),
            children: [
              {
                path: '',
                redirectTo: 'commoditycodequery',
                pathMatch: 'full'
              },
              {
                path: 'commoditycodequery',
                loadComponent: () => import('./components/codeMaintenance/commodityCode/commodityCodeQuery/commodityCodeQuery.component').then(m => m.CommodityCodeQuery)
              },
              {
                path: 'commoditycodelist',
                loadComponent: () => import('./components/codeMaintenance/commodityCode/commodityCodeList/commodityCodeList.component').then(m => m.CommodityCodeList)
              },
              {
                path: 'commoditycodeformview',
                loadComponent: () => import('./components/codeMaintenance/commodityCode/commodityCodeFormView/commodityCodeFormView.component').then(m => m.CommodityCodeFormView)
              },
              {
                path: 'commoditycodeclausecoderelation',
                loadComponent: () => import('./components/codeMaintenance/commodityCode/commodityCodeClauseCodeRelation/commodityCodeClauseCodeRelation.component').then(m => m.CommodityCodeClauseCodeRelation)
              },
              {
                path: 'commoditycodeloginidrelation',
                loadComponent: () => import('./components/codeMaintenance/commodityCode/commodityCodeLoginIdRelation/commodityCodeLoginIdRelation.component').then(m => m.CommodityCodeLoginIdRelation)
              }
            ]
          },
          {
            path: 'complaintcode',
            loadComponent: () => import('./components/codeMaintenance/complaintCode/complaintCode.component').then(m => m.ComplaintCode),
            children: [
              {
                path: '',
                redirectTo: 'complaintcodequery',
                pathMatch: 'full'
              },
              {
                path: 'complaintcodequery',
                loadComponent: () => import('./components/codeMaintenance/complaintCode/complaintCodeQuery/complaintCodeQuery.component').then(m => m.ComplaintCodeQuery)
              },
              {
                path: 'complaintcodelist',
                loadComponent: () => import('./components/codeMaintenance/complaintCode/complaintCodeList/complaintCodeList.component').then(m => m.ComplaintCodeList)
              },
              {
                path: 'complaintcodeformview',
                loadComponent: () => import('./components/codeMaintenance/complaintCode/complaintCodeFormView/complaintCodeFormView.component').then(m => m.ComplaintCodeFormView)
              }
            ]
          },
          {
            path: 'criteriaclassification',
            loadComponent: () => import('./components/codeMaintenance/criteriaClassification/criteriaClassification.component').then(m => m.CriteriaClassification),
            children: [
              {
                path: '',
                redirectTo: 'criteriaclassificationquery',
                pathMatch: 'full'
              },
              {
                path: 'criteriaclassificationquery',
                loadComponent: () => import('./components/codeMaintenance/criteriaClassification/criteriaClassificationQuery/criteriaClassificationQuery.component').then(m => m.CriteriaClassificationQuery)
              },
              {
                path: 'criteriaclassificationlist',
                loadComponent: () => import('./components/codeMaintenance/criteriaClassification/criteriaClassificationList/criteriaClassificationList.component').then(m => m.CriteriaClassificationList)
              },
              {
                path: 'criteriaclassificationformview',
                loadComponent: () => import('./components/codeMaintenance/criteriaClassification/criteriaClassificationFormView/criteriaClassificationFormView.component').then(m => m.CriteriaClassificationFormView)
              }
            ]
          },
          {
            path: 'criteriastatus',
            loadComponent: () => import('./components/codeMaintenance/criteriaStatus/criteriaStatus.component').then(m => m.CriteriaStatus),
            children: [
              {
                path: '',
                redirectTo: 'criteriastatusquery',
                pathMatch: 'full'
              },
              {
                path: 'criteriastatusquery',
                loadComponent: () => import('./components/codeMaintenance/criteriaStatus/criteriaStatusQuery/criteriaStatusQuery.component').then(m => m.CriteriaStatusQuery)
              },
              {
                path: 'criteriastatuslist',
                loadComponent: () => import('./components/codeMaintenance/criteriaStatus/criteriaStatusList/criteriaStatusList.component').then(m => m.CriteriaStatusList)
              },
              {
                path: 'criteriastatusformview',
                loadComponent: () => import('./components/codeMaintenance/criteriaStatus/criteriaStatusFormView/criteriaStatusFormView.component').then(m => m.CriteriaStatusFormView)
              }
            ]
          },
          {
            path: 'customermaster',
            loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMaster.component').then(m => m.CustomerMaster),
            children: [
              {
                path: '',
                redirectTo: 'customermasterquery',
                pathMatch: 'full'
              },
              {
                path: 'customermasterquery',
                loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMasterQuery/customerMasterQuery.component').then(m => m.CustomerMasterQuery)
              },
              {
                path: 'customermasterlist',
                loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMasterList/customerMasterList.component').then(m => m.CustomerMasterList)
              },
              {
                path: 'customermastergeneral',
                loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMasterGeneral/customerMasterGeneral.component').then(m => m.CustomerMasterGeneral)
              },
              {
                path: 'customermasteraddress',
                loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMasterAddress/customerMasterAddress.component').then(m => m.CustomerMasterAddress)
              },
              {
                path: 'customermastercontact',
                loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMasterContact/customerMasterContact.component').then(m => m.CustomerMasterContact)
              },
              {
                path: 'customermasterpartnumber',
                loadComponent: () => import('./components/codeMaintenance/customerMaster/customerMasterPartNumber/customerMasterPartNumber.component').then(m => m.CustomerMasterPartNumber)
              }
            ]
          },
          {
            path: 'datasegment',
            loadComponent: () => import('./components/codeMaintenance/dataSegment/dataSegment.component').then(m => m.DataSegment),
            children: [
              {
                path: '',
                redirectTo: 'datasegmentquery',
                pathMatch: 'full'
              },
              {
                path: 'datasegmentquery',
                loadComponent: () => import('./components/codeMaintenance/dataSegment/dataSegmentQuery/dataSegmentQuery.component').then(m => m.DataSegmentQuery)
              },
              {
                path: 'datasegmentlist',
                loadComponent: () => import('./components/codeMaintenance/dataSegment/dataSegmentList/dataSegmentList.component').then(m => m.DataSegmentList)
              },
              {
                path: 'datasegmentdetail',
                loadComponent: () => import('./components/codeMaintenance/dataSegment/dataSegmentDetail/dataSegmentDetail.component').then(m => m.DataSegmentDetail)
              }
            ]
          },
          {
            path: 'defectlocation',
            loadComponent: () => import('./components/codeMaintenance/defectLocation/defectLocation.component').then(m => m.DefectLocation),
            children: [
              {
                path: '',
                redirectTo: 'defectlocationquery',
                pathMatch: 'full'
              },
              {
                path: 'defectlocationquery',
                loadComponent: () => import('./components/codeMaintenance/defectLocation/defectLocationQuery/defectLocationQuery.component').then(m => m.DefectLocationQuery)
              },
              {
                path: 'defectlocationlist',
                loadComponent: () => import('./components/codeMaintenance/defectLocation/defectLocationList/defectLocationList.component').then(m => m.DefectLocationList)
              },
              {
                path: 'defectlocationformview',
                loadComponent: () => import('./components/codeMaintenance/defectLocation/defectLocationFormView/defectLocationFormView.component').then(m => m.DefectLocationFormView)
              }
            ]
          },
          {
            path: 'designauthority',
            loadComponent: () => import('./components/codeMaintenance/designAuthority/designAuthority.component').then(m => m.DesignAuthority),
            children: [
              {
                path: '',
                redirectTo: 'designauthorityquery',
                pathMatch: 'full'
              },
              {
                path: 'designauthorityquery',
                loadComponent: () => import('./components/codeMaintenance/designAuthority/designAuthorityQuery/designAuthorityQuery.component').then(m => m.DesignAuthorityQuery)
              },
              {
                path: 'designauthoritylist',
                loadComponent: () => import('./components/codeMaintenance/designAuthority/designAuthorityList/designAuthorityList.component').then(m => m.DesignAuthorityList)
              },
              {
                path: 'designauthorityformview',
                loadComponent: () => import('./components/codeMaintenance/designAuthority/designAuthorityFormView/designAuthorityFormView.component').then(m => m.DesignAuthorityFormView)
              }
            ]
          },
          {
            path: 'endusepartmodel',
            loadComponent: () => import('./components/codeMaintenance/endUsePartModel/endUsePartModel.component').then(m => m.EndUsePartModel),
            children: [
              {
                path: '',
                redirectTo: 'endusepartmodelquery',
                pathMatch: 'full'
              },
              {
                path: 'endusepartmodelquery',
                loadComponent: () => import('./components/codeMaintenance/endUsePartModel/endUsePartModelQuery/endUsePartModelQuery.component').then(m => m.EndUsePartModelQuery)
              },
              {
                path: 'endusepartmodellist',
                loadComponent: () => import('./components/codeMaintenance/endUsePartModel/endUsePartModelList/endUsePartModelList.component').then(m => m.EndUsePartModelList)
              },
              {
                path: 'endusepartmodelformview',
                loadComponent: () => import('./components/codeMaintenance/endUsePartModel/endUsePartModelFormView/endUsePartModelFormView.component').then(m => m.EndUsePartModelFormView)
              }
            ]
          },
          {
            path: 'factorycode',
            loadComponent: () => import('./components/codeMaintenance/factoryCode/factoryCode.component').then(m => m.FactoryCode),
            children: [
              {
                path: '',
                redirectTo: 'factorycodequery',
                pathMatch: 'full'
              },
              {
                path: 'factorycodequery',
                loadComponent: () => import('./components/codeMaintenance/factoryCode/factoryCodeQuery/factoryCodeQuery.component').then(m => m.FactoryCodeQuery)
              },
              {
                path: 'factorycodelist',
                loadComponent: () => import('./components/codeMaintenance/factoryCode/factoryCodeList/factoryCodeList.component').then(m => m.FactoryCodeList)
              },
              {
                path: 'factorycodeformview',
                loadComponent: () => import('./components/codeMaintenance/factoryCode/factoryCodeFormView/factoryCodeFormView.component').then(m => m.FactoryCodeFormView)
              }
            ]
          },
          {
            path: 'findingcode',
            loadComponent: () => import('./components/codeMaintenance/findingCode/findingCode.component').then(m => m.FindingCode),
            children: [
              {
                path: '',
                redirectTo: 'findingcodequery',
                pathMatch: 'full'
              },
              {
                path: 'findingcodequery',
                loadComponent: () => import('./components/codeMaintenance/findingCode/findingCodeQuery/findingCodeQuery.component').then(m => m.FindingCodeQuery)
              },
              {
                path: 'findingcodelist',
                loadComponent: () => import('./components/codeMaintenance/findingCode/findingCodeList/findingCodeList.component').then(m => m.FindingCodeList)
              },
              {
                path: 'findingcodeformview',
                loadComponent: () => import('./components/codeMaintenance/findingCode/findingCodeFormView/findingCodeFormView.component').then(m => m.FindingCodeFormView)
              }
            ]
          },
          {
            path: 'fracasidentifier',
            loadComponent: () => import('./components/codeMaintenance/fracas/fracas.component').then(m => m.Fracas),
            children: [
              {
                path: '',
                redirectTo: 'fracasidentifierquery',
                pathMatch: 'full'
              },
              {
                path: 'fracasidentifierquery',
                loadComponent: () => import('./components/codeMaintenance/fracas/fracasQuery/fracasQuery.component').then(m => m.FracasQuery)
              },
              {
                path: 'fracasidentifierlist',
                loadComponent: () => import('./components/codeMaintenance/fracas/fracasList/fracasList.component').then(m => m.FracasList)
              },
              {
                path: 'fracasidentifierformview',
                loadComponent: () => import('./components/codeMaintenance/fracas/fracasFormView/fracasFormView.component').then(m => m.FracasFormView)
              }
            ]
          },
          {
            path: 'inspectionlevel',
            loadComponent: () => import('./components/codeMaintenance/inspectionLevel/inspectionLevel.component').then(m => m.InspectionLevel),
            children: [
              {
                path: '',
                redirectTo: 'inspectionlevellist',
                pathMatch: 'full'
              },
              {
                path: 'inspectionlevellist',
                loadComponent: () => import('./components/codeMaintenance/inspectionLevel/inspectionLevelList/inspectionLevelList.component').then(m => m.InspectionLevelList)
              },
              {
                path: 'inspectionlevelformview',
                loadComponent: () => import('./components/codeMaintenance/inspectionLevel/inspectionLevelFormView/inspectionLevelFormView.component').then(m => m.InspectionLevelFormView)
              }
            ]
          },
          {
            path: 'itemmaster',
            loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMaster.component').then(m => m.ItemMaster),
            children: [
              {
                path: '',
                redirectTo: 'itemmasterquery',
                pathMatch: 'full'
              },
              {
                path: 'itemmasterquery',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.component').then(m => m.ItemMasterQuery)
              },
              {
                path: 'itemmasterlist',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterList/itemMasterList.component').then(m => m.ItemMasterList)
              },
              {
                path: 'itemmasterpartnumber',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.component').then(m => m.ItemMasterPartNumber)
              },
              {
                path: 'itemmastercontrol',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterControl/itemMasterControl.component').then(m => m.ItemMasterControl)
              },
              {
                path: 'itemmasteralternateparts',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterAlternateParts/itemMasterAlternateParts.component').then(m => m.ItemMasterAlternateParts)
              },
              {
                path: 'itemmasterintegration',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterIntegration/itemMasterIntegration.component').then(m => m.ItemMasterIntegration)
              },
              {
                path: 'itemmasteropportunitycount',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterOpportunityCount/itemMasterOpportunityCount.component').then(m => m.ItemMasterOpportunityCount)
              },
              {
                path: 'itemmasterrelatedsegments',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterRelatedSegments/itemMasterRelatedSegments.component').then(m => m.ItemMasterRelatedSegments)
              },
              {
                path: 'itemmastersncontrol',
                loadComponent: () => import('./components/codeMaintenance/itemMaster/itemMasterSnControl/itemMasterSnControl.component').then(m => m.ItemMasterSnControl)
              }
            ]
          },
          {
            path: 'machinecode',
            loadComponent: () => import('./components/codeMaintenance/machineCode/machineCode.component').then(m => m.MachineCode),
            children: [
              {
                path: '',
                redirectTo: 'machinecodequery',
                pathMatch: 'full'
              },
              {
                path: 'machinecodequery',
                loadComponent: () => import('./components/codeMaintenance/machineCode/machineCodeQuery/machineCodeQuery.component').then(m => m.MachineCodeQuery)
              },
              {
                path: 'machinecodelist',
                loadComponent: () => import('./components/codeMaintenance/machineCode/machineCodeList/machineCodeList.component').then(m => m.MachineCodeList)
              },
              {
                path: 'machinecodeformview',
                loadComponent: () => import('./components/codeMaintenance/machineCode/machineCodeFormView/machineCodeFormView.component').then(m => m.MachineCodeFormView)
              }
            ]
          },
          {
            path: 'manufacturer',
            loadChildren: () => import("./components/codeMaintenance/manufacturer/manufacturer.route").then(m => m.ManufacturerRoute)
          },
          {
            path: 'partcriticalitycode',
            loadComponent: () => import('./components/codeMaintenance/partCriticalityCode/partCriticalityCode.component').then(m => m.PartCriticalityCode),
            children: [
              {
                path: '',
                redirectTo: 'partcriticalitycodequery',
                pathMatch: 'full'
              },
              {
                path: 'partcriticalitycodequery',
                loadComponent: () => import('./components/codeMaintenance/partCriticalityCode/partCriticalityCodeQuery/partCriticalityCodeQuery.component').then(m => m.PartCriticalityCodeQuery)
              },
              {
                path: 'partcriticalitycodelist',
                loadComponent: () => import('./components/codeMaintenance/partCriticalityCode/partCriticalityCodeList/partCriticalityCodeList.component').then(m => m.PartCriticalityCodeList)
              },
              {
                path: 'partcriticalitycodeformview',
                loadComponent: () => import('./components/codeMaintenance/partCriticalityCode/partCriticalityCodeFormView/partCriticalityCodeFormView.component').then(m => m.PartCriticalityCodeFormView)
              }
            ]
          },
          {
            path: 'partgroup',
            loadComponent: () => import('./components/codeMaintenance/partGroup/partGroup.component').then(m => m.PartGroup),
            children: [
              {
                path: '',
                redirectTo: 'partgroupquery',
                pathMatch: 'full'
              },
              {
                path: 'partgroupquery',
                loadComponent: () => import('./components/codeMaintenance/partGroup/partGroupQuery/partGroupQuery.component').then(m => m.PartGroupQuery)
              },
              {
                path: 'partgrouplist',
                loadComponent: () => import('./components/codeMaintenance/partGroup/partGroupList/partGroupList.component').then(m => m.PartGroupList)
              },
              {
                path: 'partgroupformview',
                loadComponent: () => import('./components/codeMaintenance/partGroup/partGroupFormView/partGroupFormView.component').then(m => m.PartGroupFormView)
              }
            ]
          },
          {
            path: 'processcode',
            loadComponent: () => import('./components/codeMaintenance/processCode/processCode.component').then(m => m.ProcessCode),
            children: [
              {
                path: '',
                redirectTo: 'processcodequery',
                pathMatch: 'full'
              },
              {
                path: 'processcodequery',
                loadComponent: () => import('./components/codeMaintenance/processCode/processCodeQuery/processCodeQuery.component').then(m => m.ProcessCodeQuery)
              },
              {
                path: 'processCodeList',
                loadComponent: () => import('./components/codeMaintenance/processCode/processCodeList/processCodeList.component').then(m => m.ProcessCodeList)
              },
              {
                path: 'processcodeformview',
                loadComponent: () => import('./components/codeMaintenance/processCode/processCodeFormView/processCodeFormView.component').then(m => m.ProcessCodeFormView)
              }
            ]
          },
          {
            path: 'productgroup',
            loadComponent: () => import('./components/codeMaintenance/productGroup/productGroup.component').then(m => m.ProductGroup),
            children: [
              {
                path: '',
                redirectTo: 'productgroupquery',
                pathMatch: 'full'
              },
              {
                path: 'productgroupquery',
                loadComponent: () => import('./components/codeMaintenance/productGroup/productGroupQuery/productGroupQuery.component').then(m => m.ProductGroupQuery)
              },
              {
                path: 'productgrouplist',
                loadComponent: () => import('./components/codeMaintenance/productGroup/productGroupList/productGroupList.component').then(m => m.ProductGroupList)
              },
              {
                path: 'productgroupformview',
                loadComponent: () => import('./components/codeMaintenance/productGroup/productGroupFormView/productGroupFormView.component').then(m => m.ProductGroupFormView)
              }
            ]
          },
          {
            path: 'productsubgroup',
            loadComponent: () => import('./components/codeMaintenance/productSubGroup/productSubgroup.component').then(m => m.ProductSubgroup),
            children: [
              {
                path: '',
                redirectTo: 'productsubgroupquery',
                pathMatch: 'full'
              },
              {
                path: 'productsubgroupquery',
                loadComponent: () => import('./components/codeMaintenance/productSubGroup/productSubgroupQuery/productSubgroupQuery.component').then(m => m.ProductSubgroupQuery)
              },
              {
                path: 'productsubgrouplist',
                loadComponent: () => import('./components/codeMaintenance/productSubGroup/productSubgroupList/productSubgroupList.component').then(m => m.ProductSubgroupList)
              },
              {
                path: 'productsubgroupformview',
                loadComponent: () => import('./components/codeMaintenance/productSubGroup/productSubgroupFormView/productSubgroupFormView.component').then(m => m.ProductSubgroupFormView)
              }
            ]
          },
          {
            path: 'project',
            loadComponent: () => import('./components/codeMaintenance/project/project.component').then(m => m.Project),
            children: [
              {
                path: '',
                redirectTo: 'projectquery',
                pathMatch: 'full'
              },
              {
                path: 'projectquery',
                loadComponent: () => import('./components/codeMaintenance/project/projectQuery/projectQuery.component').then(m => m.ProjectQuery)
              },
              {
                path: 'projectlist',
                loadComponent: () => import('./components/codeMaintenance/project/projectList/projectList.component').then(m => m.ProjectList)
              },
              {
                path: 'projectformview',
                loadComponent: () => import('./components/codeMaintenance/project/projectFormView/projectFormView.component').then(m => m.ProjectFormView)
              }
            ]
          },
          {
            path: 'programcode',
            loadComponent: () => import('./components/codeMaintenance/programCode/programCode.component').then(m => m.ProgramCode),
            children: [
              {
                path: '',
                redirectTo: 'programcodequery',
                pathMatch: 'full'
              },
              {
                path: 'programcodequery',
                loadComponent: () => import('./components/codeMaintenance/programCode/programCodeQuery/programCodeQuery.component').then(m => m.ProgramCodeQuery)
              },
              {
                path: 'programcodelist',
                loadComponent: () => import('./components/codeMaintenance/programCode/programCodeList/programCodeList.component').then(m => m.ProgramCodeList)
              },
              {
                path: 'programcodeformview',
                loadComponent: () => import('./components/codeMaintenance/programCode/programCodeFormView/programCodeFormView.component').then(m => m.ProgramCodeFormView)
              }
            ]
          },
          {
            path: 'recordlock',
            loadComponent: () => import('./components/codeMaintenance/recordlock/recordLock.component').then(m => m.RecordLock),
            children: [
              {
                path: '',
                redirectTo: 'recordlockquery',
                pathMatch: 'full'
              },
              {
                path: 'recordlockquery',
                loadComponent: () => import('./components/codeMaintenance/recordlock/recordLockQuery/recordLockQuery.component').then(m => m.RecordLockQuery)
              },
              {
                path: 'recordlocklist',
                loadComponent: () => import('./components/codeMaintenance/recordlock/recordLockList/recordLockList.component').then(m => m.RecordLockList)
              },
              {
                path: 'recordlockformview',
                loadComponent: () => import('./components/codeMaintenance/recordlock/recordLockFormView/recordLockFormView.component').then(m => m.RecordLockFormView)
              }
            ]
          },
          {
            path: 'repairorder',
            loadComponent: () => import('./components/codeMaintenance/repairOrder/repairOrder.component').then(m => m.RepairOrder),
            children: [
              {
                path: '',
                redirectTo: 'repairorderquery',
                pathMatch: 'full'
              },
              {
                path: 'repairorderquery',
                loadComponent: () => import('./components/codeMaintenance/repairOrder/repairOrderQuery/repairOrderQuery.component').then(m => m.RepairOrderQuery)
              },
              {
                path: 'repairorderlist',
                loadComponent: () => import('./components/codeMaintenance/repairOrder/repairOrderList/repairOrderList.component').then(m => m.RepairOrderList)
              },
              {
                path: 'repairorderformview',
                loadComponent: () => import('./components/codeMaintenance/repairOrder/repairOrderFormView/repairOrderFormView.component').then(m => m.RepairOrderFormView)
              },
              {
                path: 'repairorderworkorders',
                loadComponent: () => import('./components/codeMaintenance/repairOrder/repairOrderWorkOrders/repairOrderWorkOrders.component').then(m => m.RepairOrderWorkOrders)
              }
            ]
          },
          {
            path: 'specificinstruction',
            loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstruction.component').then(m => m.SpecificInstructionComponent),
            children: [
              {
                path: '',
                redirectTo: 'specificinstructionquery',
                pathMatch: 'full'
              },
              {
                path: 'specificinstructiondetails',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionDetails/specificInstructionDetails.component').then(m => m.SpecificInstructionDetailsComponent)
              },
              {
                path: 'specificinstructionquery',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionQuery/specificInstructionQuery.component').then(m => m.SpecificInstructionQueryComponent)
              },
              {
                path: 'specificinstructionlist',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionList/specificInstructionList.component').then(m => m.SpecificInstructionListComponent)
              },
              {
                path: 'specificinstructionapprovals',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionApprovals/specificInstructionApprovals.component').then(m => m.SpecificInstructionApprovalsComponent)
              }
            ]
          },
          {
            path: 'standardtext',
            loadComponent: () => import('./components/codeMaintenance/standardText/standardText.component').then(m => m.StandardText),
            children: [
              {
                path: '',
                redirectTo: 'standardtextquery',
                pathMatch: 'full'
              },
              {
                path: 'standardtextquery',
                loadComponent: () => import('./components/codeMaintenance/standardText/standardTextQuery/standardTextQuery.component').then(m => m.StandardTextQuery)
              },
              {
                path: 'standardtextlist',
                loadComponent: () => import('./components/codeMaintenance/standardText/standardTextList/standardTextList.component').then(m => m.StandardTextList)
              },
              {
                path: 'standardtextformview',
                loadComponent: () => import('./components/codeMaintenance/standardText/standardTextFormView/standardTextFormView.component').then(m => m.StandardTextFormView)
              }
            ]
          },
          {
            path: 'correctiveactioncode',
            loadComponent: () => import('./components/codeMaintenance/correctiveActionCode/correctiveActionCode.component').then(m => m.CorrectiveActionCode),
            children: [
              {
                path: '',
                redirectTo: 'correctiveactioncodequery',
                pathMatch: 'full'
              },
              {
                path: 'correctiveactioncodequery',
                loadComponent: () => import('./components/codeMaintenance/correctiveActionCode/correctiveActionCodeQuery/correctiveActionCodeQuery.component').then(m => m.CorrectiveActionCodeQuery)
              },
              {
                path: 'correctiveactioncodelist',
                loadComponent: () => import('./components/codeMaintenance/correctiveActionCode/correctiveActionCodeList/correctiveActionCodeList.component').then(m => m.CorrectiveActionCodeList)
              },
              {
                path: 'correctiveactioncodeformview',
                loadComponent: () => import('./components/codeMaintenance/correctiveActionCode/correctiveActionCodeFormView/correctiveActionCodeFormView.component').then(m => m.CorrectiveActionCodeFormView)
              }
            ]
          },
          {
            path: 'intervaltype',
            loadComponent: () => import('./components/codeMaintenance/intervalType/intervalType.component').then(m => m.IntervalType),
            children: [
              {
                path: '',
                redirectTo: 'intervaltypequery',
                pathMatch: 'full'
              },
              {
                path: 'intervaltypequery',
                loadComponent: () => import('./components/codeMaintenance/intervalType/intervalTypeQuery/intervalTypeQuery.component').then(m => m.IntervalTypeQuery)
              },
              {
                path: 'intervaltypelist',
                loadComponent: () => import('./components/codeMaintenance/intervalType/intervalTypeList/intervalTypeList.component').then(m => m.IntervalTypeList)
              },
              {
                path: 'intervaltypeformview',
                loadComponent: () => import('./components/codeMaintenance/intervalType/intervalTypeFormView/intervalTypeFormView.component').then(m => m.IntervalTypeFormView)
              }
            ]
          },
          {
            path: 'locationcode',
            loadComponent: () => import('./components/codeMaintenance/locationCode/locationCode.component').then(m => m.LocationCode),
            children: [
              {
                path: '',
                redirectTo: 'locationcodequery',
                pathMatch: 'full'
              },
              {
                path: 'locationcodequery',
                loadComponent: () => import('./components/codeMaintenance/locationCode/locationCodeQuery/locationCodeQuery.component').then(m => m.LocationCodeQuery)
              },
              {
                path: 'locationcodelist',
                loadComponent: () => import('./components/codeMaintenance/locationCode/locationCodeList/locationCodeList.component').then(m => m.LocationCodeList)
              },
              {
                path: 'locationcodeformview',
                loadComponent: () => import('./components/codeMaintenance/locationCode/locationCodeFormView/locationCodeFormView.component').then(m => m.LocationCodeFormView)
              }
            ]
          },
          {
            path: 'mdcategorycode',
            loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCode.component').then(m => m.MDCategoryCode),
            children: [
              {
                path: '',
                redirectTo: 'mdcategorycodequery',
                pathMatch: 'full'
              },
              {
                path: 'mdcategorycodequery',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeQuery/mdCategoryCodeQuery.component').then(m => m.MDCategoryCodeQuery)
              },
              {
                path: 'mdcategorycodelist',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeList/mdCategoryCodeList.component').then(m => m.MDCategoryCodeList)
              },
              {
                path: 'mdcategorycodeformview',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeFormView/mdCategoryCodeFormView.component').then(m => m.MDCategoryCodeFormView)
              }
            ]
          },
          {
            path: 'procedurecode',
            loadComponent: () => import('./components/codeMaintenance/procedureCode/procedureCode.component').then(m => m.ProcedureCode),
            children: [
              {
                path: '',
                redirectTo: 'procedurecodequery',
                pathMatch: 'full'
              },
              {
                path: 'procedurecodequery',
                loadComponent: () => import('./components/codeMaintenance/procedureCode/procedureCodeQuery/procedureCodeQuery.component').then(m => m.ProcedureCodeQuery)
              },
              {
                path: 'procedurecodelist',
                loadComponent: () => import('./components/codeMaintenance/procedureCode/procedureCodeList/procedureCodeList.component').then(m => m.ProcedureCodeList)
              },
              {
                path: 'procedurecodeformview',
                loadComponent: () => import('./components/codeMaintenance/procedureCode/procedureCodeFormView/procedureCodeFormView.component').then(m => m.ProcedureCodeFormView)
              }
            ]
          },
          {
            path: 'repair',
            loadComponent: () => import('./components/codeMaintenance/repair/repair.component').then(m => m.Repair),
            children: [
              {
                path: '',
                redirectTo: 'repairquery',
                pathMatch: 'full'
              },
              {
                path: 'repairquery',
                loadComponent: () => import('./components/codeMaintenance/repair/repairQuery/repairQuery.component').then(m => m.RepairQuery)
              },
              {
                path: 'repairlist',
                loadComponent: () => import('./components/codeMaintenance/repair/repairList/repairList.component').then(m => m.RepairList)
              },
              {
                path: 'repairformview',
                loadComponent: () => import('./components/codeMaintenance/repair/repairFormView/repairFormView.component').then(m => m.RepairFormView)
              }
            ]
          },
          {
            path: 'stockroom',
            loadComponent: () => import('./components/codeMaintenance/stockRoom/stockroom.component').then(m => m.Stockroom),
            children: [
              {
                path: '',
                redirectTo: 'stockroomquery',
                pathMatch: 'full'
              },
              {
                path: 'stockroomquery',
                loadComponent: () => import('./components/codeMaintenance/stockRoom/stockRoomQuery/stockroomQuery.component').then(m => m.StockroomQuery)
              },
              {
                path: 'stockroomlist',
                loadComponent: () => import('./components/codeMaintenance/stockRoom/stockRoomList/stockroomList.component').then(m => m.StockroomList)
              },
              {
                path: 'stockroomformview',
                loadComponent: () => import('./components/codeMaintenance/stockRoom/stockRoomFormView/stockroomFormView.component').then(m => m.StockroomFormView)
              }
            ]
          },
          {
            path: 'stockroomlocation',
            loadComponent: () => import('./components/codeMaintenance/stockRoomLocation/stockRoomLocation.component').then(m => m.StockRoomLocation),
            children: [
              {
                path: '',
                redirectTo: 'stockroomlocationquery',
                pathMatch: 'full'
              },
              {
                path: 'stockroomlocationquery',
                loadComponent: () => import('./components/codeMaintenance/stockRoomLocation/stockRoomLocationQuery/stockRoomLocationQuery.component').then(m => m.StockRoomLocationQuery)
              },
              {
                path: 'stockroomlocationlist',
                loadComponent: () => import('./components/codeMaintenance/stockRoomLocation/stockRoomLocationList/stockRoomLocationList.component').then(m => m.StockRoomLocationList)
              },
              {
                path: 'stockroomlocationformview',
                loadComponent: () => import('./components/codeMaintenance/stockRoomLocation/stockRoomLocationFormView/stockRoomLocationFormView.component').then(m => m.StockRoomLocationFormView)
              }
            ]
          },
          {
            path: 'taskcode',
            loadComponent: () => import('./components/codeMaintenance/taskCode/taskCode.component').then(m => m.TaskCode),
            children: [
              {
                path: '',
                redirectTo: 'taskcodequery',
                pathMatch: 'full'
              },
              {
                path: 'taskcodequery',
                loadComponent: () => import('./components/codeMaintenance/taskCode/taskCodeQuery/taskCodeQuery.component').then(m => m.TaskCodeQuery)
              },
              {
                path: 'taskcodelist',
                loadComponent: () => import('./components/codeMaintenance/taskCode/taskCodeList/taskCodeList.component').then(m => m.TaskCodeList)
              },
              {
                path: 'taskcodeformview',
                loadComponent: () => import('./components/codeMaintenance/taskCode/taskCodeFormView/taskCodeFormView.component').then(m => m.TaskCodeFormView)
              }
            ]
          },
          {
            path: 'countrycode',
            loadComponent: () => import('./components/codeMaintenance/countryCode/countryCode.component').then(m => m.CountryCode),
            children: [
              {
                path: '',
                redirectTo: 'countrycodequery',
                pathMatch: 'full'
              },
              {
                path: 'countrycodequery',
                loadComponent: () => import('./components/codeMaintenance/countryCode/countryCodeQuery/countryCodeQuery.component').then(m => m.CountryCodeQuery)
              },
              {
                path: 'countrycodelist',
                loadComponent: () => import('./components/codeMaintenance/countryCode/countryCodeList/countryCodeList.component').then(m => m.CountryCodeList)
              },
              {
                path: 'countrycodeformview',
                loadComponent: () => import('./components/codeMaintenance/countryCode/countryCodeFormView/countryCodeFormView.component').then(m => m.CountryCodeFormView)
              }
            ]
          },
          {
            path: 'department',
            loadComponent: () => import('./components/codeMaintenance/department/department.component').then(m => m.Department),
            children: [
              {
                path: '',
                redirectTo: 'departmentquery',
                pathMatch: 'full'
              },
              {
                path: 'departmentquery',
                loadComponent: () => import('./components/codeMaintenance/department/departmentQuery/departmentQuery.component').then(m => m.DepartmentQuery)
              },
              {
                path: 'departmentlist',
                loadComponent: () => import('./components/codeMaintenance/department/departmentList/departmentList.component').then(m => m.DepartmentList)
              },
              {
                path: 'departmentformview',
                loadComponent: () => import('./components/codeMaintenance/department/departmentFormView/departmentFormView.component').then(m => m.DepartmentFormView)
              }
            ]
          },
          {
            path: 'exportclassification',
            loadComponent: () => import('./components/codeMaintenance/exportClassification/exportClassification.component').then(m => m.ExportClassification),
            children: [
              {
                path: '',
                redirectTo: 'exportclassificationquery',
                pathMatch: 'full'
              },
              {
                path: 'exportclassificationquery',
                loadComponent: () => import('./components/codeMaintenance/exportClassification/exportClassificationQuery/exportClassificationQuery.component').then(m => m.ExportClassificationQuery)
              },
              {
                path: 'exportclassificationlist',
                loadComponent: () => import('./components/codeMaintenance/exportClassification/exportClassificationList/exportClassificationList.component').then(m => m.ExportClassificationList)
              },
              {
                path: 'exportclassificationformview',
                loadComponent: () => import('./components/codeMaintenance/exportClassification/exportClassificationFormView/exportClassificationFormView.component').then(m => m.ExportClassificationFormView)
              }
            ]
          },
          {
            path: 'exportlicense',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicense.component').then(m => m.ExportLicense),
            children: [
              {
                path: '',
                redirectTo: 'exportlicensequery',
                pathMatch: 'full'
              },
              {
                path: 'exportlicensequery',
                loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseQuery/exportLicenseQuery.component').then(m => m.ExportLicenseQuery)
              },
              {
                path: 'exportlicenselist',
                loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseList)
              },
              {
                path: 'exportlicenseformview',
                loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseFormView/exportLicenseFormView.component').then(m => m.ExportLicenseFormView)
              },
              {
                path: 'exportlicensepartnumberrel',
                loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicensePartNumberRel/exportLicensePartNumberRel.component').then(m => m.ExportLicensePartNumberRel)
              },
              {
                path: 'exportlicenseloginidrel',
                loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseLoginIdRel/exportLicenseLoginIdRel.component').then(m => m.ExportLicenseLoginIdRel)
              },
              {
                path: 'exportlicensecountrycoderel',
                loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.component').then(m => m.ExportLicenseCountryCodeRel)
              }
            ]
          },
          {
            path: 'subscriptionidentifier',
            loadComponent: () => import('./components/codeMaintenance/subscriptionIdentifier/subscriptionIdentifier.component').then(m => m.SubscriptionIdentifier),
            children: [
              {
                path: '',
                redirectTo: 'subscriptionidentifierquery',
                pathMatch: 'full'
              },
              {
                path: 'subscriptionidentifierquery',
                loadComponent: () => import('./components/codeMaintenance/subscriptionIdentifier/subscriptionIdentifierQuery/subscriptionIdentifierQuery.component').then(m => m.SubscriptionIdentifierQuery)
              },
              {
                path: 'subscriptionidentifierlist',
                loadComponent: () => import('./components/codeMaintenance/subscriptionIdentifier/subscriptionIdentifierList/subscriptionIdentifierList.component').then(m => m.SubscriptionIdentifierList)
              },
              {
                path: 'subscriptionidentifierformview',
                loadComponent: () => import('./components/codeMaintenance/subscriptionIdentifier/subscriptionIdentifierFormView/subscriptionIdentifierFormView.component').then(m => m.SubscriptionIdentifierFormView)
              }
            ]
          },
          {
            path: 'titleoccupation',
            loadComponent: () => import('./components/codeMaintenance/titleOccupation/titleOccupation.component').then(m => m.TitleOccupation),
            children: [
              {
                path: '',
                redirectTo: 'titleoccupationquery',
                pathMatch: 'full'
              },
              {
                path: 'titleoccupationquery',
                loadComponent: () => import('./components/codeMaintenance/titleOccupation/titleOccupationQuery/titleOccupationQuery.component').then(m => m.TitleOccupationQuery)
              },
              {
                path: 'titleoccupationlist',
                loadComponent: () => import('./components/codeMaintenance/titleOccupation/titleOccupationList/titleOccupationList.component').then(m => m.TitleOccupationList)
              },
              {
                path: 'titleoccupationdetails',
                loadComponent: () => import('./components/codeMaintenance/titleOccupation/titleOccupationDetails/titleOccupationDetails.component').then(m => m.TitleOccupationDetails)
              }
            ]
          },
          {
            path: 'workordertype',
            loadComponent: () => import('./components/codeMaintenance/workOrderType/workOrderType.component').then(m => m.WorkOrderType),
            children: [
              {
                path: '',
                redirectTo: 'workordertypequery',
                pathMatch: 'full'
              },
              {
                path: 'workordertypequery',
                loadComponent: () => import('./components/codeMaintenance/workOrderType/workOrderTypeQuery/workOrderTypeQuery.component').then(m => m.WorkOrderTypeQuery)
              },
              {
                path: 'workordertypelist',
                loadComponent: () => import('./components/codeMaintenance/workOrderType/workOrderTypeList/workOrderTypeList.component').then(m => m.WorkOrderTypeList)
              },
              {
                path: 'workordertypeformview',
                loadComponent: () => import('./components/codeMaintenance/workOrderType/workOrderTypeFormView/workOrderTypeFormView.component').then(m => m.WorkOrderTypeFormView)
              }
            ]
          },
          {
            path: 'warehouse',
            loadComponent: () => import('./components/codeMaintenance/warehouse/warehouse.component').then(m => m.Warehouse),
            children: [
              {
                path: '',
                redirectTo: 'warehousequery',
                pathMatch: 'full'
              },
              {
                path: 'warehousequery',
                loadComponent: () => import('./components/codeMaintenance/warehouse/warehouseQuery/warehouseQuery.component').then(m => m.WarehouseQuery)
              },
              {
                path: 'warehouselist',
                loadComponent: () => import('./components/codeMaintenance/warehouse/warehouseList/warehouseList.component').then(m => m.WarehouseList)
              },
              {
                path: 'warehouseformview',
                loadComponent: () => import('./components/codeMaintenance/warehouse/warehouseFormView/warehouseFormView.component').then(m => m.WarehouseFormView)
              },
              {
                path: 'warehousepartnumber',
                loadComponent: () => import('./components/codeMaintenance/warehouse/warehousePartNumber/warehousePartNumber.component').then(m => m.WarehousePartNumber)
              }
            ]
          },
          {
            path: 'workcenter',
            loadComponent: () => import('./components/codeMaintenance/workCenter/workCenter.component').then(m => m.WorkCenter),
            children: [
              {
                path: '',
                redirectTo: 'workcenterquery',
                pathMatch: 'full'
              },
              {
                path: 'workcenterquery',
                loadComponent: () => import('./components/codeMaintenance/workCenter/workCenterQuery/workCenterQuery.component').then(m => m.WorkCenterQuery)
              },
              {
                path: 'workcenterlist',
                loadComponent: () => import('./components/codeMaintenance/workCenter/workCenterList/workCenterList.component').then(m => m.WorkCenterList)
              },
              {
                path: 'workcenterformview',
                loadComponent: () => import('./components/codeMaintenance/workCenter/workCenterFormView/workCenterFormView.component').then(m => m.WorkCenterFormView)
              }
            ]
          },
          {
            path: 'workshift',
            loadComponent: () => import('./components/codeMaintenance/workShift/workShift.component').then(m => m.WorkShift),
            children: [
              {
                path: '',
                redirectTo: 'workshiftquery',
                pathMatch: 'full'
              },
              {
                path: 'workshiftquery',
                loadComponent: () => import('./components/codeMaintenance/workShift/workShiftQuery/workShiftQuery.component').then(m => m.WorkShiftQuery)
              },
              {
                path: 'workshiftlist',
                loadComponent: () => import('./components/codeMaintenance/workShift/workShiftList/workShiftList.component').then(m => m.WorkShiftList)
              },
              {
                path: 'workshiftformview',
                loadComponent: () => import('./components/codeMaintenance/workShift/workShiftFormView/workShiftFormView.component').then(m => m.WorkShiftFormView)
              }
            ]
          },
          // CH Administration Code Maintenance modules
          {
            path: 'sourcecode',
            loadComponent: () => import('./components/codeMaintenance/sourceCode/sourceCode.component').then(m => m.SourceCode),
            children: [
              {
                path: '',
                redirectTo: 'sourcecodequery',
                pathMatch: 'full'
              },
              {
                path: 'sourcecodequery',
                loadComponent: () => import('./components/codeMaintenance/sourceCode/sourceCodeQuery/sourceCodeQuery.component').then(m => m.SourceCodeQuery)
              },
              {
                path: 'sourcecodelist',
                loadComponent: () => import('./components/codeMaintenance/sourceCode/sourceCodeList/sourceCodeList.component').then(m => m.SourceCodeList)
              },
              {
                path: 'sourcecodeformview',
                loadComponent: () => import('./components/codeMaintenance/sourceCode/sourceCodeFormView/sourceCodeFormView.component').then(m => m.SourceCodeFormView)
              }
            ]
          },
          {
            path: 'customertype',
            loadComponent: () => import('./components/codeMaintenance/customerType/customerType.component').then(m => m.CustomerType),
            children: [
              {
                path: '',
                redirectTo: 'customertypequery',
                pathMatch: 'full'
              },
              {
                path: 'customertypequery',
                loadComponent: () => import('./components/codeMaintenance/customerType/customerTypeQuery/customerTypeQuery.component').then(m => m.CustomerTypeQuery)
              },
              {
                path: 'customertypelist',
                loadComponent: () => import('./components/codeMaintenance/customerType/customerTypeList/customerTypeList.component').then(m => m.CustomerTypeList)
              },
              {
                path: 'customertypeformview',
                loadComponent: () => import('./components/codeMaintenance/customerType/customerTypeFormView/customerTypeFormView.component').then(m => m.CustomerTypeFormView)
              }
            ]
          },
          {
            path: 'environment',
            loadComponent: () => import('./components/codeMaintenance/environment/environment.component').then(m => m.Environment),
            children: [
              {
                path: '',
                redirectTo: 'environmentquery',
                pathMatch: 'full'
              },
              {
                path: 'environmentquery',
                loadComponent: () => import('./components/codeMaintenance/environment/environmentQuery/environmentQuery.component').then(m => m.EnvironmentQuery)
              },
              {
                path: 'environmentlist',
                loadComponent: () => import('./components/codeMaintenance/environment/environmentList/environmentList.component').then(m => m.EnvironmentList)
              },
              {
                path: 'environmentformview',
                loadComponent: () => import('./components/codeMaintenance/environment/environmentFormView/environmentFormView.component').then(m => m.EnvironmentFormView)
              }
            ]
          },
          {
            path: 'eventlocation',
            loadComponent: () => import('./components/codeMaintenance/eventLocation/eventLocation.component').then(m => m.EventLocation),
            children: [
              {
                path: '',
                redirectTo: 'eventlocationquery',
                pathMatch: 'full'
              },
              {
                path: 'eventlocationquery',
                loadComponent: () => import('./components/codeMaintenance/eventLocation/eventLocationQuery/eventLocationQuery.component').then(m => m.EventLocationQuery)
              },
              {
                path: 'eventlocationlist',
                loadComponent: () => import('./components/codeMaintenance/eventLocation/eventLocationList/eventLocationList.component').then(m => m.EventLocationList)
              },
              {
                path: 'eventlocationformview',
                loadComponent: () => import('./components/codeMaintenance/eventLocation/eventLocationFormView/eventLocationFormView.component').then(m => m.EventLocationFormView)
              }
            ]
          },
          {
            path: 'federalsupplyclassification',
            loadComponent: () => import('./components/codeMaintenance/federalSupplyClassification/federalSupplyClassification.component').then(m => m.FederalSupplyClassification),
            children: [
              {
                path: '',
                redirectTo: 'federalsupplyclassificationquery',
                pathMatch: 'full'
              },
              {
                path: 'federalsupplyclassificationquery',
                loadComponent: () => import('./components/codeMaintenance/federalSupplyClassification/federalSupplyClassificationQuery/federalSupplyClassificationQuery.component').then(m => m.FederalSupplyClassificationQuery)
              },
              {
                path: 'federalsupplyclassificationlist',
                loadComponent: () => import('./components/codeMaintenance/federalSupplyClassification/federalSupplyClassificationList/federalSupplyClassificationList.component').then(m => m.FederalSupplyClassificationList)
              },
              {
                path: 'federalsupplyclassificationformview',
                loadComponent: () => import('./components/codeMaintenance/federalSupplyClassification/federalSupplyClassificationFormView/federalSupplyClassificationFormView.component').then(m => m.FederalSupplyClassificationFormView)
              }
            ]
          },
          {
            path: 'federalsupplycode',
            loadComponent: () => import('./components/codeMaintenance/federalSupplyCode/federalSupplyCode.component').then(m => m.FederalSupplyCode),
            children: [
              {
                path: '',
                redirectTo: 'federalsupplycodequery',
                pathMatch: 'full'
              },
              {
                path: 'federalsupplycodequery',
                loadComponent: () => import('./components/codeMaintenance/federalSupplyCode/federalSupplyCodeQuery/federalSupplyCodeQuery.component').then(m => m.FederalSupplyCodeQuery)
              },
              {
                path: 'federalsupplycodelist',
                loadComponent: () => import('./components/codeMaintenance/federalSupplyCode/federalSupplyCodeList/federalSupplyCodeList.component').then(m => m.FederalSupplyCodeList)
              },
              {
                path: 'federalsupplycodeformview',
                loadComponent: () => import('./components/codeMaintenance/federalSupplyCode/federalSupplyCodeFormView/federalSupplyCodeFormView.component').then(m => m.FederalSupplyCodeFormView)
              }
            ]
          },
          {
            path: 'industrialsecurityclassification',
            loadComponent: () => import('./components/codeMaintenance/industrialSecurityClassification/industrialSecurityClassification.component').then(m => m.IndustrialSecurityClassification),
            children: [
              {
                path: '',
                redirectTo: 'industrialsecurityclassificationquery',
                pathMatch: 'full'
              },
              {
                path: 'industrialsecurityclassificationquery',
                loadComponent: () => import('./components/codeMaintenance/industrialSecurityClassification/industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.component').then(m => m.IndustrialSecurityClassificationQuery)
              },
              {
                path: 'industrialsecurityclassificationlist',
                loadComponent: () => import('./components/codeMaintenance/industrialSecurityClassification/industrialSecurityClassificationList/industrialSecurityClassificationList.component').then(m => m.IndustrialSecurityClassificationList)
              },
              {
                path: 'industrialsecurityclassificationformview',
                loadComponent: () => import('./components/codeMaintenance/industrialSecurityClassification/industrialSecurityClassificationFormView/industrialSecurityClassificationFormView.component').then(m => m.IndustrialSecurityClassificationFormView)
              }
            ]
          },
          {
            path: 'manufacturersite',
            loadComponent: () => import('./components/codeMaintenance/manufacturerSite/manufacturerSite.component').then(m => m.ManufacturerSite),
            children: [
              {
                path: '',
                redirectTo: 'manufacturersitequery',
                pathMatch: 'full'
              },
              {
                path: 'manufacturersitequery',
                loadComponent: () => import('./components/codeMaintenance/manufacturerSite/manufacturerSiteQuery/manufacturerSiteQuery.component').then(m => m.ManufacturerSiteQuery)
              },
              {
                path: 'manufacturersitelist',
                loadComponent: () => import('./components/codeMaintenance/manufacturerSite/manufacturerSiteList/manufacturerSiteList.component').then(m => m.ManufacturerSiteList)
              },
              {
                path: 'manufacturersiteformview',
                loadComponent: () => import('./components/codeMaintenance/manufacturerSite/manufacturerSiteFormView/manufacturerSiteFormView.component').then(m => m.ManufacturerSiteFormView)
              }
            ]
          },
          {
            path: 'costworktype',
            loadComponent: () => import('./components/codeMaintenance/costWorkType/costWorkType.component').then(m => m.CostWorkType),
            children: [
              {
                path: '',
                redirectTo: 'costworktypequery',
                pathMatch: 'full'
              },
              {
                path: 'costworktypequery',
                loadComponent: () => import('./components/codeMaintenance/costWorkType/costWorkTypeQuery/costWorkTypeQuery.component').then(m => m.CostWorkTypeQuery)
              },
              {
                path: 'costworktypelist',
                loadComponent: () => import('./components/codeMaintenance/costWorkType/costWorkTypeList/costWorkTypeList.component').then(m => m.CostWorkTypeList)
              },
              {
                path: 'costworktypeformview',
                loadComponent: () => import('./components/codeMaintenance/costWorkType/costWorkTypeFormView/costWorkTypeFormView.component').then(m => m.CostWorkTypeFormView)
              }
            ]
          },
          {
            path: "samplemethod",
            loadComponent: () => import("./components/codeMaintenance/sampleMethod/sampleMethod.component").then(m => m.SampleMethod),
            children: [
              {
                path: "",
                redirectTo: "samplemethodlist",
                pathMatch: "full"
              },
              {
                path: "samplemethodlist",
                loadComponent: () => import("./components/codeMaintenance/sampleMethod/sampleMethodList/sampleMethodList.component").then(m => m.SampleMethodList)
              },
              {
                path: "samplemethodformview",
                loadComponent: () => import("./components/codeMaintenance/sampleMethod/sampleMethodFormView/sampleMethodFormView.component").then(m => m.SampleMethodFormView)
              }
            ]
          },
          {
            path: "samplemethodtosamplesize",
            loadComponent: () => import("./components/codeMaintenance/sampleMethodToSampleSize/sampleMethodToSampleSize.component").then(m => m.SampleMethodToSampleSize),
            children: [
              {
                path: "",
                redirectTo: "samplemethodtosamplesizequery",
                pathMatch: "full"
              },
              {
                path: "samplemethodtosamplesizequery",
                loadComponent: () => import("./components/codeMaintenance/sampleMethodToSampleSize/sampleMethodToSampleSizeQuery/sampleMethodToSampleSizeQuery.component").then(m => m.SampleMethodToSampleSizeQuery)
              },
              {
                path: "samplemethodtosamplesizelist",
                loadComponent: () => import("./components/codeMaintenance/sampleMethodToSampleSize/sampleMethodToSampleSizeList/sampleMethodToSampleSizeList.component").then(m => m.SampleMethodToSampleSizeList)
              },
              {
                path: "samplemethodtosamplesizeformview",
                loadComponent: () => import("./components/codeMaintenance/sampleMethodToSampleSize/sampleMethodToSampleSizeFormView/sampleMethodToSampleSizeFormView.component").then(m => m.SampleMethodToSampleSizeFormView)
              }
            ]
          },
          {
            path: "sampleadjust",
            loadComponent: () => import("./components/codeMaintenance/sampleAdjust/sampleAdjust.component").then(m => m.SampleAdjust),
            children: [
              {
                path: "",
                redirectTo: "sampleadjustquery",
                pathMatch: "full"
              },
              {
                path: "sampleadjustquery",
                loadComponent: () => import("./components/codeMaintenance/sampleAdjust/sampleAdjustQuery/sampleAdjustQuery.component").then(m => m.SampleAdjustQuery)
              },
              {
                path: "sampleadjustlist",
                loadComponent: () => import("./components/codeMaintenance/sampleAdjust/sampleAdjustList/sampleAdjustList.component").then(m => m.SampleAdjustList)
              },
              {
                path: "sampleadjustformview",
                loadComponent: () => import("./components/codeMaintenance/sampleAdjust/sampleAdjustFormView/sampleAdjustFormView.component").then(m => m.SampleAdjustFormView)
              }
            ]
          },
          {
            path: "popupcodesetup",
            loadComponent: () => import("./components/codeMaintenance/popupCodeSetup/popupCodeSetup.component").then(m => m.PopupCodeSetup)
          }
        ]
      },
      
      // Approval Group - Standalone route accessed via /app/approvalgroup/
      {
        path: 'approvalgroup',
        loadComponent: () => import('./components/codeMaintenance/approvalGroup/approvalGroup.component').then(m => m.ApprovalGroupComponent),
        children: [
          {
            path: '',
            redirectTo: 'approvalgroupquery',
            pathMatch: 'full'
          },
          {
            path: 'approvalgroupquery',
            loadComponent: () => import('./components/codeMaintenance/approvalGroup/approvalGroupQuery/approvalGroupQuery.component').then(m => m.ApprovalGroupQueryComponent)
          },
          {
            path: 'approvalgrouplist',
            loadComponent: () => import('./components/codeMaintenance/approvalGroup/approvalGroupList/approvalGroupList.component').then(m => m.ApprovalGroupListComponent)
          },
          {
            path: 'approvalgroupformview',
            loadComponent: () => import('./components/codeMaintenance/approvalGroup/approvalGroupFromView/approvalGroupFormView.component').then(m => m.ApprovalGroupFormViewComponent),
            children: [
              {
                path: '',
                redirectTo: 'amloginidrelation',
                pathMatch: 'full'
              },
              {
                path: 'amloginidrelation',
                loadComponent: () => import('./components/codeMaintenance/approvalGroup/approvalGroupFromView/amLoginIdRelation/amLoginIdRelation.component').then(m => m.AmLoginIdRelationComponent)
              }
            ]
          },
          {
            path: 'approvalgroupsupplieraccess',
            loadComponent: () => import('./components/codeMaintenance/approvalGroup/approvalGroupSupplierAccess/approvalGroupSupplierAccess.component').then(m => m.ApprovalGroupSupplierAccessComponent)
          }
        ]
      },
      
      // Export License - Standalone route accessed via /app/exportlicense/
      {
        path: 'exportlicense',
        loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicense.component').then(m => m.ExportLicense),
        children: [
          {
            path: '',
            redirectTo: 'exportlicensequery',
            pathMatch: 'full'
          },
          {
            path: 'exportlicensequery',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseQuery/exportLicenseQuery.component').then(m => m.ExportLicenseQuery)
          },
          {
            path: 'exportlicenselist',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseList)
          },
          {
            path: 'exportlicenseformview',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseFormView/exportLicenseFormView.component').then(m => m.ExportLicenseFormView)
          },
          {
            path: 'exportlicensepartnumberrel',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicensePartNumberRel/exportLicensePartNumberRel.component').then(m => m.ExportLicensePartNumberRel)
          },
          {
            path: 'exportlicenseloginidrel',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseLoginIdRel/exportLicenseLoginIdRel.component').then(m => m.ExportLicenseLoginIdRel)
          },
          {
            path: 'exportlicensecountrycoderel',
            loadComponent: () => import('./components/codeMaintenance/exportLicense/exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.component').then(m => m.ExportLicenseCountryCodeRel)
          }
        ]
      },
      {
        path: 'dmtaskplantemplate',
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate),
        children: [
          {
            path: '',
            redirectTo: 'dmtaskplantemplatequery',
            pathMatch: 'full'
          },
          {
            path: 'dmtaskplantemplatequery',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.component').then(m => m.DmTaskPlanTemplateQuery)
          },
          {
            path: 'dmtaskplantemplatelist',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateList/dmTaskPlanTemplateList.component').then(m => m.DmTaskPlanTemplateList)
          },
          {
            path: 'dmtaskplantemplateformview',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.component').then(m => m.DmTaskPlanTemplateFormView)
          }
        ]
      },
      {
        path: 'apqvoid',
        loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoid.component').then(m => m.ApqVoid),
        children: [
          {
            path: '',
            redirectTo: 'apqvoidquery',
            pathMatch: 'full'
          },
          {
            path: 'apqvoidquery',
            loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidQuery/apqVoidQuery.component').then(m => m.ApqVoidQuery)
          },
          {
            path: 'apqvoidlist',
            loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidList/apqVoidList.component').then(m => m.ApqVoidList)
          },
          {
            path: 'apqvoidform',
            loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidForm/apqVoidForm.component').then(m => m.ApqVoidForm)
          }
        ]
      },
      {
        path: 'apqtaskplantemplate',
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate),
        children: [
          {
            path: '',
            redirectTo: 'apqtaskplantemplatequery',
            pathMatch: 'full'
          },
          {
            path: 'apqtaskplantemplatequery',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.component').then(m => m.DmTaskPlanTemplateQuery)
          },
          {
            path: 'apqtaskplantemplatelist',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateList/dmTaskPlanTemplateList.component').then(m => m.DmTaskPlanTemplateList)
          },
          {
            path: 'apqtaskplantemplateformview',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.component').then(m => m.DmTaskPlanTemplateFormView)
          }
        ]
      },
      {
        path: 'apqescalation',
        loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation),
        children: [
          {
            path: '',
            redirectTo: 'apqescalationquery',
            pathMatch: 'full'
          },
          {
            path: 'apqescalationquery',
            loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalationQuery/apqEscalationQuery.component').then(m => m.ApqEscalationQuery)
          },
          {
            path: 'apqescalationlist',
            loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalationList/apqEscalationList.component').then(m => m.ApqEscalationList)
          },
          {
            path: 'apqescalationresult',
            loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalationFormView/apqEscalationFormView.component').then(m => m.ApqEscalationFormView)
          }
        ]
      },
      {
        path: 'apqtype',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqType.component').then(m => m.ApqType),
        children: [
          {
            path: '',
            redirectTo: 'apqtypelist',
            pathMatch: 'full'
          },
          {
            path: 'apqtypelist',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeList/apqTypeList.component').then(m => m.ApqTypeList)
          },
          {
            path: 'apqtypeactivation',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeActivation/apqTypeActivation.component').then(m => m.ApqTypeActivation)
          },
          {
            path: 'apqtypecomments',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeComments/apqTypeComments.component').then(m => m.ApqTypeComments)
          },
          {
            path: 'apqtypevoidrevisionreassignment',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment.component').then(m => m.ApqTypeVoidRevisionReassignment)
          },
          {
            path: 'apqtyperelations',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeRelations/apqTypeRelations.component').then(m => m.ApqTypeRelations),
            children: [
              {
                path: '',
                redirectTo: 'apqtyperelapprovalgroup',
                pathMatch: 'full'
              },
              {
                path: 'apqtyperelapprovalgroup',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeRelations/apqTypeRelApprovalGroup/apqTypeRelApprovalGroup.component').then(m => m.ApqTypeRelApprovalGroup)
              },
              {
                path: 'apqtyperelprocessreport',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeRelations/apqTypeRelProcessReport/apqTypeRelProcessReport.component').then(m => m.ApqTypeRelProcessReport)
              },
              {
                path: 'apqtypereltaskplantemplate',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeRelations/apqTypeRelTaskPlanTemplate/apqTypeRelTaskPlanTemplate.component').then(m => m.ApqTypeRelTaskPlanTemplate)
              }
            ]
          },
          {
            path: 'apqtypenotifications',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeNotifications/apqTypeNotifications.component').then(m => m.ApqTypeNotifications),
            children: [
              {
                path: '',
                redirectTo: 'apqnotification',
                pathMatch: 'full'
              },
              {
                path: 'apqnotification',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeNotifications/apqNotification/apqNotification.component').then(m => m.ApqNotification)
              },
              {
                path: 'apqtypeescalation',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeNotifications/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation)
              }
            ]
          },
          {
            path: 'apqtypeuiconfig',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/uiConfig/uiConfig.component').then(m => m.ApqTypeUiConfig),
            children: [
              {
                path: '',
                redirectTo: 'apqidentification',
                pathMatch: 'full'
              },
              {
                path: 'apqidentification',
                loadComponent: () => import('./components/advProductQuality/apqIdentification/apqIdentification.component').then(m => m.ApqIdentificationComponent)
              },
              {
                path: 'apqprocessing', 
                loadComponent: () => import('./components/advProductQuality/apqProcessing/apqProcessing.component').then(m => m.ApqProcessingComponent)
              },
              {
                path: 'apqclosure',
                loadComponent: () => import('./components/advProductQuality/apqClosure/apqClosure.component').then(m => m.ApqClosureComponent)
              }
            ]
          }
        ]
      },
      {
        path: 'apqnotificationtemplate',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate.component').then(m => m.ApqNotificationTemplate)
      },
      {
        path: 'apqprocessreporttype',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType.component').then(m => m.ApqProcessReportType),
        children: [
          {
            path: '',
            redirectTo: 'apqprocessreporttypelist',
            pathMatch: 'full'
          },
          {
            path: 'apqprocessreporttypelist',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeList/apqProcessReportTypeList.component').then(m => m.ApqProcessReportTypeList)
          },
          {
            path: 'apqprocessreporttypegeneral',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeGeneral/apqProcessReportTypeGeneral.component').then(m => m.ApqProcessReportTypeGeneral)
          },
          {
            path: 'apqprocessreporttypeintroduction',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeIntroduction/apqProcessReportTypeIntroduction.component').then(m => m.ApqProcessReportTypeIntroduction)
          },
          {
            path: 'apqprocessreporttypebodyandclosing',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing.component').then(m => m.ApqProcessReportTypeBodyAndClosing)
          }
        ]
      },
      {
        path: 'failuremodeeffects',
        loadComponent: () => import('./components/failureModeEffects/failureModeEffects.component').then(m => m.FailureModeEffectsComponent)
      },
      // Gage R&R Analysis
      {
        path: 'gagerr',
        loadComponent: () => import('./components/gageAndTool/process/gageRR/gageRR.component').then(m => m.GageRR),
        children: [
          {
            path: '',
            redirectTo: 'gagerrquery',
            pathMatch: 'full'
          },
          {
            path: 'gagerrquery',
            loadComponent: () => import('./components/gageAndTool/process/gageRR/gageRRQuery/gageRRQuery.component').then(m => m.GageRRQuery)
          },
          {
            path: 'gagerrlist',
            loadComponent: () => import('./components/gageAndTool/process/gageRR/gageRRList/gageRRList.component').then(m => m.GageRRList)
          },
          {
            path: 'gagerranalysis',
            loadComponent: () => import('./components/gageAndTool/process/gageRR/gageRRAnalysis/gageRRAnalysis.component').then(m => m.GageRRAnalysis),
            children: [
              {
                path: '',
                redirectTo: 'gagerrappraiser',
                pathMatch: 'full'
              },
              {
                path: 'gagerrappraiser',
                loadComponent: () => import('./components/gageAndTool/process/gageRR/gageRRAnalysis/gageRRAppraiser/gageRRAppraiser.component').then(m => m.GageRRAppraiser)
              },
              {
                path: 'gagerrsummary',
                loadComponent: () => import('./components/gageAndTool/process/gageRR/gageRRAnalysis/gageRRSummary/gageRRSummary.component').then(m => m.GageRRSummary)
              }
            ]
          }
        ]
      },
      // Issued To Update
      {
        path: 'issuedtoupdate',
        loadComponent: () => import('./components/gageAndTool/process/transactions/issuedToUpdate/issuedToUpdate.component').then(m => m.IssuedToUpdate)
      },
      // Record Tool Usage
      {
        path: 'recordtoolusage',
        loadComponent: () => import('./components/gageAndTool/process/transactions/recordToolUsage/recordToolUsage.component').then(m => m.RecordToolUsage)
      },
      // Check Out Transaction
      {
        path: 'gtcheckouttransaction',
        loadComponent: () => import('./components/gageAndTool/process/transactions/checkOutTransaction/checkOutTransaction.component').then(m => m.CheckOutTransactionComponent),
        children: [
          {
            path: '',
            redirectTo: 'outbyemployee',
            pathMatch: 'full'
          },
          {
            path: 'outbyemployee',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkOutTransaction/outByEmployee/outByEmployee.component').then(m => m.OutByEmployeeComponent)
          },
          {
            path: 'outtocustomer',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkOutTransaction/outToCustomer/outToCustomer.component').then(m => m.OutToCustomerComponent)
          },
          {
            path: 'outtosupplier',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkOutTransaction/outToSupplier/outToSupplier.component').then(m => m.OutToSupplierComponent)
          },
          {
            path: 'outtotransfer',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkOutTransaction/outToTransfer/outToTransfer.component').then(m => m.OutToTransferComponent)
          }
        ]
      },
      // Check In Transaction
      {
        path: 'gtcheckintransaction',
        loadComponent: () => import('./components/gageAndTool/process/transactions/checkInTransaction/checkInTransaction.component').then(m => m.CheckInTransactionComponent),
        children: [
          {
            path: '',
            redirectTo: 'transferinbyemployee',
            pathMatch: 'full'
          },
          {
            path: 'transferinbyemployee',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkInTransaction/byEmployee/byEmployee.component').then(m => m.CheckInTransactionByEmployeeComponent)
          },
          {
            path: 'transferinfromsupplier',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkInTransaction/fromSupplier/fromSupplier.component').then(m => m.CheckInTransactionFromSupplierComponent)
          },
          {
            path: 'transferinfromcustomer',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkInTransaction/fromCustomer/fromCustomer.component').then(m => m.CheckInTransactionFromCustomerComponent)
          },
          {
            path: 'transactionintransferin',
            loadComponent: () => import('./components/gageAndTool/process/transactions/checkInTransaction/transferIn/transferIn.component').then(m => m.CheckInTransactionTransferInComponent)
          }
        ]
      },
      {
        path: 'gagetool',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess)
      },
      {
        path: 'auditprocess',
        loadComponent: () => import('./components/auditProcess/auditProcess.component').then(m => m.AuditProcessComponent),
        children: [
          {
            path: '',
            redirectTo: 'auditlist',
            pathMatch: 'full'
          },
          {
            path: 'auditlist',
            loadComponent: () => import('./components/auditProcess/auditList/auditList.component').then(m => m.AuditListComponent)
          },
          {
            path: 'auditidentification',
            loadComponent: () => import('./components/auditProcess/auditIdentification/auditIdentification.component').then(m => m.AuditIdentificationComponent)
          },
          {
            path: 'auditresult',
            loadComponent: () => import('./components/auditProcess/auditResult/auditResult.component').then(m => m.AuditResultComponent)
          },
          {
            path: 'offlineaudit',
            loadComponent: () => import('./components/auditProcess/offlineAudit/offlineAudit.component').then(m => m.OfflineAuditComponent)
          }
        ]
      },
      {
        path: 'auditadministration',
        loadComponent: () => import('./components/auditAdministration/auditAdministration.component').then(m => m.AuditAdministrationComponent),
        children: [
          {
            path: '',
            redirectTo: 'amtocarelationreport',
            pathMatch: 'full'
          },
          {
            path: 'amtocarelationreport',
            loadComponent: () => import('./components/auditAdministration/amToCaRelationReport/amToCaRelationReport.component').then(m => m.AmToCaRelationReport)
          },
          {
            path: 'auditcompletionreport',
            loadComponent: () => import('./components/auditAdministration/auditCompletionReport/auditCompletionReport.component').then(m => m.AuditCompletionReport)
          },
          {
            path: 'auditschedulereport',
            loadComponent: () => import('./components/auditAdministration/auditScheduleReport/auditScheduleReport.component').then(m => m.AuditScheduleReport)
          },
          {
            path: 'auditschedulecalendarreport',
            loadComponent: () => import('./components/auditAdministration/auditScheduleCalendarReport/auditScheduleCalendarReport.component').then(m => m.AuditScheduleCalendarReport)
          },
          {
            path: 'audittypecommonrelation',
            loadComponent: () => import('./components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeToCommonRelation.component').then(m => m.AmAuditTypeToCommonRelation)
          },
          {
            path: 'notificationtemplate',
            loadComponent: () => import('./components/auditAdministration/amNotificationTemplate/amNotificationTemplate.component').then(m => m.AmNotificationTemplate)
          },
          {
            path: 'passfailcode',
            loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCode.component').then(m => m.AmPassFailCode),
            children: [
              {
                path: '',
                redirectTo: 'query',
                pathMatch: 'full'
              },
              {
                path: 'query',
                loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCodeQuery/amPassFailCodeQuery.component').then(m => m.AmPassFailCodeQuery)
              },
              {
                path: 'list',
                loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCodeList/amPassFailCodeList.component').then(m => m.AmPassFailCodeList)
              },
              {
                path: 'formview',
                loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCodeFormView/amPassFailCodeFormView.component').then(m => m.AmPassFailCodeFormView)
              }
            ]
          },
          {
            path: 'specificcriteria',
            loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteria.component').then(m => m.AmSpecificCriteria),
            children: [
              {
                path: '',
                redirectTo: 'query',
                pathMatch: 'full'
              },
              {
                path: 'query',
                loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteriaQuery/amSpecificCriteriaQuery.component').then(m => m.AmSpecificCriteriaQuery)
              },
              {
                path: 'list',
                loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteriaList/amSpecificCriteriaList.component').then(m => m.AmSpecificCriteriaList)
              },
              {
                path: 'formview',
                loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteriaFormView/amSpecificCriteriaFormView.component').then(m => m.AmSpecificCriteriaFormView)
              }
            ]
          }
        ]
      },
      {
        path: 'amtype',
        loadComponent: () => import('./components/auditAdministration/amType/amType.component').then(m => m.AmTypeComponent),
        children: [
          {
            path: '',
            redirectTo: 'amtypelist',
            pathMatch: 'full'
          },
          {
            path: 'amtypelist',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeList/amTypeList.component').then(m => m.AmTypeListComponent)
          },
          {
            path: 'amtypecomments',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeComments/amTypeComments.component').then(m => m.AmTypeCommentsComponent)
          },
          {
            path: 'amtypeactivation',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeActivation/amTypeActivation.component').then(m => m.AmTypeActivationComponent)
          },
          {
            path: 'amtypeintegration',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeIntegration/amTypeIntegration.component').then(m => m.AmTypeIntegrationComponent)
          },
          {
            path: 'amtypecriteria',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeCriteria/amTypeCriteria.component').then(m => m.AmTypeCriteriaComponent)
          },
          {
            path: 'amtypeescalation',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeEscalation/amTypeEscalation.component').then(m => m.AmTypeEscalationComponent)
          },
          {
            path: 'amtypevalidation',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeValidation/amTypeValidation.component').then(m => m.AmTypeValidationComponent)
          },
          {
            path: 'amtypepopup',
            loadComponent: () => import('./components/auditAdministration/amType/amTypePopUp/amTypePopUp.component').then(m => m.AmTypePopUpComponent)
          },
          {
            path: 'amtyperelations',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeRelations/amTypeRelations.component').then(m => m.AmTypeRelations),
            children: [
              {
                path: '',
                redirectTo: 'amtypecatyperelation',
                pathMatch: 'full'
              },
              {
                path: 'amtypecatyperelation',
                loadComponent: () => import('./components/auditAdministration/amType/amTypeRelations/amTypeCATypeRelation/amTypeCATypeRelation.component').then(m => m.AmTypeCATypeRelationComponent)
              },
              {
                path: 'passorfailcoderelation',
                loadComponent: () => import('./components/auditAdministration/amType/amTypeRelations/passOrFailCodeRelation/passOrFailCodeRelation.component').then(m => m.PassOrFailCodeRelationComponent)
              }
            ]
          },
          {
            path: 'amtypeuiconfig',
            loadComponent: () => import('./components/auditAdministration/amType/amTypeUiConfig/amTypeUiConfig.component').then(m => m.AmTypeUiConfigComponent),
            children: [
              {
                path: '',
                redirectTo: 'identification',
                pathMatch: 'full'
              },
              {
                path: 'identification',
                loadComponent: () => import('./components/auditProcess/auditIdentification/auditIdentification.component').then(m => m.AuditIdentificationComponent)
              },
              {
                path: 'result',
                loadComponent: () => import('./components/auditProcess/auditResult/auditResult.component').then(m => m.AuditResultComponent)
              }
            ]
          }
        ]
      },
      {
        path: 'ampassfailcode',
        loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCode.component').then(m => m.AmPassFailCode),
        children: [
          {
            path: '',
            redirectTo: 'ampassfailcodequery',
            pathMatch: 'full'
          },
          {
            path: 'ampassfailcodequery',
            loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCodeQuery/amPassFailCodeQuery.component').then(m => m.AmPassFailCodeQuery)
          },
          {
            path: 'ampassfailcodelist',
            loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCodeList/amPassFailCodeList.component').then(m => m.AmPassFailCodeList)
          },
          {
            path: 'ampassfailcodeformview',
            loadComponent: () => import('./components/auditAdministration/amPassFailCode/amPassFailCodeFormView/amPassFailCodeFormView.component').then(m => m.AmPassFailCodeFormView)
          }
        ]
      },
      {
        path: 'amspecificcriteria',
        loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteria.component').then(m => m.AmSpecificCriteria),
        children: [
          {
            path: '',
            redirectTo: 'amspecificcriteriaquery',
            pathMatch: 'full'
          },
          {
            path: 'amspecificcriteriaquery',
            loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteriaQuery/amSpecificCriteriaQuery.component').then(m => m.AmSpecificCriteriaQuery)
          },
          {
            path: 'amspecificcriterialist',
            loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteriaList/amSpecificCriteriaList.component').then(m => m.AmSpecificCriteriaList)
          },
          {
            path: 'amspecificcriteriaformview',
            loadComponent: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteriaFormView/amSpecificCriteriaFormView.component').then(m => m.AmSpecificCriteriaFormView)
          }
        ]
      },
      {
        path: 'amcommoditytocommonrelation',
        loadComponent: () => import('./components/auditAdministration/commodityToCommonCrit/amCommodityToCommonRelation.component').then(m => m.CommodityToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'amcommodityquery',
            pathMatch: 'full'
          },
          {
            path: 'amcommodityquery',
            loadComponent: () => import('./components/auditAdministration/commodityToCommonCrit/amCommodityQuery/amCommodityQuery.component').then(m => m.AmCommodityQuery)
          },
          {
            path: 'amcommoditycodelist',
            loadComponent: () => import('./components/auditAdministration/commodityToCommonCrit/amCommodityCodeList/amCommodityCodeList.component').then(m => m.AmCommodityCodeList)
          },
          {
            path: 'amcommoditytocommoncrit',
            loadComponent: () => import('./components/auditAdministration/commodityToCommonCrit/amCommodityToCommonCrit/amCommodityToCommonCrit.component').then(m => m.AmCommodityToCommonCrit)
          }
        ]
      },
      {
        path: 'ampartgrouptocommonrelation',
        loadComponent: () => import('./components/auditAdministration/partGroupToCommonCrit/amPartGroupToCommonRelation.component').then(m => m.PartGroupToCommonCrit),
        children: [
          {
            path: '',
            redirectTo: 'ampartgroupquery',
            pathMatch: 'full'
          },
          {
            path: 'ampartgroupquery',
            loadComponent: () => import('./components/auditAdministration/partGroupToCommonCrit/amPartGroupQuery/amPartGroupQuery.component').then(m => m.PartGroupToCommonCritQuery)
          },
          {
            path: 'ampartgrouplist',
            loadComponent: () => import('./components/auditAdministration/partGroupToCommonCrit/amPartGroupList/amPartGroupList.component').then(m => m.AmPartGroupList)
          },
          {
            path: 'ampartgrouptocommoncrit',
            loadComponent: () => import('./components/auditAdministration/partGroupToCommonCrit/amPartGroupToCommonCrit/amPartGroupToCommonCrit.component').then(m => m.PartGroupToCommonCritFormView)
          }
        ]
      },
      {
        path: 'amprocesstocommonrelation',
        loadComponent: () => import('./components/auditAdministration/processToCommonCrit/amProcessToCommonRelation.component').then(m => m.ProcessToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'amprocessquery',
            pathMatch: 'full'
          },
          {
            path: 'amprocessquery',
            loadComponent: () => import('./components/auditAdministration/processToCommonCrit/amProcessQuery/amProcessToCommonRelationQuery.component').then(m => m.ProcessToCommonRelationQuery)
          },
          {
            path: 'amprocesscodelist',
            loadComponent: () => import('./components/auditAdministration/processToCommonCrit/amProcessCodeList/amProcessToCommonRelationList.component').then(m => m.ProcessToCommonRelationList)
          },
          {
            path: 'amprocesstocommoncrit',
            loadComponent: () => import('./components/auditAdministration/processToCommonCrit/amProcessToCommonCrit/amProcessToCommonCrit.component').then(m => m.amProcessToCommonCritComponent)
          }
        ]
      },
      {
        path: 'auditobjectivecomments',
        loadComponent: () => import('./components/auditAdministration/auditObjectiveComments/auditObjectiveComments.component').then(m => m.AuditObjectiveComments),
        children: [
          {
            path: '',
            redirectTo: 'auditobjectivecommentsquery',
            pathMatch: 'full'
          },
          {
            path: 'auditobjectivecommentsquery',
            loadComponent: () => import('./components/auditAdministration/auditObjectiveComments/auditObjectiveCommentsQuery/auditObjectiveCommentsQuery.component').then(m => m.AuditObjectiveCommentsQuery)
          },
          {
            path: 'auditobjectivecommentslist',
            loadComponent: () => import('./components/auditAdministration/auditObjectiveComments/auditObjectiveCommentsList/auditObjectiveCommentsList.component').then(m => m.AuditObjectiveCommentsList)
          },
          {
            path: 'auditobjectivecommentsformview',
            loadComponent: () => import('./components/auditAdministration/auditObjectiveComments/auditObjectiveCommentsForm/auditObjectiveCommentsFormView.component').then(m => m.AuditObjectiveCommentsFormView)
          }
        ]
      },
      {
        path: 'amaudittypetocommonrelation',
        loadComponent: () => import('./components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeToCommonRelation.component').then(m => m.AmAuditTypeToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'amaudittypequery',
            pathMatch: 'full'
          },
          {
            path: 'amaudittypequery',
            loadComponent: () => import('./components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeQuery/amAuditTypeQuery.component').then(m => m.AmAuditTypeQuery)
          },
          {
            path: 'amaudittypelist',
            loadComponent: () => import('./components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeList/amAuditTypeList.component').then(m => m.AmAuditTypeList)
          },
          {
            path: 'amaudittypetocommoncrit',
            loadComponent: () => import('./components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeToCommonCrit/amAuditTypeToCommonCrit.component').then(m => m.AmAuditTypeToCommonCrit)
          }
        ]
      },
      {
        path: 'amcommoncriteria',
        loadComponent: () => import('./components/codeMaintenance/amCommonCriteria/amCommonCriteria.component').then(m => m.AmCommonCriteria),
        children: [
          {
            path: '',
            redirectTo: 'amcommoncriteriaquery',
            pathMatch: 'full'
          },
          {
            path: 'amcommoncriteriaquery',
            loadComponent: () => import('./components/codeMaintenance/amCommonCriteria/amCommonCriteriaQuery/amCommonCriteriaQuery.component').then(m => m.AmCommonCriteriaQuery)
          },
          {
            path: 'amcommoncriterialist',
            loadComponent: () => import('./components/codeMaintenance/amCommonCriteria/amCommonCriteriaList/amCommonCriteriaList.component').then(m => m.AmCommonCriteriaList)
          },
          {
            path: 'amcommoncriteriadetail',
            loadComponent: () => import('./components/codeMaintenance/amCommonCriteria/amCommonCriteriaFormView/amCommonCriteriaFormView.component').then(m => m.AmCommonCriteriaFormView)
          }
        ]
      },
      {
        path: 'amescalation',
        loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalation.component').then(m => m.AmEscalation),
        children: [
          {
            path: '',
            redirectTo: 'amescalationlist',
            pathMatch: 'full'
          },
          {
            path: 'amescalationlist',
            loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalationList/amEscalationList.component').then(m => m.AmEscalationList)
          },
          {
            path: 'amescalationform',
            loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalationFormView/amEscalationFormView.component').then(m => m.AmEscalationFormView)
          }
        ]
      },
      {
        path: 'characteristicmanagement',
        loadComponent: () => import('./components/charManagement/charManagement.component').then(m => m.CharManagement)
      },
      {
        path: 'configurationinterface',
        loadComponent: () => import('./components/configurationInterface/configurationInterface.component').then(m => m.ConfigurationInterfaceComponent)
      },
      {
        path: 'datasegmentexport',
        loadComponent: () => import('./components/dataSegmentExport/dataSegmentExport.component').then(m => m.DataSegmentExportComponent),
        children: [
          {
            path: '',
            redirectTo: 'datasegmentexportlist',
            pathMatch: 'full'
          },
          {
            path: 'datasegmentexportlist',
            loadComponent: () => import('./components/dataSegmentExport/dataSegmentExportList/dataSegmentExportList.component').then(m => m.DataSegmentExportListComponent)
          }
        ]
      },
      {
        path: 'documentviewer',
        loadComponent: () => import('./components/documentViewer/documentViewer.component').then(m => m.DocumentViewer)
      },
      {
        path: 'fai',
        loadComponent: () => import('./components/fai/fai.component').then(m => m.FaiComponent),
        children: [
          {
            path: '',
            redirectTo: 'faiquery',
            pathMatch: 'full'
          },
          {
            path: 'faiquery',
            loadComponent: () => import('./components/fai/faiQuery/faiQuery.component').then(m => m.FaiQueryComponent)
          },
          {
            path: 'failist',
            loadComponent: () => import('./components/fai/faiList/faiList.component').then(m => m.FaiListComponent)
          },
          {
            path: 'faiinspect',
            loadComponent: () => import('./components/fai/faiInspect/faiInspect.component').then(m => m.FaiInspectComponent)
          }
        ]
      },
      {
        path: 'gtmaster',
        loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMaster.component').then(m => m.GtMasterComponent),
        children: [
          {
            path: '',
            redirectTo: 'gtmastergridview',
            pathMatch: 'full'
          },
          {
            path: 'gtmastergridview',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterGridview/gtMasterGridview.component').then(m => m.GtMasterGridViewComponent)
          },
          {
            path: 'gtmasteridentification',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterIdentification/gtMasterIdentification.component').then(m => m.GtMasterIdentificationComponent)
          },
          {
            path: 'gtmasterpropertyrecord',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.component').then(m => m.GtMasterPropertyRecordComponent)
          },
          {
            path: 'gtmasterteststation',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterTestStation/gtMasterTestStation.component').then(m => m.GtMasterTestStationComponent)
          },
          {
            path: 'gtmastercalibration',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterCalibration/gtMasterCalibration.component').then(m => m.GtMasterCalibrationComponent)
          },
          {
            path: 'gtmasterstandardtoolnumberrelation',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterStandardToolNumberRelation/gtMasterStandardToolNumberRelation.component').then(m => m.GtMasterStandardToolNumberRelationComponent)
          },
          {
            path: 'gtmasterpreventivemaintenance',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterPreventiveMaintenance/gtMasterPreventiveMaintenance.component').then(m => m.GtMasterPreventiveMaintenanceComponent)
          },
          {
            path: 'gtmastertoolstatus',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterToolStatus/gtMasterToolStatus.component').then(m => m.GtMasterToolStatusComponent)
          },
          {
            path: 'gtmastertoolusage',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterToolUsage/gtMasterToolUsage.component').then(m => m.GtMasterToolUsageComponent)
          },
          {
            path: 'gtmasterviewtransaction',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterViewTransaction/gtMasterViewTransaction.component').then(m => m.GtMasterViewTransactionComponent)
          },
          {
            path: 'gtmasterrevisionhistory',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterRevisionHistory/gtMasterRevisionHistory.component').then(m => m.GtMasterRevisionHistoryComponent)
          },
          {
            path: 'gtmasterstockroomlocation',
            loadComponent: () => import('./components/codeMaintenance/gtMaster/gtMasterStockRoomLocation/gtMasterStockRoomLocation.component').then(m => m.GtMasterStockRoomLocationComponent)
          }
        ]
      },
      {
        path: 'gtprocess',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess),
        children: [
          {
            path: '',
            redirectTo: 'gtprocesslist',
            pathMatch: 'full'
          },
          {
            path: 'gtprocesslist',
            loadComponent: () => import('./components/gtProcess/gtProcessList/gtProcessList.component').then(m => m.GtProcessListComponent)
          },
          {
            path: 'gtprocessident',
            loadComponent: () => import('./components/gtProcess/gtProcessIdent/gtProcessIdent.component').then(m => m.GtProcessIdent)
          },
          {
            path: 'gtprocesstoolcriteria',
            loadComponent: () => import('./components/gtProcess/gtProcessToolCriteria/gtProcessToolCriteria.component').then(m => m.GtProcessToolCriteria)
          },
          {
            path: 'gtprocesspmresult',
            loadComponent: () => import('./components/gtProcess/gtProcessPmResult/gtProcessPmResult.component').then(m => m.GtProcessPmResult)
          },
          {
            path: 'gtprocesscaliresults',
            loadComponent: () => import('./components/gtProcess/gtResults/gtProcessCaliResults/gtProcessCaliResults.component').then(m => m.GtProcessCaliResultsComponent)
          },
          {
            path: 'gtprocesspmresults',
            loadComponent: () => import('./components/gtProcess/gtResults/gtProcessPmResults/gtProcessPmResults.component').then(m => m.GtProcessPmResultsComponent)
          }
        ]
      },

      // GT Notification Template
      {
        path: 'gtnotificationtemplate',
        loadComponent: () => import('./components/gageAndTool/common/gtNotificationTemplate/gtNotificationTemplate.component').then(m => m.GtNotificationTemplate)
      },

      // Consumable Item
      {
        path: 'consumableitem',
        loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableItem/consumableItem.component').then(m => m.ConsumableItem),
        children: [
          {
            path: '',
            redirectTo: 'consumableitemquery',
            pathMatch: 'full'
          },
          {
            path: 'consumableitemquery',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableItem/consumableItemQuery/consumableItemQuery.component').then(m => m.ConsumableItemQuery)
          },
          {
            path: 'consumableitemlist',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableItem/consumableItemList/consumableItemList.component').then(m => m.ConsumableItemList)
          },
          {
            path: 'consumableitemformview',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableItem/consumableItemFormView/consumableItemFormView.component').then(m => m.ConsumableItemFormView)
          }
        ]
      },

      // Consumable Inventory
      {
        path: 'consumableinventory',
        loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableInventory/consumableInventory.component').then(m => m.ConsumableInventory),
        children: [
          {
            path: '',
            redirectTo: 'consumableinventoryquery',
            pathMatch: 'full'
          },
          {
            path: 'consumableinventoryquery',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableInventory/consumableInventoryQuery/consumableInventoryQuery.component').then(m => m.ConsumableInventoryQuery)
          },
          {
            path: 'consumableinventorylist',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableInventory/consumableInventoryList/consumableInventoryList.component').then(m => m.ConsumableInventoryList)
          },
          {
            path: 'consumableinventoryformview',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/consumableInventory/consumableInventoryFormView/consumableInventoryFormView.component').then(m => m.ConsumableInventoryFormView)
          }
        ]
      },
      // View Consumable Transactions
      {
        path: 'viewconsumabletransactions',
        loadComponent: () => import('./components/gageAndTool/gtConsumable/viewConsumableTransactions/viewConsumableTransactions.component').then(m => m.ViewConsumableTransactions),
        children: [
          {
            path: '',
            redirectTo: 'viewconsumabletransactionsquery',
            pathMatch: 'full'
          },
          {
            path: 'viewconsumabletransactionsquery',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/viewConsumableTransactions/viewConsumableTransactionsQuery/viewConsumableTransactionsQuery.component').then(m => m.ViewConsumableTransactionsQuery)
          },
          {
            path: 'viewconsumabletransactionslist',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/viewConsumableTransactions/viewConsumableTransactionsList/viewConsumableTransactionsList.component').then(m => m.ViewConsumableTransactionsList)
          },
          {
            path: 'viewconsumabletransactionsformview',
            loadComponent: () => import('./components/gageAndTool/gtConsumable/viewConsumableTransactions/viewConsumableTransactionsFormView/viewConsumableTransactionsFormView.component').then(m => m.ViewConsumableTransactionsFormView)
          }
        ]
      },
      {
        path: 'commoncalibration',
        loadComponent: () => import('./components/codeMaintenance/commonCalibration/commonCalibration.component').then(m => m.CommonCalibrationComponent),
        children: [
          {
            path: '',
            redirectTo: 'commoncalibrationquery',
            pathMatch: 'full'
          },
          {
            path: 'commoncalibrationquery',
            loadComponent: () => import('./components/codeMaintenance/commonCalibration/commonCalibrationQuery/commonCalibrationQuery.component').then(m => m.CommonCalibrationQueryComponent)
          },
          {
            path: 'commoncalibrationlist',
            loadComponent: () => import('./components/codeMaintenance/commonCalibration/commonCalibrationList/commonCalibrationList.component').then(m => m.CommonCalibrationListComponent)
          },
          {
            path: 'commoncalibrationdetail',
            loadComponent: () => import('./components/codeMaintenance/commonCalibration/commonCalibrationDetail/commonCalibrationDetail.component').then(m => m.CommonCalibrationDetailComponent)
          }
        ]
      },
      {
        path: 'defaultcalibration',
        loadComponent: () => import('./components/codeMaintenance/defaultcalibration/defaultcalibration.component').then(m => m.DefaultCalibration),
        children: [
          {
            path: '',
            redirectTo: 'defaultcalibrationdetail',
            pathMatch: 'full'
          },
          {
            path: 'defaultcalibrationdetail',
            loadComponent: () => import('./components/codeMaintenance/defaultcalibration/defaultcalibrationDetail/defaultcalibrationDetail.component').then(m => m.DefaultCalibrationDetail)
          }
        ]
      },
      {
        path: 'logevents',
        loadComponent: () => import('./components/logEvents/logEvents.component').then(m => m.LogEvents)
      },
      {
        path: 'processmonthlyresults',
        loadComponent: () => import('./components/processMonthlyResults/processMonthlyResults.component').then(m => m.ProcessMonthlyResults)
      },
      {
        path: 'processtocommonrelation',
        loadComponent: () => import('./components/processToCommonRelation/processToCommonRelation.component').then(m => m.ProcessToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'processtocommonrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'processtocommonrelationquery',
            loadComponent: () => import('./components/processToCommonRelation/processToCommonRelationQuery/processToCommonRelationQuery.component').then(m => m.ProcessToCommonRelationQuery)
          },
          {
            path: 'processtocommonrelationlist',
            loadComponent: () => import('./components/processToCommonRelation/processToCommonRelationList/processToCommonRelationList.component').then(m => m.ProcessToCommonRelationList)
          },
          {
            path: 'processtocommoncriteria',
            loadComponent: () => import('./components/processToCommonRelation/processToCommonCriteria/processToCommonCriteria.component').then(m => m.ProcessToCommonCriteria)
          }
        ]
      },
      {
        path: 'proceduretocommonrelation',
        loadComponent: () => import('./components/codeMaintenance/procedureToCommonRelation/procedureToCommonRelation.component').then(m => m.ProcedureToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'proceduretocommonrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'proceduretocommonrelationquery',
            loadComponent: () => import('./components/codeMaintenance/procedureToCommonRelation/procedureToCommonRelationQuery/procedureToCommonRelationQuery.component').then(m => m.ProcedureToCommonRelationQuery)
          },
          {
            path: 'proceduretocommonrelationlist',
            loadComponent: () => import('./components/codeMaintenance/procedureToCommonRelation/procedureToCommonRelationList/procedureToCommonRelationList.component').then(m => m.ProcedureToCommonRelationList)
          },
          {
            path: 'proceduretocommonrelationformview',
            loadComponent: () => import('./components/codeMaintenance/procedureToCommonRelation/procedureToCommonRelationFormView/procedureToCommonRelationFormView.component').then(m => m.ProcedureToCommonRelationFormView)
          }
        ]
      },
      {
        path: 'programtonotificationrelation',
        loadComponent: () => import('./components/codeMaintenance/programToNotificationRelation/programToNotificationRelation.component').then(m => m.ProgramToNotificationRelationComponent),
        children: [
          {
            path: '',
            redirectTo: 'programtonotificationrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'programtonotificationrelationquery',
            loadComponent: () => import('./components/codeMaintenance/programToNotificationRelation/programToNotificationRelationQuery/programToNotificationRelationQuery.component').then(m => m.ProgramToNotificationRelationQueryComponent)
          },
          {
            path: 'programtonotificationrelationlist',
            loadComponent: () => import('./components/codeMaintenance/programToNotificationRelation/programToNotificationRelationList/programToNotificationRelationList.component').then(m => m.ProgramToNotificationRelationListComponent)
          },
          {
            path: 'programtonotificationrelationformview',
            loadComponent: () => import('./components/codeMaintenance/programToNotificationRelation/programToNotificationRelationFormView/programToNotificationRelationFormView.component').then(m => m.ProgramToNotificationRelationFormViewComponent)
          }
        ]
      },
      {
        path: 'contracttolocationrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelation.component').then(m => m.ContractToLocationRelation),
        children: [
          {
            path: '',
            redirectTo: 'contracttolocationrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'contracttolocationrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelationQuery/contractToLocationRelationQuery.component').then(m => m.ContractToLocationRelationQuery)
          },
          {
            path: 'contracttolocationrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelationList/contractToLocationRelationList.component').then(m => m.ContractToLocationRelationList)
          },
          {
            path: 'contracttolocationrelationlocationcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelationLocationCode/contractToLocationRelationLocationCode.component').then(m => m.ContractToLocationRelationLocationCode)
          }
        ]
      },
      {
        path: 'contracttoprogramrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToProgramRelation/contractToProgramRelation.component').then(m => m.ContractToProgramRelation),
        children: [
          {
            path: '',
            redirectTo: 'contracttoprogramrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'contracttoprogramrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToProgramRelation/contractToProgramRelationQuery/contractToProgramRelationQuery.component').then(m => m.ContractToProgramRelationQuery)
          },
          {
            path: 'contracttoprogramrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToProgramRelation/contractToProgramRelationList/contractToProgramRelationList.component').then(m => m.ContractToProgramRelationList)
          },
          {
            path: 'contracttoprogramrelationprogramcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToProgramRelation/contractToProgramRelationProgramCode/contractToProgramRelationProgramCode.component').then(m => m.ContractToProgramRelationProgramCode)
          }
        ]
      },
      {
        path: 'defectlocationtodefectrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelation.component').then(m => m.DefectLocationToDefectRelation),
        children: [
          {
            path: '',
            redirectTo: 'defectlocationtodefectrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'defectlocationtodefectrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelationQuery/defectLocationToDefectRelationQuery.component').then(m => m.DefectLocationToDefectRelationQuery)
          },
          {
            path: 'defectlocationtodefectrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelationList/defectLocationToDefectRelationList.component').then(m => m.DefectLocationToDefectRelationList)
          },
          {
            path: 'defectlocationtodefectrelationdefectcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelationDefectCode/defectLocationToDefectRelationDefectCode.component').then(m => m.DefectLocationToDefectRelationDefectCode)
          }
        ]
      },
      {
        path: 'defecttofactoryrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelation.component').then(m => m.DefectToFactoryRelation),
        children: [
          {
            path: '',
            redirectTo: 'defecttofactoryrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'defecttofactoryrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelationQuery/defectToFactoryRelationQuery.component').then(m => m.DefectToFactoryRelationQuery)
          },
          {
            path: 'defecttofactoryrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelationList/defectToFactoryRelationList.component').then(m => m.DefectToFactoryRelationList)
          },
          {
            path: 'defecttofactoryrelationfactorycode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelationFactoryCode/defectToFactoryRelationFactoryCode.component').then(m => m.DefectToFactoryRelationFactoryCode)
          }
        ]
      },
      {
        path: 'factorytodefectrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelation.component').then(m => m.FactoryToDefectRelation),
        children: [
          {
            path: '',
            redirectTo: 'factorytodefectrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'factorytodefectrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelationQuery/factoryToDefectRelationQuery.component').then(m => m.FactoryToDefectRelationQuery)
          },
          {
            path: 'factorytodefectrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelationList/factoryToDefectRelationList.component').then(m => m.FactoryToDefectRelationList)
          },
          {
            path: 'factorytodefectrelationdefectcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelationDefectCode/factoryToDefectRelationDefectCode.component').then(m => m.FactoryToDefectRelationDefectCode)
          }
        ]
      },
      {
        path: 'factorytooperationrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelation.component').then(m => m.FactoryToOperationRelation),
        children: [
          {
            path: '',
            redirectTo: 'factorytooperationrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'factorytooperationrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelationQuery/factoryToOperationRelationQuery.component').then(m => m.FactoryToOperationRelationQuery)
          },
          {
            path: 'factorytooperationrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelationList/factoryToOperationRelationList.component').then(m => m.FactoryToOperationRelationList)
          },
          {
            path: 'factorytooperationrelationoperationcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelationOperationCode/factoryToOperationRelationOperationCode.component').then(m => m.FactoryToOperationRelationOperationCode)
          }
        ]
      },
      {
        path: 'locationtofactoryrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelation.component').then(m => m.LocationToFactoryRelationComponent),
        children: [
          {
            path: '',
            redirectTo: 'locationtofactoryrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'locationtofactoryrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelationQuery/locationToFactoryRelationQuery.component').then(m => m.LocationToFactoryRelationQueryComponent)
          },
          {
            path: 'locationtofactoryrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelationList/locationToFactoryRelationList.component').then(m => m.LocationToFactoryRelationListComponent)
          },
          {
            path: 'locationtofactoryrelationresult',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelationResult/locationToFactoryRelationResult.component').then(m => m.LocationToFactoryRelationResultComponent)
          }
        ]
      },
      {
        path: 'locationtoworkcenterrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelation.component').then(m => m.LocationToWorkCenterRelationComponent),
        children: [
          {
            path: '',
            redirectTo: 'locationtoworkcenterrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'locationtoworkcenterrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelationQuery/locationToWorkCenterRelationQuery.component').then(m => m.LocationToWorkCenterRelationQueryComponent)
          },
          {
            path: 'locationtoworkcenterrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelationList/locationToWorkCenterRelationList.component').then(m => m.LocationToWorkCenterRelationListComponent)
          },
          {
            path: 'locationtoworkcenterrelationresult',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelationResult/locationToWorkCenterRelationResult.component').then(m => m.LocationToWorkCenterRelationResultComponent)
          }
        ]
      },
      {
        path: 'processtodefectrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelation.component').then(m => m.ProcessToDefectRelation),
        children: [
          {
            path: '',
            redirectTo: 'processtodefectrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'processtodefectrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelationQuery/processToDefectRelationQuery.component').then(m => m.ProcessToDefectRelationQuery)
          },
          {
            path: 'processtodefectrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelationList/processToDefectRelationList.component').then(m => m.ProcessToDefectRelationList)
          },
          {
            path: 'processtodefectrelationdefectcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelationDefectCode/processToDefectRelationDefectCode.component').then(m => m.ProcessToDefectRelationDefectCode)
          }
        ]
      },
      {
        path: 'programtoprojectrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelation.component').then(m => m.ProgramToProjectRelation),
        children: [
          {
            path: '',
            redirectTo: 'programtoprojectrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'programtoprojectrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelationQuery/programToProjectRelationQuery.component').then(m => m.ProgramToProjectRelationQuery)
          },
          {
            path: 'programtoprojectrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelationList/programToProjectRelationList.component').then(m => m.ProgramToProjectRelationList)
          },
          {
            path: 'programtoprojectrelationprojectcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelationProjectCode/programToProjectRelationProjectCode.component').then(m => m.ProgramToProjectRelationProjectCode)
          }
        ]
      },
      {
        path: 'projecttoprogramrelation',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelation.component').then(m => m.ProjectToProgramRelation),
        children: [
          {
            path: '',
            redirectTo: 'projecttoprogramrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'projecttoprogramrelationquery',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelationQuery/projectToProgramRelationQuery.component').then(m => m.ProjectToProgramRelationQuery)
          },
          {
            path: 'projecttoprogramrelationlist',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelationList/projectToProgramRelationList.component').then(m => m.ProjectToProgramRelationList)
          },
          {
            path: 'projecttoprogramrelationprogramcode',
            loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelationProgramCode/projectToProgramRelationProgramCode.component').then(m => m.ProjectToProgramRelationProgramCode)
          }
        ]
      },
      {
        path: 'operationcommonrelation',
        loadComponent: () => import('./components/operationToCommonRelation/operationToCommonRelation.component').then(m => m.OperationToCommonRelation)
      },
      {
        path: 'partgrouptocommonrelation',
        loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'partgrouptocommonquery',
            pathMatch: 'full'
          },
          {
            path: 'partgrouptocommonquery',
            loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonQuery/partGroupToCommonQuery.component').then(m => m.PartGroupToCommonQuery)
          },
          {
            path: 'partgrouptocommonlist',
            loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonList/partGroupToCommonList.component').then(m => m.PartGroupToCommonList)
          },
          {
            path: 'partgrouptocommoncriteria',
            loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonCriteria/partGroupToCommonCriteria.component').then(m => m.PartGroupToCommonCriteria)
          }
        ]
      },
      {
        path: 'planningapprovaltype',
        loadComponent: () => import('./components/masterData/General/planningApprovalType/planningApprovalType.component').then(m => m.PlanningApprovalTypeComponent),
        children: [
          {
            path: '',
            redirectTo: 'planningapprovaltypequery',
            pathMatch: 'full'
          },
          {
            path: 'planningapprovaltypequery',
            loadComponent: () => import('./components/masterData/General/planningApprovalType/planningApprovalTypeQuery/planningApprovalTypeQuery.component').then(m => m.PlanningApprovalTypeQueryComponent)
          },
          {
            path: 'planningapprovaltypelist',
            loadComponent: () => import('./components/masterData/General/planningApprovalType/planningApprovalTypeList/planningApprovalTypeList.component').then(m => m.PlanningApprovalTypeListComponent)
          },
          {
            path: 'planningapprovaltypeformview',
            loadComponent: () => import('./components/masterData/General/planningApprovalType/planningApprovalTypeFormView/planningApprovalTypeFormView.component').then(m => m.PlanningApprovalTypeFormViewComponent)
          }
        ]
      },
      {
        path: 'programtoplanapprovalrelation',
        loadComponent: () => import('./components/masterData/General/programToPlanApprovalRelation/programToPlanApprovalRelation.component').then(m => m.ProgramToPlanApprovalRelation),
        children: [
          {
            path: '',
            redirectTo: 'programtoplanapprovalrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'programtoplanapprovalrelationquery',
            loadComponent: () => import('./components/masterData/General/programToPlanApprovalRelation/programToPlanApprovalRelationQuery/programToPlanApprovalRelationQuery.component').then(m => m.ProgramToPlanApprovalRelationQuery)
          },
          {
            path: 'programtoplanapprovalrelationlist',
            loadComponent: () => import('./components/masterData/General/programToPlanApprovalRelation/programToPlanApprovalRelationList/programToPlanApprovalRelationList.component').then(m => m.ProgramToPlanApprovalRelationList)
          },
          {
            path: 'programtoplanapprovalrelationformview',
            loadComponent: () => import('./components/masterData/General/programToPlanApprovalRelation/programToPlanApprovalRelationFormView/programToPlanApprovalRelationFormView.component').then(m => m.ProgramToPlanApprovalRelationFormView)
          }
        ]
      },
      {
        path: 'projecttoplanapprovalrelation',
        loadComponent: () => import('./components/masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.component').then(m => m.ProjectToPlanApprovalRelation),
        children: [
          {
            path: '',
            redirectTo: 'projecttoplanapprovalrelationquery',
            pathMatch: 'full'
          },
          {
            path: 'projecttoplanapprovalrelationquery',
            loadComponent: () => import('./components/masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelationQuery/projectToPlanApprovalRelationQuery.component').then(m => m.ProjectToPlanApprovalRelationQuery)
          },
          {
            path: 'projecttoplanapprovalrelationlist',
            loadComponent: () => import('./components/masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelationList/projectToPlanApprovalRelationList.component').then(m => m.ProjectToPlanApprovalRelationList)
          },
          {
            path: 'projecttoplanapprovalrelationformview',
            loadComponent: () => import('./components/masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelationFormView/projectToPlanApprovalRelationFormView.component').then(m => m.ProjectToPlanApprovalRelationFormView)
          }
        ]
      },
      {
        path: 'receivinginspection',
        loadComponent: () => import('./components/receivingInspection/receivingInspection.component').then(m => m.ReceivingInspection)
      },
      {
        path: 'riinspectionleveltolotqty',
        loadComponent: () => import('./components/receivingInspection/inspectionLevelToLotQty/inspectionLevelToLotQty.component').then(m => m.InspectionLevelToLotQty),
        children: [
          {
            path: '',
            redirectTo: 'inspectionlevellist',
            pathMatch: 'full'
          },
          {
            path: 'inspectionlevellist',
            loadComponent: () => import('./components/receivingInspection/inspectionLevelToLotQty/inspectionLevelList/inspectionLevelList.component').then(m => m.InspectionLevelList)
          },
          {
            path: 'inspectionlevellotqtyrel',
            loadComponent: () => import('./components/receivingInspection/inspectionLevelToLotQty/inspectionLevelLotQtyRel/inspectionlevellotqtyrel.component').then(m => m.Inspectionlevellotqtyrel)
          }
        ]
      },
      {
        path: 'rimaintenance',
        loadComponent: () => import('./components/riMaintenance/riMaintenance.component').then(m => m.RiMaintenanceComponent)
      },
      {
        path: 'riskmanagement',
        loadComponent: () => import('./components/riskManagement/riskManagement.component').then(m => m.RiskManagementComponent)
      },
      {
        path: 'serialassign',
        loadComponent: () => import('./components/serialAssign/serialAssign.component').then(m => m.SerialAssignComponent)
      },
      {
        path: 'sfedashboard',
        loadComponent: () => import('./components/sfeDashboard/sfeDashboard.component').then(m => m.SfeDashboard)
      },
      {
        path: 'serialnumberassignments',
        loadComponent: () => import('./components/serializedTestInspection/snGeneral/serialNumAssignments/serialNumAssignments.component').then(m => m.SerialNumAssignments)
      },
      {
        path: 'shop-floor-execution',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./components/shopFloorExecution/sfeList/sfeList.component').then(m => m.SfeListComponent)
          }
        ]
      },
      {
        path: 'snreports',
        loadComponent: () => import('./components/snReports/snReports.component').then(m => m.SnReports)
      },
      {
        path: 'sourceinspection',
        loadComponent: () => import('./components/sourceInspection/sourceInspection.component').then(m => m.SourceInspectionComponent),
        children: [
          {
            path: 'sourceresults',
            loadComponent: () => import('./components/sourceInspection/sourceResults/sourceResults.component').then(m => m.SourceResultsComponent)
          },
          {
            path: 'sourcenccriteriaselect',
            loadComponent: () => import('./components/sourceInspection/sourceNcCriteriaSelect/sourceNcCriteriaSelect.component').then(m => m.SourceNcCriteriaSelectComponent)
          }
        ]
      },
      {
        path: 'specificcriteria',
        loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
        children: [
          {
            path: '',
            redirectTo: 'specificcriteriaquery',
            pathMatch: 'full'
          },
          {
            path: 'specificcriteriaquery',
            loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaQuery/specificCriteriaQuery.component').then(m => m.SpecificCriteriaQuery)
          },
          {
            path: 'specificcriterialist',
            loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
          },
          {
            path: 'specificcriteriaformview',
            loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
          },
          {
            path: 'specificcriteriareview',
            loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
          },
          {
            path: 'specificcriteriausage',
            loadComponent: () => import('./components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
          }
        ]
      },
      {
        path: 'specificcalibration',
        loadComponent: () => import('./components/codeMaintenance/specificCalibration/specificCalibration.component').then(m => m.SpecificCalibrationComponent),
        children: [
          {
            path: '',
            redirectTo: 'specificcalibrationquery',
            pathMatch: 'full'
          },
          {
            path: 'specificcalibrationquery',
            loadComponent: () => import('./components/codeMaintenance/specificCalibration/specificCalibrationQuery/specificCalibrationQuery.component').then(m => m.SpecificCalibrationQueryComponent)
          },
          {
            path: 'specificcalibrationlist',
            loadComponent: () => import('./components/codeMaintenance/specificCalibration/specificCalibrationList/specificCalibrationList.component').then(m => m.SpecificCalibrationListComponent)
          },
          {
            path: 'specificcalibrationdetail',
            loadComponent: () => import('./components/codeMaintenance/specificCalibration/specificCalibrationDetail/specificCalibrationDetail.component').then(m => m.SpecificCalibrationDetailComponent)
          }
        ]
      },
      {
        path: 'statisticalprocesscontrol',
        loadComponent: () => import('./components/statisticalProcessControl/statisticalProcessControl.component').then(m => m.StatisticalProcessControlComponent)
      },
      {
        path: 'suppliercategory',
        loadComponent: () => import('./components/supplierCategory/supplierCategory.component').then(m => m.SupplierCategoryComponent)
      },
      {
        path: 'suppliermanagement',
        loadComponent: () => import('./components/supplierManagement/supplierManagement.component').then(m => m.SupplierManagementComponent)
      },
      {
        path: 'suppliermaster',
        loadComponent: () => import('./components/supplierMaster/supplierMaster.component').then(m => m.SupplierMasterComponent)
      },
      {
        path: 'trainingmanagement',
        loadComponent: () => import('./components/trainingManagement/trainingManagement.component').then(m => m.TrainingManagementComponent),
        children: [
          {
            path: 'tmjobtype',
            loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmJobType/tmJobType.component').then(m => m.TmJobType),
            children: [
              {
                path: '',
                redirectTo: 'tmjobtypequery',
                pathMatch: 'full'
              },
              {
                path: 'tmjobtypequery',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmJobType/tmJobTypeQuery/tmJobTypeQuery.component').then(m => m.TmJobTypeQuery)
              },
              {
                path: 'tmjobtypelist',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmJobType/tmJobTypeList/tmJobTypeList.component').then(m => m.TmJobTypeList)
              },
              {
                path: 'tmjobtypeformview',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmJobType/tmJobTypeFormView/tmJobTypeFormView.component').then(m => m.TmJobTypeFormView)
              }
            ]
          },
          {
            path: 'tmpersonnelclass',
            loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClass.component').then(m => m.TmPersonnelClassComponent),
            children: [
              {
                path: '',
                redirectTo: 'tmpersonnelclassquery',
                pathMatch: 'full'
              },
              {
                path: 'tmpersonnelclassquery',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClassQuery/tmPersonnelClassQuery.component').then(m => m.TmPersonnelClassQuery)
              },
              {
                path: 'tmpersonnelclasslist',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClassList/tmPersonnelClassList.component').then(m => m.TmPersonnelClassList)
              },
              {
                path: 'tmpersonnelclassformview',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClassFormView/tmPersonnelClassFormView.component').then(m => m.TmPersonnelClassFormView)
              }
            ]
          },
          {
            path: 'tmpersonneltype',
            loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelType.component').then(m => m.TmPersonnelType),
            children: [
              {
                path: '',
                redirectTo: 'tmpersonneltypequery',
                pathMatch: 'full'
              },
              {
                path: 'tmpersonneltypequery',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelTypeQuery/tmPersonnelTypeQuery.component').then(m => m.TmPersonnelTypeQuery)
              },
              {
                path: 'tmpersonneltypelist',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelTypeList/tmPersonnelTypeList.component').then(m => m.TmPersonnelTypeList)
              },
              {
                path: 'tmpersonneltypeformview',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelTypeFormView/tmPersonnelTypeFormView.component').then(m => m.TmPersonnelTypeFormView)
              }
            ]
          },
          {
            path: 'tmsetup',
            loadComponent: () => import('./components/trainingManagement/tmAdministration/tmSetup/tmSetup.component').then(m => m.TmSetupComponent),
            children: [
              {
                path: '',
                redirectTo: 'tmsetuplist',
                pathMatch: 'full'
              },
              {
                path: 'tmsetuplist',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmSetup/tmSetupList/tmSetupList.component').then(m => m.TmSetupList)
              },
              {
                path: 'tmsetupcomments',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmSetup/tmSetupComments/tmSetupComments.component').then(m => m.TmSetupComments)
              },
              {
                path: 'tmsetupescalation',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmSetup/tmSetupEscalation/tmSetupEscalation.component').then(m => m.TmSetupEscalation)
              },
              {
                path: 'tmsetupvalidation',
                loadComponent: () => import('./components/trainingManagement/tmAdministration/tmSetup/tmSetupValidation/tmSetupValidation.component').then(m => m.TmSetupValidation)
              }
            ]
          }
        ]
      },
      {
        path: 'temperaturecontrolledmaterial',
        loadComponent: () => import('./components/temperatureControlledMaterial/temperatureControlledMaterial.component').then(m => m.TemperatureControlledMaterialComponent)
      },
      {
        path: 'transfer',
        loadComponent: () => import('./components/transfer/transfer.component').then(m => m.TransferComponent)
      },
      {
        path: 'gtprocess',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess),
        children: [
          {
            path: '',
            redirectTo: 'gtprocesslist',
            pathMatch: 'full'
          },
          {
            path: 'gtprocesslist',
            loadComponent: () => import('./components/gtProcess/gtProcessList/gtProcessList.component').then(m => m.GtProcessListComponent)
          },
          {
            path: 'gtprocessident',
            loadComponent: () => import('./components/gtProcess/gtProcessIdent/gtProcessIdent.component').then(m => m.GtProcessIdent)
          },
          {
            path: 'gtprocesstoolcriteria',
            loadComponent: () => import('./components/gtProcess/gtProcessToolCriteria/gtProcessToolCriteria.component').then(m => m.GtProcessToolCriteria)
          },
          {
            path: 'gtprocesspmresult',
            loadComponent: () => import('./components/gtProcess/gtProcessPmResult/gtProcessPmResult.component').then(m => m.GtProcessPmResult)
          },
          {
            path: 'gtprocesscaliresults',
            loadComponent: () => import('./components/gtProcess/gtResults/gtProcessCaliResults/gtProcessCaliResults.component').then(m => m.GtProcessCaliResultsComponent)
          },
          {
            path: 'gtprocesspmresults',
            loadComponent: () => import('./components/gtProcess/gtResults/gtProcessPmResults/gtProcessPmResults.component').then(m => m.GtProcessPmResultsComponent)
          }
        ]
      },
      {
        path: 'ipinspect',
        loadComponent: () => import('./components/ipInspect/ipInspect.component').then(m => m.IpInspectComponent),
        children: [
          {
            path: 'ipinspectident',
            loadComponent: () => import('./components/ipInspect/ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
          },
          {
            path: 'ipinspectlist',
            loadComponent: () => import('./components/ipInspect/ipInspectList/ipInspectList.component').then(m => m.IpInspectListComponent)
          },
          {
            path: 'ipinspectresult',
            loadComponent: () => import('./components/ipInspect/ipInspectResult/ipInspectResult.component').then(m => m.IpInspectResultComponent)
          },
          {
            path: 'ipinspectinspect',
            loadComponent: () => import('./components/ipInspect/ipInspectInspect/ipInspectInspect.component').then(m => m.IpInspectInspect)
          },
          {
            path: 'ipinspectcreateui',
            loadComponent: () => import('./components/ipInspect/ipInspectCreateUi/ipInspectCreateUi.component').then(m => m.IpInspectCreateUi)
          },
          {
            path: 'iptypelist',
            loadComponent: () => import('./components/ipInspect/ipTypeList/ipTypeList.component').then(m => m.IpTypeList)
          }
        ]
      },
      {
        path: 'ipglobalparams',
        loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParams.component').then(m => m.IpGlobalParams),
        children: [
          {
            path: '',
            redirectTo: 'ipglobalparamshistory',
            pathMatch: 'full'
          },
          {
            path: 'ipglobalparamshistory',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsHistory/ipGlobalParamsHistory.component').then(m => m.IpGlobalParamsHistory)
          },
          {
            path: 'ipglobalparamsactivation',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsActivation/ipGlobalParamsActivation.component').then(m => m.IpGlobalParamsActivation)
          },
          {
            path: 'ipglobalparamsautosampling',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsAutoSampling/ipGlobalParamsAutoSampling.component').then(m => m.IpGlobalParamsAutoSampling)
          },
          {
            path: 'ipglobalparamsvalidation',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsValidation/ipGlobalParamsValidation.component').then(m => m.IpGlobalParamsValidation)
          },
          {
            path: 'ipglobalparamscriteria',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsCriteria/ipGlobalParamsCriteria.component').then(m => m.IpGlobalParamsCriteria)
          },
          {
            path: 'ipglobalparamsdefault',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsDefault/ipGlobalParamsDefault.component').then(m => m.IpGlobalParamsDefault)
          },
          {
            path: 'ipglobalparamscomments',
            loadComponent: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParamsComments/ipGlobalParamsComments.component').then(m => m.IpGlobalParamsComments)
          }
        ]

      },
      {
        path: 'iptypeparams',
        loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParams.component').then(m => m.IpTypeParams),
        children: [
          {
            path: '',
            redirectTo: 'iptypeparamslist',
            pathMatch: 'full'
          },
          {
            path: 'iptypeparamslist',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsList/ipTypeParamsList.component').then(m => m.IpTypeParamsList)
          },
          {
            path: 'iptypeparamsactivation',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsActivation/ipTypeParamsActivation.component').then(m => m.IpTypeParamsActivation)
          },
          {
            path: 'iptypeparamscriteria',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsCriteria/ipTypeParamsCriteria.component').then(m => m.IpTypeParamsCriteria)
          },
          {
            path: 'iptypeparamsdefault',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsDefault/ipTypeParamsDefault.component').then(m => m.IpTypeParamsDefault)
          },
          {
            path: 'iptypeparamsintegration',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsIntegration/ipTypeParamsIntegration.component').then(m => m.IpTypeParamsIntegration)
          },
          {
            path: 'iptypeparamsvalidation',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsValidation/ipTypeParamsValidation.component').then(m => m.IpTypeParamsValidation)
          },
          {
            path: 'iptypeparamsreportsetup',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsReportSetup/ipTypeParamsReportSetup.component').then(m => m.IpTypeParamsReportSetup)
          },
          {
            path: 'iptypeparamsuiconfig',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsUiConfig/ipTypeParamsUiConfig.component').then(m => m.IpTypeParamsUiConfig),
            children: [
              {
                path: '',
                redirectTo: 'ipinspectidentuiconfigidentification',
                pathMatch: 'full'
              },
              {
                path: 'ipinspectidentuiconfigidentification',
                loadComponent: () => import('./components/ipInspect/ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
              },
              {
                path: 'ipinspectcreateuiuiconfigcreate',
                loadComponent: () => import('./components/ipInspect/ipInspectCreateUi/ipInspectCreateUi.component').then(m => m.IpInspectCreateUi)
              }
            ]
          },
          {
            path: 'iptypeparamscomments',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsComments/ipTypeParamsComments.component').then(m => m.IpTypeParamsComments)
          },
          {
            path: 'iptypeparamscodeusage',
            loadComponent: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParamsCodeUsage/ipTypeParamsCodeUsage.component').then(m => m.IpTypeParamsCodeUsage)
          }
        ]

      },
      {
        path: 'ipcommoncriteria',
        loadComponent: () => import('./components/codeMaintenance/ipCommonCriteria/ipCommonCriteria.component').then(m => m.IpCommonCriteria),
        children: [
          {
            path: '',
            redirectTo: 'ipcommoncriteriaquery',
            pathMatch: 'full'
          },
          {
            path: 'ipcommoncriteriaquery',
            loadComponent: () => import('./components/codeMaintenance/ipCommonCriteria/ipCommonCriteriaQuery/ipCommonCriteriaQuery.component').then(m => m.IpCommonCriteriaQuery)
          },
          {
            path: 'ipcommoncriterialist',
            loadComponent: () => import('./components/codeMaintenance/ipCommonCriteria/ipCommonCriteriaList/ipCommonCriteriaList.component').then(m => m.IpCommonCriterialist)
          },
          {
            path: 'ipcommoncriteriadetail',
            loadComponent: () => import('./components/codeMaintenance/ipCommonCriteria/ipCommonCriteriaDetail/ipCommonCriteriaDetail.component').then(m => m.IpCommonCriteriaDetail)
          },
          {
            path: 'ipcommoncriteriareview',
            loadComponent: () => import('./components/codeMaintenance/ipCommonCriteria/ipCommonCriteriaReview/ipCommonCriteriaReview.component').then(m => m.IpCommonCriteriaReview)
          }
        ]
      },
      {
        path: 'ipcommoditytocommonrelation',
        loadComponent: () => import('./components/ipCommidityToCommonRelation/commodityToCommonRelation.component').then(m => m.CommodityToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'commoditytocommonquery',
            pathMatch: 'full'
          },
          {
            path: 'commoditytocommonquery',
            loadComponent: () => import('./components/ipCommidityToCommonRelation/commodityToCommonRelationQuery/commodityToCommonRelationQuery.component').then(m => m.CommodityToCommonQuery)
          },
          {
            path: 'commoditytocommonlist',
            loadComponent: () => import('./components/ipCommidityToCommonRelation/commodityToCommonRelationList/commodityToCommonRelationList.component').then(m => m.CommodityToCommonList)
          },
          {
            path: 'commoditytocommoncriteria',
            loadComponent: () => import('./components/ipCommidityToCommonRelation/commodityToCommonRelationFormView/commodityToCommonRelationFormView.component').then(m => m.CommodityToCommonCriteria)
          }
        ]
      },
      {
        path: 'operationtocommonrelation',
        loadComponent: () => import('./components/operationToCommonRelation/operationToCommonRelation.component').then(m => m.OperationToCommonRelation),
        children: [
          {
            path: '',
            redirectTo: 'operationtocommonquery',
            pathMatch: 'full'
          },
          {
            path: 'operationtocommonquery',
            loadComponent: () => import('./components/operationToCommonRelation/operationToCommonQuery/operationToCommonQuery.component').then(m => m.OperationToCommonQuery)
          },
          {
            path: 'operationtocommonlist',
            loadComponent: () => import('./components/operationToCommonRelation/operationToCommonList/operationToCommonList.component').then(m => m.OperationToCommonList)
          },
          {
            path: 'operationtocommoncriteria',
            loadComponent: () => import('./components/operationToCommonRelation/operationToCommonCrit/operationToCommonCrit.component').then(m => m.OperationToCommonCrit)
          }
        ]
      },
      {
        path: 'firstpassyield',
        loadComponent: () => import('./components/ipInspect/ipReport/firstPassYield/firstPassYield.component').then(m => m.FirstPassYield)
      },
      {
        path: 'ipfai',
        loadComponent: () => import('./components/ipInspect/ipReport/ipFai/ipFai.component').then(m => m.IpFai)
      },
      {
        path: 'iplotcertificationletter',
        loadComponent: () => import('./components/ipInspect/ipReport/ipLotCertificationLetter/ipLotCertificationLetter.component').then(m => m.IpLotCertificationLetter)
      },
      {
        path: 'logevents',
        loadComponent: () => import('./components/logEvents/logEvents.component').then(m => m.LogEvents)
      },
      {
        path: 'processmonthlyresults',
        loadComponent: () => import('./components/processMonthlyResults/processMonthlyResults.component').then(m => m.ProcessMonthlyResults)
      },
      {
        path: 'processcommonrelation',
        loadComponent: () => import('./components/processToCommonRelation/processToCommonRelation.component').then(m => m.ProcessToCommonRelation)
      },
      {
        path: 'operationcommonrelation',
        loadComponent: () => import('./components/operationToCommonRelation/operationToCommonRelation.component').then(m => m.OperationToCommonRelation)
      },
      {
        path: 'receivinginspection',
        loadComponent: () => import('./components/receivingInspection/receivingInspection.component').then(m => m.ReceivingInspection)
      },
      {
        path: 'rimaintenance',
        loadComponent: () => import('./components/riMaintenance/riMaintenance.component').then(m => m.RiMaintenanceComponent)
      },
      {
        path: 'riskmanagement',
        loadComponent: () => import('./components/riskManagement/riskManagement.component').then(m => m.RiskManagementComponent)
      },
      {
        path: 'serialassign',
        loadComponent: () => import('./components/serialAssign/serialAssign.component').then(m => m.SerialAssignComponent)
      },
      {
        path: 'sfedashboard',
        loadComponent: () => import('./components/sfeDashboard/sfeDashboard.component').then(m => m.SfeDashboard)
      },
      {
        path: 'serialnumberassignments',
        loadComponent: () => import('./components/serializedTestInspection/snGeneral/serialNumAssignments/serialNumAssignments.component').then(m => m.SerialNumAssignments)
      },
      {
        path: 'shop-floor-execution',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./components/shopFloorExecution/sfeList/sfeList.component').then(m => m.SfeListComponent)
          }
        ]
      },
      {
        path: 'shopfloorexecution',
        loadComponent: () => import('./components/shopFloorExecution/shopFloorExecution.component').then(m => m.ShopFloorExecutionComponent),
        children: [
          {
            path: 'sfelist',
            loadComponent: () => import('./components/shopFloorExecution/sfeList/sfeList.component').then(m => m.SfeListComponent)
          },
          {
            path: 'sfeoperations',
            loadComponent: () => import('./components/shopFloorExecution/sfeOperations/sfeOperations.component').then(m => m.SfeOperationsComponent)
          },
          {
            path: 'sfeorderstatus',
            loadComponent: () => import('./components/shopFloorExecution/sfeOrderStatus/sfeOrderStatus.component').then(m => m.SfeOrderStatusComponent)
          },
          {
            path: 'sfeinstructions',
            loadComponent: () => import('./components/shopFloorExecution/sfeInstructions/sfeInstructions.component').then(m => m.SfeInstructionsComponent)
          },
          {
            path: 'sfetestinspect',
            loadComponent: () => import('./components/shopFloorExecution/sfeTestInspect/sfeTestInspect.component').then(m => m.SfeTestInspectComponent),
            children: [
              {
                path: 'sfetestinspectcreate',
                loadComponent: () => import('./components/shopFloorExecution/sfeTestInspect/sfeTestInspectCreate/sfeTestInspectCreate.component').then(m => m.SfeTestInspectCreateComponent)
              },
              {
                path: 'sfetestinspectnccreate',
                loadComponent: () => import('./components/shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.component').then(m => m.SfeTestInspectNcCreateComponent)
              },
              {
                path: 'sfetestinspectlist',
                loadComponent: () => import('./components/shopFloorExecution/sfeTestInspect/sfeTestInspectList/sfeTestInspectList.component').then(m => m.SfeTestInspectListComponent)
              }
            ]
          },
          {
            path: 'sfeipinspect',
            loadComponent: () => import('./components/ipInspect/ipInspect.component').then(m => m.IpInspectComponent),
            children: [
              {
                path: 'sfeipinspectident',
                loadComponent: () => import('./components/ipInspect/ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
              },
              {
                path: 'sfeipinspectlist',
                loadComponent: () => import('./components/ipInspect/ipInspectList/ipInspectList.component').then(m => m.IpInspectListComponent)
              },
              {
                path: 'sfeipinspectresult',
                loadComponent: () => import('./components/ipInspect/ipInspectResult/ipInspectResult.component').then(m => m.IpInspectResultComponent)
              },
              {
                path: 'sfeipinspectinspect',
                loadComponent: () => import('./components/ipInspect/ipInspectInspect/ipInspectInspect.component').then(m => m.IpInspectInspect)
              }
            ]
          },
          {
            path: 'sfenonconformance',
            loadComponent: () => import('./components/nonconformance/nonconformance.component').then(m => m.NonconformanceComponent),
            children: [
              {
                path: 'sfenctaskplan',
                loadComponent: () => import('./components/nonconformance/ncTaskPlan/ncTaskPlan.component').then(m => m.NcTaskPlanComponent)
              },
              {
                path: 'sfenclist',
                loadComponent: () => import('./components/nonconformance/ncList/ncList.component').then(m => m.NcListComponent)
              },
              {
                path: 'sfencdisposition',
                loadComponent: () => import('./components/nonconformance/ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
              },
              {
                path: 'sfencclosure',
                loadComponent: () => import('./components/nonconformance/ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
              },
              {
                path: 'sfenccausecorrectiveaction',
                loadComponent: () => import('./components/nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
              },
              {
                path: 'sfencapprovals',
                loadComponent: () => import('./components/nonconformance/ncApprovals/ncApprovals.component').then(m => m.NcApprovalsComponent)
              },
              {
                path: 'sfencactionhistory',
                loadComponent: () => import('./components/nonconformance/ncActionHistory/ncActionHistory.component').then(m => m.NcActionHistoryComponent)
              },
              {
                path: 'sfencidentification',
                loadComponent: () => import('./components/nonconformance/ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
              },
              {
                path: 'sfencdiscrepancy',
                loadComponent: () => import('./components/nonconformance/ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
              }
            ]
          },
          {
            path: 'sfetraceableconfiguration',
            loadComponent: () => import('./components/traceableConfiguration/traceableConfiguration.component').then(m => m.TraceableConfiguration),
            children: [
              {
                path: 'sfetcmassdataentry',
                loadComponent: () => import('./components/traceableConfiguration/tcMassDataEntry/tcMassDataEntry.component').then(m => m.TcMassDataEntry)
              },
              {
                path: 'sfetclist',
                loadComponent: () => import('./components/traceableConfiguration/tcList/tcList.component').then(m => m.TcList)
              },
              {
                path: 'sfedeviceapproval',
                loadComponent: () => import('./components/traceableConfiguration/deviceApproval/deviceApproval.component').then(m => m.DeviceApproval)
              },
              {
                path: 'sfetcdetail',
                loadComponent: () => import('./components/traceableConfiguration/tcDetail/tcDetail.component').then(m => m.TcDetail)
              },
              {
                path: 'sfetcmanageindenture',
                loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent),
                children: [
                  {
                    path: 'sfetcmanageindentureconfig',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.component').then(m => m.TcManageIndentureConfigComponent)
                  },
                  {
                    path: 'sfetcmanageindenturedm',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.component').then(m => m.TcManageIndentureDmComponent)
                  },
                  {
                    path: 'sfetcmanageindentureip',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.component').then(m => m.TcManageIndentureIpComponent)
                  },
                  {
                    path: 'sfetcmanageindenturenc',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.component').then(m => m.TcManageIndentureNcComponent)
                  },
                  {
                    path: 'sfetcmanageindentureri',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.component').then(m => m.TcManageIndentureRiComponent)
                  },
                  {
                    path: 'sfetcmanageindenturerouting',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.component').then(m => m.TcManageIndentureRoutingComponent)
                  },
                  {
                    path: 'sfetcmanageindentureti',
                    loadComponent: () => import('./components/traceableConfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.component').then(m => m.TcManageIndentureTiComponent)
                  }
                ]
              }
            ]
          },
          {
            path: 'sfetransactions',
            loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.component').then(m => m.TraceableElementTransactions),
            children: [
              {
                path: 'sfetraceableelementtransactionsformview',
                loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.component').then(m => m.TraceableElementTransactionsFormView)
              },
              {
                path: 'sfetraceableelementtransactionslist',
                loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.component').then(m => m.TraceableElementTransactionsList)
              }
            ]
          },
        ]
      },
      {
        path: 'snreports',
        loadComponent: () => import('./components/snReports/snReports.component').then(m => m.SnReports)
      },
      {
        path: 'sourceinspection',
        loadComponent: () => import('./components/sourceInspection/sourceInspection.component').then(m => m.SourceInspectionComponent),
        children: [
          {
            path: 'sourceresults',
            loadComponent: () => import('./components/sourceInspection/sourceResults/sourceResults.component').then(m => m.SourceResultsComponent)
          },
          {
            path: 'sourcenccriteriaselect',
            loadComponent: () => import('./components/sourceInspection/sourceNcCriteriaSelect/sourceNcCriteriaSelect.component').then(m => m.SourceNcCriteriaSelectComponent)
          }
        ]
      },
      {
        path: 'statisticalprocesscontrol',
        loadComponent: () => import('./components/statisticalProcessControl/statisticalProcessControl.component').then(m => m.StatisticalProcessControlComponent)
      },
      {
        path: 'suppliercategory',
        loadComponent: () => import('./components/supplierCategory/supplierCategory.component').then(m => m.SupplierCategoryComponent)
      },
      {
        path: 'suppliermanagement',
        loadComponent: () => import('./components/supplierManagement/supplierManagement.component').then(m => m.SupplierManagementComponent)
      },
      {
        path: 'suppliermaster',
        loadComponent: () => import('./components/supplierMaster/supplierMaster.component').then(m => m.SupplierMasterComponent)
      },
      {
        path: 'temperaturecontrolledmaterial',
        loadComponent: () => import('./components/temperatureControlledMaterial/temperatureControlledMaterial.component').then(m => m.TemperatureControlledMaterialComponent)
      },
      {
        path: 'testinspect',
        children: [
          {
            path: 'testinspectcreate',
            redirectTo: '/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate',
            pathMatch: 'full'
          },
          {
            path: 'testinspectnccreate',
            redirectTo: '/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate',
            pathMatch: 'full'
          }
        ]
      },
      {
        path: 'traceableelementtransactions',
        loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.component').then(m => m.TraceableElementTransactions),
        children: [
          {
            path: 'traceableelementtransactionsformview',
            loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.component').then(m => m.TraceableElementTransactionsFormView)
          },
          {
            path: 'traceableelementtransactionslist',
            loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.component').then(m => m.TraceableElementTransactionsList)
          },
          {
            path: 'traceableelementtransactionsquery',
            loadComponent: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsQuery/traceableElementTransactionsQuery.component').then(m => m.TraceableElementTransactionsQuery)
          }
        ]
      },
      {
        path: 'workordertraveller',
        loadComponent: () => import('./components/workOrderTraveller/workOrderTraveller.component').then(m => m.WorkOrderTraveller)
      },
      
      // Additional Critical Business Workflow Modules - removed (components not found)
      
      // Additional Enterprise-Scale Modules - removed (components not found)
      {
        path: 'accesscontrol',
        loadComponent: () => import('./components/accessControl/accessControl.component').then(m => m.AccessControlComponent),
        children: [
          {
            path: '',
            redirectTo: 'login-id',
            pathMatch: 'full'
          },
          
          // Login ID Module - Expanded Implementation
          {
            path: 'loginid',
            loadComponent: () => import('./components/accessControl/loginId/loginId.component').then(m => m.LoginIdComponent),
            children: [
              {
                path: '',
                redirectTo: 'loginidquery',
                pathMatch: 'full'
              },
              {
                path: 'loginidquery',
                loadComponent: () => import('./components/accessControl/loginId/loginIdQuery/loginIdQuery.component').then(m => m.LoginIdQueryComponent)
              },
              {
                path: 'loginidlist',
                loadComponent: () => import('./components/accessControl/loginId/loginIdList/loginIdList.component').then(m => m.LoginIdListComponent)
              },
              {
                path: 'loginiddetails',
                loadComponent: () => import('./components/accessControl/loginId/loginIdDetails/loginIdDetails.component').then(m => m.LoginIdDetailsComponent)
              },
              {
                path: 'currentbusinessunit',
                loadComponent: () => import('./components/accessControl/loginId/currenBusinessUnit/currentBusinessUnit.component').then(m => m.CurrentBusinessUnitComponent)
              },
              {
                path: 'exportlicenselist',
                loadComponent: () => import('./components/accessControl/loginId/exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseListComponent)
              },
              {
                path: 'loginidprogramcodeaccess',
                loadComponent: () => import('./components/accessControl/loginId/loginIdProgramCodeAccess/loginIdProgramCodeAccess.component').then(m => m.LoginIdProgramCodeAccessComponent)
              },
              {
                path: 'loginidprojectaccess',
                loadComponent: () => import('./components/accessControl/loginId/loginIdProjectAccess/loginIdProjectAccess.component').then(m => m.LoginIdProjectAccessComponent)
              },
              {
                path: 'loginidsupplieraccess',
                loadComponent: () => import('./components/accessControl/loginId/loginIdSupplierAccess/loginIdSupplierAccess.component').then(m => m.loginIdSupplierAccessComponent)
              },
              {
                path: 'loginidsecuritygrouplist',
                loadComponent: () => import('./components/accessControl/loginId/securityGroupList/securityGroupList.component').then(m => m.SecurityGroupListComponent)
              }
            ]
          },

          // Business Unit Setup - Critical Enterprise Module (Planned Implementation)
          {
            path: 'businessunitsetup',
            loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitSetup.component').then(m => m.BusinessUnitSetupComponent),
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full'
              },
              {
                path: 'list',
                loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitList/businessUnitList.component').then(m => m.BusinessUnitListComponent)
              },
              {
                path: 'businessunitactivation',
                loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitActivation/businessUnitActivation.component').then(m => m.BusinessUnitActivationComponent)
              },
              {
                path: 'businessunitsetupdetails',
                loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitSetupDetails/businessUnitSetupDetails.component').then(m => m.BusinessUnitSetupDetailsComponent)
              },
              {
                path: 'businessunitintegration',
                loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitIntegration/businessUnitIntegration.component').then(m => m.BusinessUnitIntegrationComponent)
              },
              // Business Unit Cron Scheduler - 6-level deep nesting
              {
                path: 'businessunitcronscheduler',
                loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitCronSchedular.component').then(m => m.BusinessUnitCronSchedularComponent),
                children: [
                  {
                    path: '',
                    redirectTo: 'businessunitautosampling',
                    pathMatch: 'full'
                  },
                  {
                    path: 'businessunitautosampling',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitAutoSampling/businessUnitAutoSampling.component').then(m => m.BusinessUnitAutoSamplingComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitAutoSampling/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitAutoSampling/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      }
                    ]
                  },
                  {
                    path: 'businessunitdpmresults',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/BusinessUnitDpmResults/businessUnitDpmResults.component').then(m => m.BusinessUnitDpmResultsComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/BusinessUnitDpmResults/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/BusinessUnitDpmResults/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      }
                    ]
                  },
                  {
                    path: 'businessunitemailintegration',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitEmailIntegration/businessUnitEmailIntegration.component').then(m => m.BusinessUnitEmailIntegrationComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'emailintegrationsmtpconfig',
                        pathMatch: 'full'
                      },
                      {
                        path: 'emailintegrationsmtpconfig',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationSmtpConfiguration/emailIntegrationSmtpConfiguration.component').then(m => m.EmailIntegrationSmtpConfigurationComponent)
                      },
                      {
                        path: 'emailintegrationeventviewer',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEventViewer/emailIntegrationEventViewer.component').then(m => m.EmailIntegrationEventViewerComponent)
                      },
                      {
                        path: 'emailintegrationescalation',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEscalation/emailIntegrationEscalation.component').then(m => m.EmailIntegrationEscalationComponent),
                        children: [
                          {
                            path: '',
                            redirectTo: 'schedule',
                            pathMatch: 'full'
                          },
                          {
                            path: 'schedule',
                            loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEscalation/schedule/schedule.component').then(m => m.ScheduleComponent)
                          },
                          {
                            path: 'agentlog',
                            loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEscalation/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                          }
                        ]
                      }
                    ]
                  },
                  {
                    path: 'businessunitlabordatasync',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitLaborDataSync/businessUnitLaborDataSync.component').then(m => m.BusinessUnitLaborDataSyncComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitLaborDataSync/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitLaborDataSync/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      },
                      {
                        path: 'maintainence',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitLaborDataSync/maintainence/maintainence.component').then(m => m.MaintainenceComponent)
                      },
                      {
                        path: 'options',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitLaborDataSync/options/options.component').then(m => m.OptionsComponent)
                      }
                    ]
                  },
                  {
                    path: 'businessunitletterdistribution',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/BusinessUnitLetterDistribution/businessUnitLetterDistribution.component').then(m => m.BusinessUnitLetterDistributionComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/BusinessUnitLetterDistribution/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/BusinessUnitLetterDistribution/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      }
                    ]
                  },
                  {
                    path: 'businessunitpodetail',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitPoDetail/businessUnitPoDetail.component').then(m => m.BusinessUnitPoDetailComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitPoDetail/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitPoDetail/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      },
                      {
                        path: 'options',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitPoDetail/options/options.component').then(m => m.OptionsComponent)
                      }
                    ]
                  },
                  {
                    path: 'businessunitriroutings',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitRiRoutings/businessUnitRiRoutings.component').then(m => m.BusinessUnitRiRoutingsComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitRiRoutings/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitRiRoutings/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      },
                      {
                        path: 'options',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitRiRoutings/options/options.component').then(m => m.OptionsComponent)
                      }
                    ]
                  },
                  {
                    path: 'businessunitsrmonthlyresult',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitSrMonthlyResult/businessUnitSrMonthlyResult.component').then(m => m.BusinessUnitSrMonthlyResultComponent),
                    children: [
                      {
                        path: '',
                        redirectTo: 'schedule',
                        pathMatch: 'full'
                      },
                      {
                        path: 'schedule',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitSrMonthlyResult/schedule/schedule.component').then(m => m.ScheduleComponent)
                      },
                      {
                        path: 'agentlog',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitSrMonthlyResult/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                      },
                      {
                        path: 'calculatesr',
                        loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitSrMonthlyResult/calculateSr/calculateSr.component').then(m => m.CalculateSrComponent)
                      }
                    ]
                  }
                ]
              },
              // Business Unit Interface Module
              {
                path: 'businessunitinterface',
                loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitInterface/businessUnitInterface.component').then(m => m.BusinessUnitInterfaceComponent),
                children: [
                  {
                    path: '',
                    redirectTo: 'businessunitgeneralinterface',
                    pathMatch: 'full'
                  },
                  {
                    path: 'businessunitgeneralinterface',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitInterface/businessUnitGeneralInterface/businessUnitGeneralInterface.component').then(m => m.BusinessUnitGeneralInterfaceComponent)
                  },
                  {
                    path: 'businessunitautomationinterface',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitInterface/businessUnitAutomationInterface/businessUnitAutomationInterface.component').then(m => m.BusinessUnitAutomationInterfaceComponent)
                  },
                  {
                    path: 'businessunitdeltekinterface',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitInterface/businessUnitDeltekInterface/businessUnitDeltekInterface.component').then(m => m.BusinessUnitDeltekInterfaceComponent)
                  },
                  {
                    path: 'businessunitoracleinterface',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitInterface/businessUnitOracleInterface/businessUnitOracleInterface.component').then(m => m.BusinessUnitOracleInterfaceComponent)
                  },
                  {
                    path: 'businessunitoutboundinterface',
                    loadComponent: () => import('./components/accessControl/businessUnitSetup/businessUnitInterface/businessUnitOutboundInterface/businessUnitOutboundInterface.component').then(m => m.BusinessUnitOutboundInterfaceComponent)
                  }
                ]
              }
            ]
          },

          // AC Security Group - Critical Security Module
          {
            path: 'acsecuritygroup',
            loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.component').then(m => m.AcSecurityGroupComponent),
            children: [
              {
                path: '',
                redirectTo: 'acsecuritygroupquery',
                pathMatch: 'full'
              },
              {
                path: 'acsecuritygroupquery',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupQuery/acSecurityGroupQuery.component').then(m => m.AcSecurityGroupQueryComponent)
              },
              {
                path: 'acsecuritygrouplist',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupList/acSecurityGroupList.component').then(m => m.AcSecurityGroupListComponent)
              },
              {
                path: 'acsecuritygrouploginid',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupLoginId/acSecurityGroupLoginId.component').then(m => m.AcSecurityGroupLoginIdComponent)
              },
              {
                path: 'acsecuritygroupsecurityview',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupSecurityView/acSecurityGroupSecurityView.component').then(m => m.AcSecurityGroupSecurityViewComponent)
              },
              {
                path: 'acsecuritygroupapprovalrel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupApprovalRel/acSecurityGroupApprovalRel.component').then(m => m.AcSecurityGroupApprovalRelComponent)
              },
              {
                path: 'acsecuritygroupcmtyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupCmTypeRel/acSecurityGroupCmTypeRel.component').then(m => m.AcSecurityGroupCmTypeRelComponent)
              },
              {
                path: 'acsecuritygroupdispcdrel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupDispCdRel/acSecurityGroupDispCdRel.component').then(m => m.AcSecurityGroupDispCdRelComponent)
              },
              {
                path: 'acsecuritygroupdmtyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupDmTypeRel/acSecurityGroupDmTypeRel.component').then(m => m.AcSecurityGroupDmTypeRelComponent)
              },
              {
                path: 'acsecuritygroupfmetyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupFmETypeRel/acSecurityGroupFmETypeRel.component').then(m => m.AcSecurityGroupFmeTypeRelComponent)
              },
              {
                path: 'acsecuritygroupgttyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupGtTypeRel/acSecurityGroupGtTypeRel.component').then(m => m.AcSecurityGroupGtTypeRelComponent)
              },
              {
                path: 'acsecuritygroupnctyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupNcTypeRel/acSecurityGroupNcTypeRel.component').then(m => m.AcSecurityGroupNcTypeRelComponent)
              },
              {
                path: 'acsecuritygrouprsktyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupRskTypeRel/acSecurityGroupRskTypeRel.component').then(m => m.AcSecurityGroupRskTypeRelComponent)
              },
              {
                path: 'acsecuritygroupsprtyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupSprTypeRel/acSecurityGroupSprTypeRel.component').then(m => m.AcSecurityGroupSprTypeRelComponent)
              },
              {
                path: 'acsecuritygroupcatyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupCaTypeRel/acSecurityGroupCaTypeRel.component').then(m => m.AcSecurityGroupCaTypeRelComponent)
              },
              {
                path: 'acsecuritygroupamtyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupAmTypeRel/acSecurityGroupAmTypeRel.component').then(m => m.AcSecurityGroupAmTypeRelComponent)
              },
              {
                path: 'acsecuritygroupchtyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupChTypeRel/acSecurityGroupChTypeRel.component').then(m => m.AcSecurityGroupChTypeRelComponent)
              },
              {
                path: 'acsecuritygroupapqtyperel',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupApqTypeRel/acSecurityGroupApqTypeRel.component').then(m => m.AcSecurityGroupApqTypeRelComponent)
              },
              {
                path: 'itemmasteruiconfig',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/itemMasterUiConfig/itemMasterUiConfig.component').then(m => m.ItemMasterUiConfigComponent)
              }
            ]
          },

          // AC Work Day Module
          {
            path: 'acworkday',
            loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/acWorkDay/acWorkDay.component').then(m => m.AcWorkDay),
            children: [
              {
                path: '',
                redirectTo: 'acworkdaylist',
                pathMatch: 'full'
              },
              {
                path: 'acworkdaylist',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/acWorkDay/acWorkDayList/acWorkDayList.component').then(m => m.AcWorkDayList)
              },
              {
                path: 'acworkdayformview',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/acWorkDay/acWorkDayFormView/acWorkDayFormView.component').then(m => m.AcWorkDayFormView)
              }
            ]
          },

          // Global Product Parameters Module
          {
            path: 'globalproductparameters',
            loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParameters.component').then(m => m.GlobalProductParametersComponent),
            children: [
              {
                path: '',
                redirectTo: 'globalproductparametersactivation',
                pathMatch: 'full'
              },
              {
                path: 'globalproductparametersactivation',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParametersActivation/globalProductParametersActivation.component').then(m => m.GlobalProductParametersActivationComponent)
              },
              {
                path: 'globalproductparameterscomment',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParametersComment/globalProductParametersComment.component').then(m => m.GlobalProductParametersCommentComponent)
              },
              {
                path: 'globalproductparameterscompanysetup',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParametersCompanySetup/globalProductParametersCompanySetup.component').then(m => m.GlobalProductParametersCompanySetupComponent)
              },
              {
                path: 'globalproductparametersdmviewerlist',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParametersDmViewerList/globalProductParametersDmViewerList.component').then(m => m.GlobalProductParametersDmViewerListComponent)
              },
              {
                path: 'globalproductparametershistory',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParametersHistory/globalProductParametersHistory.component').then(m => m.GlobalProductParametersHistoryComponent)
              },
              {
                path: 'globalproductparameterspasswordrequirements',
                loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParametersPasswordRequirements/globalProductParametersPasswordRequirements.component').then(m => m.GlobalProductParametersPasswordRequirementsComponent)
              }
            ]
          },

          // Menu Item Access - Security Critical
          {
            path: 'menuitemaccess',
            loadComponent: () => import('./components/accessControl/menuItemAccess/menuItemAccess.component').then(m => m.MenuItemAccess),
            children: [
              {
                path: '',
                redirectTo: 'securitygrouplist',
                pathMatch: 'full'
              },
              {
                path: 'menuitemaccessdetails',
                loadComponent: () => import('./components/accessControl/menuItemAccess/menuItemAccessDetails/menuItemAccessDetails.component').then(m => m.MenuItemAccessDetails)
              },
              {
                path: 'securitygrouplist',
                loadComponent: () => import('./components/accessControl/menuItemAccess/securityGroupList/securityGroupList.component').then(m => m.SecurityGroupList)
              }
            ]
          },

          // List route for Access Control - removed (component not found)

          // Transaction Log - Audit Critical
          {
            path: 'transactionlog',
            loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/transactionLog/transactionLog.component').then(m => m.TransactionLog),
            children: [
              {
                path: '',
                redirectTo: 'transactionlogquery',
                pathMatch: 'full'
              },
              {
                path: 'transactionlogquery',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/transactionLog/transactionLogQuery/transactionLogQuery.component').then(m => m.TransactionLogQuery)
              },
              {
                path: 'transactionloglist',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/transactionLog/transactionLogList/transactionLogList.component').then(m => m.TransactionLogList)
              }
            ]
          },

          // Logged In Users - System Monitoring
          {
            path: 'loggedinusers',
            loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsers.component').then(m => m.LoggedInUsersComponent),
            children: [
              {
                path: '',
                redirectTo: 'loggedinuserslist',
                pathMatch: 'full'
              },
              {
                path: 'loggedinuserslist',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsersList/loggedInUsersList.component').then(m => m.LoggedInUsersListComponent)
              },
              {
                path: 'loggedinuserschart',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsersChart/loggedInUsersChart.component').then(m => m.LoggedInUsersChartComponent)
              }
            ]
          },
          
          // Mass Document Reassignment - Critical Business Process
          {
            path: 'massdocreassignment',
            loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignment.component').then(m => m.MassDocReassignment),
            children: [
              {
                path: '',
                redirectTo: 'massdocreassignmentquery',
                pathMatch: 'full'
              },
              {
                path: 'massdocreassignmentquery',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignmentQuery/massDocReassignmentQuery.component').then(m => m.MassDocReassignmentQuery)
              },
              {
                path: 'massdocreassignmentlist',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignmentList/massDocReassignmentList.component').then(m => m.MassDocReassignmentList)
              },
              {
                path: 'massdocreassignmentformview',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignmentFormView/massDocReassignmentFormView.component').then(m => m.MassDocReassignmentFormView)
              }
            ]
          },
          
          // Message of the Day - System Communication
          {
            path: 'motd',
            loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/motd/motd.component').then(m => m.Motd),
            children: [
              {
                path: '',
                redirectTo: 'motdquery',
                pathMatch: 'full'
              },
              {
                path: 'motdquery',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/motd/motdQuery/motdQuery.component').then(m => m.MotdQuery)
              },
              {
                path: 'motdlist',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/motd/motdList/motdList.component').then(m => m.MotdList)
              },
              {
                path: 'motddetail',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/motd/motddetail/motdDetail.component').then(m => m.MotdDetail)
              },
              {
                path: 'motdpopup',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/motd/motdPopUp/motdPopUp.component').then(m => m.MotdPopUp)
              }
            ]
          },

          // Additional Critical Routes
          {
            path: 'serverlogmaintenance',
            loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/serverLogMaintenance/serverLogMaintenance.component').then(m => m.ServerLogMaintenance)
          },
          {
            path: 'importexportbusettings',
            loadComponent: () => import('./components/accessControl/acAdministration/acProductSetup/importExportBuSettings/importExportBuSettings.component').then(m => m.ImportExportBuSettingsComponent)
          }
        ]
      },
      
      // CM Reports - Change Management Reports
      {
        path: 'cmreports/cmtrackingreport',
        loadComponent: () => import('./components/changeManagement/cmReports/cmTrackingReport/cmTrackingReport.component').then(m => m.CmTrackingReport)
      },
      
      // Code Maintenance - Change Classification
      {
        path: 'codemaintenance/changeclassification',
        loadComponent: () => import('./components/codeMaintenance/changeClassification/changeClassification.component').then(m => m.ChangeClassification),
        children: [
          {
            path: '',
            redirectTo: 'changeclassificationquery',
            pathMatch: 'full'
          },
          {
            path: 'changeclassificationquery',
            loadComponent: () => import('./components/codeMaintenance/changeClassification/changeClassificationQuery/changeClassificationQuery.component').then(m => m.ChangeClassificationQuery)
          },
          {
            path: 'changeclassificationlist',
            loadComponent: () => import('./components/codeMaintenance/changeClassification/changeClassificationList/changeClassificationList.component').then(m => m.ChangeClassificationList)
          },
          {
            path: 'changeclassificationformview',
            loadComponent: () => import('./components/codeMaintenance/changeClassification/changeClassificationFormView/changeClassificationFormView.component').then(m => m.ChangeClassificationFormView)
          }
        ]
      },
      
      // Code Maintenance - Change Disposition  
      {
        path: 'codemaintenance/changedisposition',
        loadComponent: () => import('./components/codeMaintenance/changeDisposition/changeDisposition.component').then(m => m.ChangeDisposition),
        children: [
          {
            path: '',
            redirectTo: 'changedispositionquery',
            pathMatch: 'full'
          },
          {
            path: 'changedispositionquery',
            loadComponent: () => import('./components/codeMaintenance/changeDisposition/changeDispositionQuery/changeDispositionQuery.component').then(m => m.ChangeDispositionQuery)
          },
          {
            path: 'changedispositionlist',
            loadComponent: () => import('./components/codeMaintenance/changeDisposition/changeDispositionList/changeDispositionList.component').then(m => m.ChangeDispositionList)
          },
          {
            path: 'changedispositionformview',
            loadComponent: () => import('./components/codeMaintenance/changeDisposition/changeDispositionFormView/changeDispositionFormView.component').then(m => m.ChangeDispositionFormView)
          }
        ]
      },
      
      // Code Maintenance - Change Priority
      {
        path: 'codemaintenance/changepriority', 
        loadComponent: () => import('./components/codeMaintenance/changePriority/changePriority.component').then(m => m.ChangePriority),
        children: [
          {
            path: '',
            redirectTo: 'changepriorityquery',
            pathMatch: 'full'
          },
          {
            path: 'changepriorityquery',
            loadComponent: () => import('./components/codeMaintenance/changePriority/changePriorityQuery/changePriorityQuery.component').then(m => m.ChangePriorityQuery)
          },
          {
            path: 'changeprioritylist',
            loadComponent: () => import('./components/codeMaintenance/changePriority/changePriorityList/changePriorityList.component').then(m => m.ChangePriorityList)
          },
          {
            path: 'changepriorityformview',
            loadComponent: () => import('./components/codeMaintenance/changePriority/changePriorityFormView/changePriorityFormView.component').then(m => m.ChangePriorityFormView)
          }
        ]
      },

      {
        path: 'cmtaskplantemplate',
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate),
        children: [
          {
            path: '',
            redirectTo: 'cmtaskplantemplatequery',
            pathMatch: 'full'
          },
          {
            path: 'cmtaskplantemplatequery',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.component').then(m => m.DmTaskPlanTemplateQuery)
          },
          {
            path: 'cmtaskplantemplatelist',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateList/dmTaskPlanTemplateList.component').then(m => m.DmTaskPlanTemplateList)
          },
          {
            path: 'cmtaskplantemplateformview',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.component').then(m => m.DmTaskPlanTemplateFormView)
          }
        ]
      },
      
      // CM Escalation
      {
        path: 'cmescalation',
        loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.component').then(m => m.CmEscalation),
        children: [
          {
            path: '',
            redirectTo: 'cmescalationquery',
            pathMatch: 'full'
          },
          {
            path: 'cmescalationquery',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalationQuery/cmEscalationQuery.component').then(m => m.CmEscalationQuery)
          },
          {
            path: 'cmescalationlist',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalationList/cmEscalationList.component').then(m => m.CmEscalationList)
          },
          {
            path: 'cmescalationformview',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalationFormView/cmEscalationFormView.component').then(m => m.CmEscalationFormView)
          }
        ]
      },
      
      // CM Void
      {
        path: 'cmvoid',
        loadComponent: () => import('./components/codeMaintenance/cmVoid/cmVoid.component').then(m => m.CmVoid),
        children: [
          {
            path: '',
            redirectTo: 'cmvoidquery',
            pathMatch: 'full'
          },
          {
            path: 'cmvoidquery',
            loadComponent: () => import('./components/codeMaintenance/cmVoid/cmVoidQuery/cmVoidQuery.component').then(m => m.CmVoidQuery)
          },
          {
            path: 'cmvoidlist',
            loadComponent: () => import('./components/codeMaintenance/cmVoid/cmVoidList/cmVoidList.component').then(m => m.CmVoidList)
          },
          {
            path: 'cmvoidformview',
            loadComponent: () => import('./components/codeMaintenance/cmVoid/cmVoidFormView/cmVoidFormView.component').then(m => m.CmVoidFormView)
          }
        ]
      },
      
      // Code Maintenance - General (TEST)
      {
        path: 'codemaintenance/general',
        loadComponent: () => import('../../test-component').then(m => m.TestComponent)
      },
      
      // CM Process Report Type
      {
        path: 'cmprocessreporttype',
        loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.component').then(m => m.CmProcessReportType),
        children: [
          {
            path: '',
            redirectTo: 'cmprocessreporttypelist',
            pathMatch: 'full'
          },
          {
            path: 'cmprocessreporttypegeneral',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportTypeGeneral/cmProcessReportTypeGeneral.component').then(m => m.CmProcessReportTypeGeneral)
          },
          {
            path: 'cmprocessreporttypelist',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportTypeList/cmProcessReportTypeList.component').then(m => m.CmProcessReportTypeList)
          },
          {
            path: 'cmprocessreporttypebodyandclosing',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportTypeBodyAndClosing/cmProcessReportTypeBodyAndClosing.component').then(m => m.CmProcessReportTypeBodyAndClosing)
          },
          {
            path: 'cmprocessreporttypeintroduction',
            loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportTypeIntroduction/cmProcessReportTypeIntroduction.component').then(m => m.CmProcessReportTypeIntroduction)
          }
        ]
      },
      
      // Code Maintenance - SFE Work Order Priority
      {
        path: 'codemaintenance/sfeworkorderpriority',
        loadComponent: () => import('./components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriority.component').then(m => m.SfeWorkOrderPriority),
        children: [
          {
            path: '',
            redirectTo: 'sfeworkorderpriorityquery',
            pathMatch: 'full'
          },
          {
            path: 'sfeworkorderpriorityquery',
            loadComponent: () => import('./components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery.component').then(m => m.SfeWorkOrderPriorityQuery)
          },
          {
            path: 'sfeworkorderprioritylist',
            loadComponent: () => import('./components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriorityList/sfeWorkOrderPriorityList.component').then(m => m.SfeWorkOrderPriorityList)
          },
          {
            path: 'sfeworkorderpriorityformview',
            loadComponent: () => import('./components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView.component').then(m => m.SfeWorkOrderPriorityFormView)
          }
        ]
      },

      // CM Notification Template
      {
        path: 'cmnotificationtemplate',
        loadComponent: () => import('./components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component').then(m => m.GenericNotificationTemplate)
      },

      // Code Maintenance - Notification Template
      {
        path: 'codemaintenance/notificationtemplate',
        loadComponent: () => import('./components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component').then(m => m.GenericNotificationTemplate)
      },

      // Code Maintenance - Asset Inventory
      {
        path: 'assetinventory',
        loadComponent: () => import('./components/codeMaintenance/assetInventory/assetInventory.component').then(m => m.AssetInventory),
        children: [
          {
            path: '',
            redirectTo: 'assetinventoryquery',
            pathMatch: 'full'
          },
          {
            path: 'assetinventoryquery',
            loadComponent: () => import('./components/codeMaintenance/assetInventory/assetInventoryQuery/assetInventoryQuery.component').then(m => m.AssetInventoryQuery)
          },
          {
            path: 'assetinventorylist',
            loadComponent: () => import('./components/codeMaintenance/assetInventory/assetInventoryList/assetInventoryList.component').then(m => m.AssetInventoryList)
          }
        ]
      },

      // Code Maintenance - Asset Repair
      {
        path: 'assetrepair',
        loadComponent: () => import('./components/codeMaintenance/assetRepair/assetRepair.component').then(m => m.AssetRepair),
        children: [
          {
            path: '',
            redirectTo: 'assetrepairquery',
            pathMatch: 'full'
          },
          {
            path: 'assetrepairquery',
            loadComponent: () => import('./components/codeMaintenance/assetRepair/assetRepairQuery/assetRepairQuery.component').then(m => m.AssetRepairQuery)
          },
          {
            path: 'assetrepairlist',
            loadComponent: () => import('./components/codeMaintenance/assetRepair/assetRepairList/assetRepairList.component').then(m => m.AssetRepairList)
          },
          {
            path: 'assetrepairformview',
            loadComponent: () => import('./components/codeMaintenance/assetRepair/assetRepairFormView/assetRepairFormView.component').then(m => m.AssetRepairFormView)
          }
        ]
      },
      // Code Maintenance - Asset Transaction
      {
        path: 'assettransaction',
        loadComponent: () => import('./components/codeMaintenance/assetTransaction/assetTransaction.component').then(m => m.AssetTransactionComponent),
        children: [
          {
            path: '',
            redirectTo: 'assettransactionquery',
            pathMatch: 'full'
          },
          {
            path: 'assettransactionquery',
            loadComponent: () => import('./components/codeMaintenance/assetTransaction/assetTransactionQuery/assetTransactionQuery.component').then(m => m.AssetTransactionQueryComponent)
          },
          {
            path: 'assettransactiongridview',
            loadComponent: () => import('./components/codeMaintenance/assetTransaction/assetTransactionGridview/assetTransactionGridview.component').then(m => m.AssetTransactionGridviewComponent)
          },
          {
            path: 'assettransactionformview',
            loadComponent: () => import('./components/codeMaintenance/assetTransaction/assetTransactionFormView/assetTransactionFormView.component').then(m => m.AssetTransactionFormViewComponent)
          }
        ]
      }
    ]
  },
  
  // Not Found route for unimplemented features
  {
    path: 'notfound',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  },
  
  // Fallback route for unmigrated UI-Router routes
  // This will be removed once migration is complete
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];

// Angular 20 Configuration moved to app.config.ts with provideRouter()
// This module is now a routes export for the standalone application configuration