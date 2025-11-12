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
        loadChildren: () => import('./components/dashboard/dashboard.route').then(m => m.dashboardRoute)
      },
      {
        path: 'dashboardchartwizard',
        loadChildren: () => import('./components/dashboard/dashboard.route').then(m => m.chartWizardRoute)
      },
      {
        path: 'dashboarddatamanager',
        loadChildren: () => import('./components/dashboard/dashboard.route').then(m => m.dataManagerRoute)
      },
      {
        path: 'dayofweek',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/dayOfWeek/dayOfWeek.component').then(m => m.DayOfWeek)
      },
      {
        path: 'nonconformance',
        loadChildren: () => import('./components/nonconformance/nonconformance.route').then(m => m.nonconformanceRoute)
      },
      {
        path: 'nctypesetup',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetup.route').then(m => m.ncTypeSetupRoute)
      },
      {
        path: 'ncreports',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncReports/ncReports.route').then(m => m.ncReportsRoute)
      },
      {
        path: 'ncescalation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalation.route').then(m => m.ncEscalationRoute)
      },
      {
        path: 'nctaskplantemplate',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplate.route').then(m => m.ncTaskPlanTemplateRoute)
      },
      {
        path: 'projecttoncrapprovalrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToNcrApprovalRelation/projectToNcrApprovalRelation.route').then(m => m.projectToNcrApprovalRelationRoute)
      },
      {
        path: 'programtoncrapprovalrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToNcrApprovalRelation/programToNcrApprovalRelation.route').then(m => m.programToNcrApprovalRelationRoute)
      },
      {
        path: 'factorytodispositionrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDispositionRelation/factoryToDispositionRelation.route').then(m => m.factoryToDispositionRelationRoute)
      },
      {
        path: 'ncnotificationtemplate',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncNotificationTemplate/ncNotificationTemplate.route').then(m => m.ncNotificationTemplateRoute)
      },
      {
        path: 'ncprocessreporttype',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncProcessReportType/ncProcessReportType.route').then(m => m.ncProcessReportTypeRoute)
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
        loadChildren: () => import("./components/masterData/masterData.route").then(m => m.MasterDataRoute)
      },
      {
        path: 'mdriskassessmentlevel',
        loadChildren: () => import("./components/codeMaintenance/riskAssessmentLevel/riskAssessmentLevel.route").then(m => m.RiskAssessmentLevelRoute)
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
        loadChildren: () => import('./components/ncVoid/ncVoid.route').then(m => m.ncVoidRoute)
      },
      {
        path: 'apqreports',
        loadChildren: () => import('./components/advProductQuality/apqReports/apqReports.route').then(m => m.ApqReportsRoute)
      },
      {
        path: 'advproductquality',
        loadChildren: () => import("./components/advProductQuality/advProductQuality.route").then(m => m.AdvProductQualityRoute)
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
        loadChildren: () => import('./components/codeMaintenance/gtType/gtType.route').then(m => m.gtTypeRoute),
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
        loadChildren: () => import("./components/codeMaintenance/codeMaintenance.route").then(m => m.CodeMaintenanceRoute)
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
        loadChildren: () => import("./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.route").then(m => m.DmTaskPlanTemplateRoute)
      },
      {
        path: 'apqvoid',
        loadChildren: () => import("./components/codeMaintenance/apqVoid/apqVoid.route").then(m => m.ApqVoidRoute)
      },
      {
        path: 'apqescalation',
        loadChildren: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.route').then(m => m.ApqEscalationRoute)
      },
      {
        path: 'apqtype',
        loadChildren: () => import("./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqType.route").then(m => m.ApqTypeRoute)
      },
      {
        path: 'apqnotificationtemplate',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate.component').then(m => m.ApqNotificationTemplate)
      },
      {
        path: 'apqprocessreporttype',
        loadChildren: () => import("./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType.route").then(m => m.ApqProcessReportTypeRoute)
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
      // Consumable Transaction
      {
        path: 'consumabletransaction',
        loadComponent: () => import('./components/gageAndTool/process/transactions/consumableTransaction/consumableTransaction.component').then(m => m.ConsumableTransaction),
        children: [
          {
            path: '',
            redirectTo: 'outtransaction',
            pathMatch: 'full'
          },
          {
            path: 'outtransaction',
            loadComponent: () => import('./components/gageAndTool/process/transactions/consumableTransaction/outTransaction/outTransaction.component').then(m => m.OutTransaction)
          },
          {
            path: 'intransaction',
            loadComponent: () => import('./components/gageAndTool/process/transactions/consumableTransaction/inTransaction/inTransaction.component').then(m => m.InTransaction)
          }
        ]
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
      // ===== Failure Mode & Effects MODULE =====
      // ===== Process =====
      {
        path: 'failuremodeeffects',
        loadChildren: () => import('./components/failureModeEffects/failureModeEffects.route').then(m => m.FailureModeEffectsRoutes)
      },
      // ===== Reports =====
      {
        path: 'fmereports',
        loadChildren: () => import('./components/failureModeEffects/fmeReports/fmeReports.route').then(m => m.FmeReportsRoutes),
      },
      // ===== Administration - Module Setup =====
      // FME Notification Template
      {
        path: 'fmenotificationtemplate',
        loadChildren: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeNotificationTemplate/fmeNotificationTemplate.route').then(m => m.FmeNotificationTemplateRoutes)
      },
      // FME Process Report Type
      {
        path: 'fmeprocessreporttype',
        loadChildren: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeProcessReportType/fmeProcessReportType.route').then(m => m.FmeProcessReportTypeRoutes),
      },
      // FME Type
      {
        path: 'fmetype',
        loadChildren: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeType/fmeType.route').then(m => m.FmeTypeRoutes),
      },

      // ===== Code Maintenance - FME Escalation =====
      {
        path: 'fmeescalation',
        loadChildren: () => import('./components/codeMaintenance/fmeEscalation/fmeEscalation.route').then(m => m.FmeEscalationRoutes),
      },

      // ===== Code Maintenance - FME Void =====
      {
        path: 'fmevoid',
        loadChildren: () => import('./components/codeMaintenance/fmeVoid/fmeVoid.route').then(m => m.FmeVoidRoutes),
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
        path: 'charmanagement',
        loadChildren: () => import('./components/charManagement/charManagement.route').then(m => m.charManagementRoute)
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
        loadChildren: () => import('./components/codeMaintenance/gtMaster/gtMaster.route').then(m => m.gtMasterRoute)
      },
      {
        path: 'gtprocess',
        loadChildren: () => import('./components/gtProcess/gtProcess.route').then(m => m.gtProcessRoute)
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
        loadChildren: () => import('./components/receivingInspection/inspectionLevelToLotQty/inspectionLevelToLotQty.route').then(m => m.InspectionLevelToLotQtyRoute)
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
        path: 'imsetup',
        loadChildren: () => import('./components/temperatureControlledMaterial/imSetup/imSetup.route').then(m => m.ImSetupRoute)
      },
      {
        path: 'inventorymaster',
        loadChildren: () => import('./components/temperatureControlledMaterial/inventoryMaster/inventoryMaster.route').then(m => m.InventoryMasterRoute)
      },
      {
        path: 'materialallocation',
        loadChildren: () => import('./components/temperatureControlledMaterial/imProcess/imProcess.route').then(m => m.ImProcessRoute)
      },
      {
        path: 'tcmhostinventory',
        loadChildren: () => import('./components/temperatureControlledMaterial/tcmHostInventory/tcmHostInventory.route').then(m => m.TcmHostInventoryRoute)
      },
      {
        path: 'tcmworkorderrelation',
        loadChildren: () => import('./components/temperatureControlledMaterial/tcmWorkOrderRelation/tcmWorkOrderRelation.route').then(m => m.TcmWorkOrderRelationRoute)
      },
      {
        path: 'viewallocations',
        loadChildren: () => import('./components/temperatureControlledMaterial/viewAllocations/viewAllocations.route').then(m => m.ViewAllocationsRoute)
      },
      {
        path: 'viewtransactions',
        loadChildren: () => import('./components/temperatureControlledMaterial/viewTransactions/viewTransactions.route').then(m => m.ViewTransactionsRoute)
      },
      {
        path: 'tcmnotificationtemplate',
        loadComponent: () => import('./components/temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.component').then(m => m.TcmNotificationTemplate)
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
        loadChildren: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParams.route').then(m => m.ipGlobalParamsRoute)
      },
      {
        path: 'ipdefaultcriteria',
        loadChildren: () => import('./components/ipInspectAdministration/ipDefaultCriteria/ipDefaultCriteria.route').then(m => m.ipDefaultCriteriaRoute)
      },
      {
        path: 'ipmasterrelation',
        loadChildren: () => import('./components/ipInspectAdministration/ipMasterRelation/ipMasterRelation.route').then(m => m.ipMasterRelationRoute)
      },
      {
        path: 'iptypeparams',
        loadChildren: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParams.route').then(m => m.ipTypeParamsRoute)
      },
      {
        path: 'ipskiplot',
        loadChildren: () => import('./components/ipInspectAdministration/ipSkipLot/ipSkipLot.route').then(m => m.ipSkipLotRoute)
      },
      {
        path: 'ipmain',
        loadChildren: () => import('./components/ipInspectAdministration/ipMain/ipMain.route').then(m => m.ipMainRoute)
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
        path: 'imsetup',
        loadChildren: () => import('./components/temperatureControlledMaterial/imSetup/imSetup.route').then(m => m.ImSetupRoute)
      },
      {
        path: 'inventorymaster',
        loadChildren: () => import('./components/temperatureControlledMaterial/inventoryMaster/inventoryMaster.route').then(m => m.InventoryMasterRoute)
      },
      {
        path: 'materialallocation',
        loadChildren: () => import('./components/temperatureControlledMaterial/imProcess/imProcess.route').then(m => m.ImProcessRoute)
      },
      {
        path: 'tcmhostinventory',
        loadChildren: () => import('./components/temperatureControlledMaterial/tcmHostInventory/tcmHostInventory.route').then(m => m.TcmHostInventoryRoute)
      },
      {
        path: 'tcmworkorderrelation',
        loadChildren: () => import('./components/temperatureControlledMaterial/tcmWorkOrderRelation/tcmWorkOrderRelation.route').then(m => m.TcmWorkOrderRelationRoute)
      },
      {
        path: 'viewallocations',
        loadChildren: () => import('./components/temperatureControlledMaterial/viewAllocations/viewAllocations.route').then(m => m.ViewAllocationsRoute)
      },
      {
        path: 'viewtransactions',
        loadChildren: () => import('./components/temperatureControlledMaterial/viewTransactions/viewTransactions.route').then(m => m.ViewTransactionsRoute)
      },
      {
        path: 'tcmnotificationtemplate',
        loadComponent: () => import('./components/temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.component').then(m => m.TcmNotificationTemplate)
      },
      {
        path: 'tcmtransactionin',
        loadComponent: () => import('./components/temperatureControlledMaterial/tcmTransactionIn/tcmTransactionIn.component').then(m => m.TcmTransactionInComponent)
      },
      {
        path: 'tcmtransactionout',
        loadComponent: () => import('./components/temperatureControlledMaterial/tcmTransactionOut/tcmTransactionOut.component').then(m => m.TcmTransactionOutComponent)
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