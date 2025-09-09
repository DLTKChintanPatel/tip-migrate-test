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
        path: 'nonconformance',
loadComponent: () => import('./components/nonconformance/nonconformance.component').then(m => m.NonconformanceComponent)
      },
      {
        path: 'corrective-action', 
loadComponent: () => import('./components/correctiveAction/correctiveAction.component').then(m => m.CorrectiveActionComponent)
      },
      {
        path: 'complaint-handling',
loadComponent: () => import('./components/complaintHandling/complaintHandling.component').then(m => m.ComplaintHandlingComponent)
      },
      {
        path: 'document-management',
loadComponent: () => import('./components/documentManagement/documentManagement.component').then(m => m.DocumentManagement)
      },
      {
        path: 'master-data',
loadComponent: () => import('./components/masterData/masterData.component').then(m => m.MasterDataComponent)
      },
      {
        path: 'traceable-configuration',
loadComponent: () => import('./components/traceableConfiguration/traceableConfiguration.component').then(m => m.TraceableConfiguration)
      },
      {
        path: 'work-instruction',
loadComponent: () => import('./components/workInstruction/workInstruction.component').then(m => m.WorkInstructionController)
      },
      {
        path: 'ca-void',
loadComponent: () => import('./components/caVoid/caVoid.component').then(m => m.CaVoid)
      },
      {
        path: 'nc-void',
loadComponent: () => import('./components/ncVoid/ncVoid.component').then(m => m.NcVoid)
      },
      {
        path: 'advanced-product-quality',
        loadComponent: () => import('./components/advProductQuality/advProductQuality.component').then(m => m.AdvProductQualityComponent),
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          {
            path: 'list',
            loadComponent: () => import('./components/advProductQuality/apqList/apqList.component').then(m => m.ApqListComponent)
          },
          {
            path: 'identification',
            loadComponent: () => import('./components/advProductQuality/apqIdentification/apqIdentification.component').then(m => m.ApqIdentificationComponent)
          },
          {
            path: 'processing',
            loadComponent: () => import('./components/advProductQuality/apqProcessing/apqProcessing.component').then(m => m.ApqProcessingComponent)
          },
          {
            path: 'approvals',
            loadComponent: () => import('./components/advProductQuality/apqApprovals/apqApprovals.component').then(m => m.ApqApprovalsComponent)
          },
          {
            path: 'closure',
            loadComponent: () => import('./components/advProductQuality/apqClosure/apqClosure.component').then(m => m.ApqClosureComponent)
          },
          {
            path: 'task-plan',
            loadComponent: () => import('./components/advProductQuality/apqTaskPlan/apqTaskPlan.component').then(m => m.ApqTaskPlanComponent)
          },
          {
            path: 'action-history',
            loadComponent: () => import('./components/advProductQuality/apqActionHistory/apqActionHistory.component').then(m => m.ApqActionHistoryComponent)
          },
          {
            path: 'reports',
            loadComponent: () => import('./components/advProductQuality/apqReports/apqReports.component').then(m => m.ApqReports),
            children: [
              {
                path: 'apqtrackingreport',
                loadComponent: () => import('./components/advProductQuality/apqReports/apqTrackingReport/apqTrackingReport.component').then(m => m.ApqTrackingReport)
              }
            ]
          },
          // Administration routes directly as children (no parent administration component)
          // Code Maintenance section
          {
            path: 'categorycode',
            loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCode.component').then(m => m.MDCategoryCode),
            children: [
              {
                path: 'categorycodequery',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeQuery/mdCategoryCodeQuery.component').then(m => m.MDCategoryCodeQuery)
              },
              {
                path: 'categorycodelist',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeList/mdCategoryCodeList.component').then(m => m.MDCategoryCodeList)
              },
              {
                path: 'categorycodeformview',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeFormView/mdCategoryCodeFormView.component').then(m => m.MDCategoryCodeFormView)
              }
            ]
          },
          {
            path: 'taskcode',
            loadComponent: () => import('./components/codeMaintenance/taskCode/taskCode.component').then(m => m.TaskCode)
          },
          // General section
          {
            path: 'voidapq',
            loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoid.component').then(m => m.ApqVoid),
            children: [
              {
                path: 'apqvoidform',
                loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidForm/apqVoidForm.component').then(m => m.ApqVoidForm)
              },
              {
                path: 'apqvoidlist', 
                loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidList/apqVoidList.component').then(m => m.ApqVoidList)
              },
              {
                path: 'apqvoidquery',
                loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidQuery/apqVoidQuery.component').then(m => m.ApqVoidQuery)
              }
            ]
          },
          {
            path: 'taskplantemplate',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate)
          },
          {
            path: 'escalation',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeNotifications/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation)
          },
          // Module Setup section
          {
            path: 'apqtype',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqType.component').then(m => m.ApqType),
            children: [
              {
                path: 'apqtypevoidrevisionreassignment',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment.component').then(m => m.ApqTypeVoidRevisionReassignment)
              }
            ]
          },
          {
            path: 'notificationtemplate',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate.component').then(m => m.ApqNotificationTemplate)
          },
          {
            path: 'apqprocessreporttype',
            loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType.component').then(m => m.ApqProcessReportType),
            children: [
              {
                path: 'apqprocessreporttypebodyandclosing',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing.component').then(m => m.ApqProcessReportTypeBodyAndClosing)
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
                path: 'apqprocessreporttypelist',
                loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeList/apqProcessReportTypeList.component').then(m => m.ApqProcessReportTypeList)
              }
            ]
          }
        ]
      },
      {
        path: 'apqreports',
        loadComponent: () => import('./components/advProductQuality/apqReports/apqReports.component').then(m => m.ApqReports),
        children: [
          {
            path: 'apqtrackingreport',
            loadComponent: () => import('./components/advProductQuality/apqReports/apqTrackingReport/apqTrackingReport.component').then(m => m.ApqTrackingReport)
          }
        ]
      },
      {
        path: 'audit-management',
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
        path: 'change-management',
        loadComponent: () => import('./components/changeManagement/changeManagement.component').then(m => m.ChangeManagementComponent),
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          {
            path: 'list',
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
        path: 'code-maintenance',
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
            path: 'operation-code',
loadComponent: () => import('./components/codeMaintenance/operationCode/operationCode.component').then(m => m.OperationCodeComponent)
          },
          {
            path: 'specific-instruction',
            loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstruction.component').then(m => m.SpecificInstructionComponent),
            children: [
              {
                path: '',
                redirectTo: 'query',
                pathMatch: 'full'
              },
              {
                path: 'query',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionQuery/specificInstructionQuery.component').then(m => m.SpecificInstructionQueryComponent)
              },
              {
                path: 'list',
                loadComponent: () => import('./components/codeMaintenance/specificInstruction/specificInstructionList/specificInstructionList.component').then(m => m.SpecificInstructionListComponent)
              },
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
          
          // PHASE 1: Critical Code Maintenance Routes - Category Code
          {
            path: 'categorycode',
            loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCode.component').then(m => m.MDCategoryCode),
            children: [
              {
                path: '',
                redirectTo: 'categoryquery',
                pathMatch: 'full'
              },
              {
                path: 'categoryquery',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeQuery/mdCategoryCodeQuery.component').then(m => m.MDCategoryCodeQuery)
              },
              {
                path: 'categorylist',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeList/mdCategoryCodeList.component').then(m => m.MDCategoryCodeList)
              },
              {
                path: 'categoryformview',
                loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeFormView/mdCategoryCodeFormView.component').then(m => m.MDCategoryCodeFormView)
              }
            ]
          },

          // Task Plan Template Routes
          {
            path: 'taskplantemplate',
            loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate),
            children: [
              {
                path: '',
                redirectTo: 'taskplantemplatequery',
                pathMatch: 'full'
              },
              {
                path: 'taskplantemplatequery',
                loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.component').then(m => m.DmTaskPlanTemplateQuery)
              },
              {
                path: 'taskplantemplatelist',
                loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateList/dmTaskPlanTemplateList.component').then(m => m.DmTaskPlanTemplateList)
              },
              {
                path: 'taskplantemplateformview',
                loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.component').then(m => m.DmTaskPlanTemplateFormView)
              }
            ]
          },

          // Generic Notification Template Route
          {
            path: 'genericnotificationtemplate',
            loadComponent: () => import('./components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component').then(m => m.GenericNotificationTemplate)
          },

          // Program to Notification Relation Route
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

          // PHASE 1: Critical Escalation Routes
          {
            path: 'amescalation',
            loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalation.component').then(m => m.AmEscalation),
            children: [
              {
                path: '',
                redirectTo: 'amescalationquery',
                pathMatch: 'full'
              },
              {
                path: 'amescalationquery',
                loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalationQuery/amEscalationQuery.component').then(m => m.AmEscalationQuery)
              },
              {
                path: 'amescalationlist',
                loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalationList/amEscalationList.component').then(m => m.AmEscalationList)
              },
              {
                path: 'amescalationformview',
                loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalationFormView/amEscalationFormView.component').then(m => m.AmEscalationFormView)
              }
            ]
          },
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
            path: 'dmescalation',
            loadComponent: () => import('./components/codeMaintenance/dmEscalation/dmEscalation.component').then(m => m.DmEscalation),
            children: [
              {
                path: '',
                redirectTo: 'dmescalationquery',
                pathMatch: 'full'
              },
              {
                path: 'dmescalationquery',
                loadComponent: () => import('./components/codeMaintenance/dmEscalation/dmEscalationQuery/dmEscalationQuery.component').then(m => m.DmEscalationQuery)
              },
              {
                path: 'dmescalationlist',
                loadComponent: () => import('./components/codeMaintenance/dmEscalation/dmEscalationList/dmEscalationList.component').then(m => m.DmEscalationList)
              },
              {
                path: 'dmescalationformview',
                loadComponent: () => import('./components/codeMaintenance/dmEscalation/dmEscalationFormView/dmEscalationFormView.component').then(m => m.DmEscalationFormView)
              }
            ]
          },
          {
            path: 'fmeescalation',
            loadComponent: () => import('./components/codeMaintenance/fmeEscalation/fmeEscalation.component').then(m => m.FmeEscalation),
            children: [
              {
                path: '',
                redirectTo: 'fmeescalationquery',
                pathMatch: 'full'
              },
              {
                path: 'fmeescalationquery',
                loadComponent: () => import('./components/codeMaintenance/fmeEscalation/fmeEscalationQuery/fmeEscalationQuery.component').then(m => m.FmeEscalationQuery)
              },
              {
                path: 'fmeescalationlist',
                loadComponent: () => import('./components/codeMaintenance/fmeEscalation/fmeEscalationList/fmeEscalationList.component').then(m => m.FmeEscalationList)
              },
              {
                path: 'fmeescalationformview',
                loadComponent: () => import('./components/codeMaintenance/fmeEscalation/fmeEscalationFormView/fmeEscalationFormView.component').then(m => m.FmeEscalationFormView)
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
            path: 'tmescalation',
            loadComponent: () => import('./components/codeMaintenance/tmEscalation/tmEscalation.component').then(m => m.TmEscalation),
            children: [
              {
                path: '',
                redirectTo: 'tmescalationquery',
                pathMatch: 'full'
              },
              {
                path: 'tmescalationquery',
                loadComponent: () => import('./components/codeMaintenance/tmEscalation/tmEscalationQuery/tmEscalationQuery.component').then(m => m.TmEscalationQuery)
              },
              {
                path: 'tmescalationlist',
                loadComponent: () => import('./components/codeMaintenance/tmEscalation/tmEscalationList/tmEscalationList.component').then(m => m.TmEscalationList)
              },
              {
                path: 'tmescalationformview',
                loadComponent: () => import('./components/codeMaintenance/tmEscalation/tmEscalationFormView/tmEscalationFormView.component').then(m => m.TmEscalationFormView)
              }
            ]
          }
        ]
      },
      {
        path: 'failure-mode-effects',
loadComponent: () => import('./components/failureModeEffects/failureModeEffects.component').then(m => m.FailureModeEffectsComponent)
      },
      {
        path: 'gage-tool',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess)
      },
      {
        path: 'audit-process',
        loadComponent: () => import('./components/auditProcess/auditProcess.component').then(m => m.AuditProcessComponent),
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          {
            path: 'list',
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
        path: 'characteristic-management',
        loadComponent: () => import('./components/charManagement/charManagement.component').then(m => m.CharManagement)
      },
      {
        path: 'configuration-interface',
        loadComponent: () => import('./components/configurationInterface/configurationInterface.component').then(m => m.ConfigurationInterfaceComponent)
      },
      {
        path: 'data-segment-export',
        loadComponent: () => import('./components/dataSegmentExport/dataSegmentExport.component').then(m => m.DataSegmentExportComponent)
      },
      {
        path: 'document-viewer',
        loadComponent: () => import('./components/documentViewer/documentViewer.component').then(m => m.DocumentViewer)
      },
      {
        path: 'fai',
        loadComponent: () => import('./components/fai/fai.component').then(m => m.FaiComponent)
      },
      {
        path: 'gt-process',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess)
      },
      {
        path: 'ip-inspection',
loadComponent: () => import('./components/ipInspect/ipInspect.component').then(m => m.IpInspectComponent)
      },
      {
        path: 'ip-inspection-administration',
loadComponent: () => import('./components/ipInspectAdministration/ipMain/ipMain.component').then(m => m.IpMainComponent)
      },
      {
        path: 'log-events',
        loadComponent: () => import('./components/logEvents/logEvents.component').then(m => m.LogEvents)
      },
      {
        path: 'process-monthly-results',
loadComponent: () => import('./components/processMonthlyResults/processMonthlyResults.component').then(m => m.ProcessMonthlyResults)
      },
      {
        path: 'process-common-relation',
        loadComponent: () => import('./components/processToCommonRelation/processToCommonRelation.component').then(m => m.ProcessToCommonRelation)
      },
      {
        path: 'operation-common-relation',
        loadComponent: () => import('./components/operationToCommonRelation/operationToCommonRelation.component').then(m => m.OperationToCommonRelation)
      },
      {
        path: 'part-group-common-relation',
        loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation)
      },
      {
        path: 'receiving-inspection',
        loadComponent: () => import('./components/receivingInspection/receivingInspection.component').then(m => m.ReceivingInspection)
      },
      {
        path: 'ri-maintenance',
        loadComponent: () => import('./components/riMaintenance/riMaintenance.component').then(m => m.RiMaintenanceComponent)
      },
      {
        path: 'risk-management',
loadComponent: () => import('./components/riskManagement/riskManagement.component').then(m => m.RiskManagementComponent)
      },
      {
        path: 'serial-assign',
        loadComponent: () => import('./components/serialAssign/serialAssign.component').then(m => m.SerialAssignComponent)
      },
      {
        path: 'sfe-dashboard',
        loadComponent: () => import('./components/sfeDashboard/sfeDashboard.component').then(m => m.SfeDashboard)
      },
      {
        path: 'serial-number-assignments',
loadComponent: () => import('./components/serializedTestInspection/snGeneral/serialNumAssignments/serialNumAssignments.component').then(m => m.SerialNumAssignments)
      },
      {
        path: 'shop-floor-execution',
loadComponent: () => import('./components/shopFloorExecution/shopFloorExecution.component').then(m => m.ShopFloorExecutionComponent)
      },
      {
        path: 'sn-reports',
        loadComponent: () => import('./components/snReports/snReports.component').then(m => m.SnReports)
      },
      {
        path: 'source-inspection',
        loadComponent: () => import('./components/sourceInspection/sourceInspection.component').then(m => m.SourceInspectionComponent)
      },
      {
        path: 'statistical-process-control',
        loadComponent: () => import('./components/statisticalProcessControl/statisticalProcessControl.component').then(m => m.StatisticalProcessControlComponent)
      },
      {
        path: 'supplier-category',
loadComponent: () => import('./components/supplierCategory/supplierCategory.component').then(m => m.SupplierCategoryComponent)
      },
      {
        path: 'supplier-management',
loadComponent: () => import('./components/supplierManagement/supplierManagement.component').then(m => m.SupplierManagementComponent)
      },
      {
        path: 'supplier-master',
loadComponent: () => import('./components/supplierMaster/supplierMaster.component').then(m => m.SupplierMasterComponent)
      },
      {
        path: 'training-management',
loadComponent: () => import('./components/trainingManagement/trainingManagement.component').then(m => m.TrainingManagementComponent)
      },
      {
        path: 'temperature-controlled-material',
loadComponent: () => import('./components/temperatureControlledMaterial/temperatureControlledMaterial.component').then(m => m.TemperatureControlledMaterialComponent)
      },
      {
        path: 'transfer',
        loadComponent: () => import('./components/transfer/transfer.component').then(m => m.TransferComponent)
      },
      {
        path: 'fai',
        loadComponent: () => import('./components/fai/fai.component').then(m => m.FaiComponent)
      },
      {
        path: 'gt-process',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess)
      },
      {
        path: 'ip-inspection',
loadComponent: () => import('./components/ipInspect/ipInspect.component').then(m => m.IpInspectComponent)
      },
      {
        path: 'ip-inspection-administration',
loadComponent: () => import('./components/ipInspectAdministration/ipMain/ipMain.component').then(m => m.IpMainComponent)
      },
      {
        path: 'log-events',
        loadComponent: () => import('./components/logEvents/logEvents.component').then(m => m.LogEvents)
      },
      {
        path: 'process-monthly-results',
loadComponent: () => import('./components/processMonthlyResults/processMonthlyResults.component').then(m => m.ProcessMonthlyResults)
      },
      {
        path: 'process-common-relation',
        loadComponent: () => import('./components/processToCommonRelation/processToCommonRelation.component').then(m => m.ProcessToCommonRelation)
      },
      {
        path: 'operation-common-relation',
        loadComponent: () => import('./components/operationToCommonRelation/operationToCommonRelation.component').then(m => m.OperationToCommonRelation)
      },
      {
        path: 'part-group-common-relation',
        loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation)
      },
      {
        path: 'receiving-inspection',
        loadComponent: () => import('./components/receivingInspection/receivingInspection.component').then(m => m.ReceivingInspection)
      },
      {
        path: 'ri-maintenance',
        loadComponent: () => import('./components/riMaintenance/riMaintenance.component').then(m => m.RiMaintenanceComponent)
      },
      {
        path: 'risk-management',
loadComponent: () => import('./components/riskManagement/riskManagement.component').then(m => m.RiskManagementComponent)
      },
      {
        path: 'serial-assign',
        loadComponent: () => import('./components/serialAssign/serialAssign.component').then(m => m.SerialAssignComponent)
      },
      {
        path: 'sfe-dashboard',
        loadComponent: () => import('./components/sfeDashboard/sfeDashboard.component').then(m => m.SfeDashboard)
      },
      {
        path: 'serial-number-assignments',
loadComponent: () => import('./components/serializedTestInspection/snGeneral/serialNumAssignments/serialNumAssignments.component').then(m => m.SerialNumAssignments)
      },
      {
        path: 'shop-floor-execution',
loadComponent: () => import('./components/shopFloorExecution/shopFloorExecution.component').then(m => m.ShopFloorExecutionComponent)
      },
      {
        path: 'sn-reports',
        loadComponent: () => import('./components/snReports/snReports.component').then(m => m.SnReports)
      },
      {
        path: 'source-inspection',
        loadComponent: () => import('./components/sourceInspection/sourceInspection.component').then(m => m.SourceInspectionComponent)
      },
      {
        path: 'statistical-process-control',
        loadComponent: () => import('./components/statisticalProcessControl/statisticalProcessControl.component').then(m => m.StatisticalProcessControlComponent)
      },
      {
        path: 'supplier-category',
loadComponent: () => import('./components/supplierCategory/supplierCategory.component').then(m => m.SupplierCategoryComponent)
      },
      {
        path: 'supplier-management',
loadComponent: () => import('./components/supplierManagement/supplierManagement.component').then(m => m.SupplierManagementComponent)
      },
      {
        path: 'supplier-master',
loadComponent: () => import('./components/supplierMaster/supplierMaster.component').then(m => m.SupplierMasterComponent)
      },
      {
        path: 'training-management',
loadComponent: () => import('./components/trainingManagement/trainingManagement.component').then(m => m.TrainingManagementComponent)
      },
      {
        path: 'temperature-controlled-material',
loadComponent: () => import('./components/temperatureControlledMaterial/temperatureControlledMaterial.component').then(m => m.TemperatureControlledMaterialComponent)
      },
      {
        path: 'transfer',
        loadComponent: () => import('./components/transfer/transfer.component').then(m => m.TransferComponent)
      },
      {
        path: 'work-order-traveller',
        loadComponent: () => import('./components/workOrderTraveller/workOrderTraveller.component').then(m => m.WorkOrderTraveller)
      },
      
      // Additional Critical Business Workflow Modules - removed (components not found)
      
      // Additional Enterprise-Scale Modules - removed (components not found)
      {
        path: 'access-control',
        loadComponent: () => import('./components/accessControl/accessControl.component').then(m => m.AccessControlComponent),
        children: [
          {
            path: '',
            redirectTo: 'login-id',
            pathMatch: 'full'
          },
          
          // Login ID Module - Expanded Implementation
          {
            path: 'login-id',
            loadComponent: () => import('./components/accessControl/loginId/loginId.component').then(m => m.LoginIdComponent),
            children: [
              {
                path: '',
                redirectTo: 'query',
                pathMatch: 'full'
              },
              {
                path: 'query',
                loadComponent: () => import('./components/accessControl/loginId/loginIdQuery/loginIdQuery.component').then(m => m.LoginIdQueryComponent)
              },
              {
                path: 'list',
                loadComponent: () => import('./components/accessControl/loginId/loginIdList/loginIdList.component').then(m => m.LoginIdListComponent)
              },
              {
                path: 'details',
                loadComponent: () => import('./components/accessControl/loginId/loginIdDetails/loginIdDetails.component').then(m => m.LoginIdDetailsComponent)
              },
              {
                path: 'current-business-unit',
                loadComponent: () => import('./components/accessControl/loginId/currenBusinessUnit/currentBusinessUnit.component').then(m => m.CurrentBusinessUnitComponent)
              },
              {
                path: 'export-license-list',
                loadComponent: () => import('./components/accessControl/loginId/exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseListComponent)
              },
              {
                path: 'program-code-access',
                loadComponent: () => import('./components/accessControl/loginId/loginIdProgramCodeAccess/loginIdProgramCodeAccess.component').then(m => m.LoginIdProgramCodeAccessComponent)
              },
              {
                path: 'project-access',
                loadComponent: () => import('./components/accessControl/loginId/loginIdProjectAccess/loginIdProjectAccess.component').then(m => m.LoginIdProjectAccessComponent)
              },
              {
                path: 'supplier-access',
                loadComponent: () => import('./components/accessControl/loginId/loginIdSupplierAccess/loginIdSupplierAccess.component').then(m => m.loginIdSupplierAccessComponent)
              },
              {
                path: 'security-group-list',
                loadComponent: () => import('./components/accessControl/loginId/securityGroupList/securityGroupList.component').then(m => m.SecurityGroupListComponent)
              }
            ]
          },

          // Business Unit Setup - Critical Enterprise Module (Planned Implementation)
          {
            path: 'business-unit-setup',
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
                        path: 'calculate-sr',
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
                path: 'itemmasteruiconfig',
                loadComponent: () => import('./components/accessControl/acAdministration/acGeneral/acSecurityGroup/itemMasterUiConfig/itemMasterUiConfig.component').then(m => m.ItemMasterUiConfigComponent),
// itemMasterUiConfig child components removed - components not found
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
            path: 'menu-item-access',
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
      }
    ]
  },
  
  // Code Maintenance routes
  {
    path: 'code-maintenance',
    loadComponent: () => import('./components/codeMaintenance/codeMaintenance.component').then(m => m.CodeMaintenanceComponent),
    children: [
      {
        path: 'taskcode',
        loadComponent: () => import('./components/codeMaintenance/taskCode/taskCode.component').then(m => m.TaskCode)
      }
    ]
  },
  
  // APQ Void routes  
  {
    path: 'apqvoid',
    loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoid.component').then(m => m.ApqVoid),
    children: [
      {
        path: 'apqvoidform',
        loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidForm/apqVoidForm.component').then(m => m.ApqVoidForm)
      },
      {
        path: 'apqvoidlist', 
        loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidList/apqVoidList.component').then(m => m.ApqVoidList)
      },
      {
        path: 'apqvoidquery',
        loadComponent: () => import('./components/codeMaintenance/apqVoid/apqVoidQuery/apqVoidQuery.component').then(m => m.ApqVoidQuery)
      }
    ]
  },
  
  // APQ Escalation routes
  {
    path: 'apqescalation',
    loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation),
    children: [
      {
        path: 'apqescalationlist',
        loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation)
      },
      {
        path: 'apqescalationquery',
        loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation)
      },
      {
        path: 'apqescalationresult',
        loadComponent: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation)
      }
    ]
  },

  // APQ Notification Template routes
  {
    path: 'apqnotificationtemplate',
    loadComponent: () => import('./components/advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate.component').then(m => m.ApqNotificationTemplate)
  },

  // APQ Process Report Type routes
  {
    path: 'apqprocessreporttype',
    loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType.component').then(m => m.ApqProcessReportType),
    children: [
      {
        path: 'apqprocessreporttypebodyandclosing',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing.component').then(m => m.ApqProcessReportTypeBodyAndClosing)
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
        path: 'apqprocessreporttypelist',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportTypeList/apqProcessReportTypeList.component').then(m => m.ApqProcessReportTypeList)
      }
    ]
  },
  
  // APQ Type routes
  {
    path: 'apqtype', 
    loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqType.component').then(m => m.ApqType),
    children: [
      {
        path: 'apqtypevoidrevisionreassignment',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment.component').then(m => m.ApqTypeVoidRevisionReassignment)
      }
    ]
  },

  // PHASE 1: Business-Critical Module Escalation Routes
  
  // Corrective Action Escalation Routes
  {
    path: 'caescalation',
    loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalation.component').then(m => m.CaEscalation),
    children: [
      {
        path: '',
        redirectTo: 'caescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'caescalationquery',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationQuery/caEscalationQuery.component').then(m => m.CaEscalationQuery)
      },
      {
        path: 'caescalationlist',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationList/caEscalationList.component').then(m => m.CaEscalationList)
      },
      {
        path: 'caescalationformview',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationFormView/caEscalationFormView.component').then(m => m.CaEscalationFormView)
      }
    ]
  },

  // Nonconformance Escalation Routes
  {
    path: 'ncescalation',
    loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalation.component').then(m => m.NcEscalation),
    children: [
      {
        path: '',
        redirectTo: 'ncescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'ncescalationquery',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationQuery/ncEscalationQuery.component').then(m => m.NcEscalationQuery)
      },
      {
        path: 'ncescalationlist',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationList/ncEscalationList.component').then(m => m.NcEscalationList)
      },
      {
        path: 'ncescalationformview',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationFormView/ncEscalationFormView.component').then(m => m.NcEscalationFormView)
      }
    ]
  },

  // Change Management Escalation Routes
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

  // Risk Management Escalation Routes
  {
    path: 'rskescalation',
    loadComponent: () => import('./components/riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalation.component').then(m => m.RskEscalation),
    children: [
      {
        path: '',
        redirectTo: 'rskescalationquery',
        pathMatch: 'full'
      },
      {
        path: 'rskescalationquery',
        loadComponent: () => import('./components/riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalationQuery/rskEscalationQuery.component').then(m => m.RskEscalationQuery)
      },
      {
        path: 'rskescalationlist',
        loadComponent: () => import('./components/riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalationList/rskEscalationList.component').then(m => m.RskEscalationList)
      },
      {
        path: 'rskescalationformview',
        loadComponent: () => import('./components/riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalationFormView/rskEscalationFormView.component').then(m => m.RskEscalationFormView)
      }
    ]
  },

  // PHASE 1: Critical Notification Template Routes

  // Corrective Action Notification Template
  {
    path: 'canotificationtemplate',
    loadComponent: () => import('./components/correctiveAction/caAdministration/caNotificationTemplate/caNotificationTemplate.component').then(m => m.CaNotificationTemplate)
  },

  // Nonconformance Notification Template  
  {
    path: 'ncnotificationtemplate',
    loadComponent: () => import('./components/nonconformance/ncAdministration/ncNotificationTemplate/ncNotificationTemplate.component').then(m => m.NcNotificationTemplate)
  },

  // Change Management Notification Template
  {
    path: 'cmnotificationtemplate',
    loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.component').then(m => m.CmNotificationTemplate)
  },

  // Complaint Handling Notification Template
  {
    path: 'chnotificationtemplate',
    loadComponent: () => import('./components/complaintHandling/chNotificationTemplate/chNotificationTemplate.component').then(m => m.ChNotificationTemplate)
  },

  // Document Management Notification Template
  {
    path: 'dmnotificationtemplate',
    loadComponent: () => import('./components/documentManagement/dmNotificationTemplate/dmNotificationTemplate.component').then(m => m.DmNotificationTemplate)
  },

  // Failure Mode Effects Notification Template
  {
    path: 'fmenotificationtemplate',
    loadComponent: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeNotificationTemplate/fmeNotificationTemplate.component').then(m => m.FmeNotificationTemplateComponent)
  },

  // Gage and Tool Notification Template
  {
    path: 'gtnotificationtemplate',
    loadComponent: () => import('./components/gageAndTool/common/gtNotificationTemplate/gtNotificationTemplate.component').then(m => m.GtNotificationTemplate)
  },

  // Risk Management Notification Template
  {
    path: 'rsknotificationtemplate',
    loadComponent: () => import('./components/riskManagement/rskAdministration/rskModuleSetup/rskNotificationTemplate/rskNotificationTemplate.component').then(m => m.RskNotificationTemplateComponent)
  },

  // Serialized Test Inspection Notification Template
  {
    path: 'snnotificationtemplate',
    loadComponent: () => import('./components/serializedTestInspection/snModuleSetup/snNotificationTemplate/snNotificationTemplate.component').then(m => m.SnNotificationTemplate)
  },

  // Temperature Controlled Material Notification Template
  {
    path: 'tcmnotificationtemplate',
    loadComponent: () => import('./components/temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.component').then(m => m.TcmNotificationTemplate)
  },

  // Audit Management Notification Template
  {
    path: 'amnotificationtemplate',
    loadComponent: () => import('./components/auditAdministration/amNotificationTemplate/amNotificationTemplate.component').then(m => m.AmNotificationTemplate)
  },

  // PHASE 1: Critical Task Plan Template Routes

  // Corrective Action Task Plan Template
  {
    path: 'cataskplantemplate',
    loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate),
    children: [
      {
        path: '',
        redirectTo: 'cataskplantemplatequery',
        pathMatch: 'full'
      },
      {
        path: 'cataskplantemplatequery',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.component').then(m => m.CaTaskPlanTemplateQuery)
      },
      {
        path: 'cataskplantemplatelist',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateList/caTaskPlanTemplateList.component').then(m => m.CaTaskPlanTemplateList)
      },
      {
        path: 'cataskplantemplateformview',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.component').then(m => m.CaTaskPlanTemplateFormView)
      }
    ]
  },

  // Nonconformance Task Plan Template
  {
    path: 'nctaskplantemplate',
    loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplate.component').then(m => m.NcTaskPlanTemplate),
    children: [
      {
        path: '',
        redirectTo: 'nctaskplantemplatequery',
        pathMatch: 'full'
      },
      {
        path: 'nctaskplantemplatequery',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplateQuery/ncTaskPlanTemplateQuery.component').then(m => m.NcTaskPlanTemplateQuery)
      },
      {
        path: 'nctaskplantemplatelist',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplateList/ncTaskPlanTemplateList.component').then(m => m.NcTaskPlanTemplateList)
      },
      {
        path: 'nctaskplantemplateformview',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplateFormView/ncTaskPlanTemplateFormView.component').then(m => m.NcTaskPlanTemplateFormView)
      }
    ]
  },

  // ========================================
  // COMPREHENSIVE ROUTE COMPLETION - PHASE 1
  // Adding all critical missing routes to eliminate 404 errors
  // ========================================

  // Category Code routes (Code Maintenance)
  {
    path: 'categorycode',
    loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCode.component').then(m => m.MDCategoryCode),
    children: [
      {
        path: 'categorycodequery',
        loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeQuery/mdCategoryCodeQuery.component').then(m => m.MDCategoryCodeQuery)
      },
      {
        path: 'categorycodelist',
        loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeList/mdCategoryCodeList.component').then(m => m.MDCategoryCodeList)
      },
      {
        path: 'categorycodeformview',
        loadComponent: () => import('./components/codeMaintenance/mdCategoryCode/mdCategoryCodeFormView/mdCategoryCodeFormView.component').then(m => m.MDCategoryCodeFormView)
      }
    ]
  },

  // Task Plan Template routes
  {
    path: 'taskplantemplate',
    loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate),
    children: [
      {
        path: 'taskplantemplatequery',
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.component').then(m => m.DmTaskPlanTemplateQuery)
      },
      {
        path: 'taskplantemplatelist',
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateList/dmTaskPlanTemplateList.component').then(m => m.DmTaskPlanTemplateList)
      },
      {
        path: 'taskplantemplateformview',
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.component').then(m => m.DmTaskPlanTemplateFormView)
      }
    ]
  },

  // CA (Corrective Action) Routes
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
    path: 'canotificationtemplate',
    loadComponent: () => import('./components/correctiveAction/caAdministration/caNotificationTemplate/caNotificationTemplate.component').then(m => m.CaNotificationTemplate)
  },

  {
    path: 'cataskplantemplate',
    loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate),
    children: [
      {
        path: 'cataskplantemplateformview',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate)
      },
      {
        path: 'cataskplantemplatelist',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate)
      },
      {
        path: 'cataskplantemplatequery',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate)
      }
    ]
  },

  // NC (Nonconformance) Routes
  {
    path: 'ncescalation',
    loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalation.component').then(m => m.NcEscalation),
    children: [
      {
        path: 'ncescalationformview',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationFormView/ncEscalationFormView.component').then(m => m.NcEscalationFormView)
      },
      {
        path: 'ncescalationlist',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationList/ncEscalationList.component').then(m => m.NcEscalationList)
      },
      {
        path: 'ncescalationquery',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationQuery/ncEscalationQuery.component').then(m => m.NcEscalationQuery)
      }
    ]
  },

  {
    path: 'ncnotificationtemplate',
    loadComponent: () => import('./components/nonconformance/ncAdministration/ncNotificationTemplate/ncNotificationTemplate.component').then(m => m.NcNotificationTemplate)
  },

  // CM (Change Management) Routes
  {
    path: 'cmescalation',
    loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.component').then(m => m.CmEscalation),
    children: [
      {
        path: 'cmescalationformview',
        loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.component').then(m => m.CmEscalation)
      },
      {
        path: 'cmescalationlist',
        loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.component').then(m => m.CmEscalation)
      },
      {
        path: 'cmescalationquery',
        loadComponent: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.component').then(m => m.CmEscalation)
      }
    ]
  },

  {
    path: 'cmnotificationtemplate',
    loadComponent: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.component').then(m => m.CmNotificationTemplate)
  },

  // CH (Complaint Handling) Routes
  {
    path: 'chescalation',
    loadComponent: () => import('./components/codeMaintenance/chEscalation/chEscalation.component').then(m => m.ChEscalation)
  },

  {
    path: 'chnotificationtemplate',
    loadComponent: () => import('./components/complaintHandling/chNotificationTemplate/chNotificationTemplate.component').then(m => m.ChNotificationTemplate)
  },

  // DM (Document Management) Routes
  {
    path: 'dmescalation',
    loadComponent: () => import('./components/codeMaintenance/dmEscalation/dmEscalation.component').then(m => m.DmEscalation)
  },

  {
    path: 'dmnotificationtemplate',
    loadComponent: () => import('./components/documentManagement/dmNotificationTemplate/dmNotificationTemplate.component').then(m => m.DmNotificationTemplate)
  },

  // AM (Asset Management) Routes
  {
    path: 'amescalation',
    loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalation.component').then(m => m.AmEscalation),
    children: [
      {
        path: 'amescalationformview',
        loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalation.component').then(m => m.AmEscalation)
      },
      {
        path: 'amescalationlist',
        loadComponent: () => import('./components/codeMaintenance/amEscalation/amEscalation.component').then(m => m.AmEscalation)
      }
    ]
  },

  {
    path: 'amnotificationtemplate',
    loadComponent: () => import('./components/auditAdministration/amNotificationTemplate/amNotificationTemplate.component').then(m => m.AmNotificationTemplate)
  },

  // APQ Administration routes following Nonconformance pattern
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
    path: 'mdtaskcode',
    loadComponent: () => import('./components/codeMaintenance/taskCode/taskCode.component').then(m => m.TaskCode),
    children: [
      {
        path: '',
        redirectTo: 'mdtaskcodequery',
        pathMatch: 'full'
      },
      {
        path: 'mdtaskcodequery',
        loadComponent: () => import('./components/codeMaintenance/taskCode/taskCode.component').then(m => m.TaskCode)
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
        loadComponent: () => import('./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate)
      }
    ]
  },

  // Generic Notification Template
  {
    path: 'genericnotificationtemplate',
    loadComponent: () => import('./components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component').then(m => m.GenericNotificationTemplate)
  },
  
  // Not Found route for unimplemented features
  {
    path: 'not-found',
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