import { Routes } from '@angular/router';
import { AuthGuard, AuthChildGuard } from './services/auth.guard';
import { ModuleAccessGuard } from './services/module-access.guard';
import { applyUnsavedChangesGuard } from './services/route-guard-helper';

/**
 * Application Routes - Angular 20 Standalone Configuration
 *
 * Main route configuration for the standalone Angular application.
 * Used with provideRouter() in app.config.ts
 *
 * Features:
 * - Standalone components with loadComponent/loadChildren
 * - Centralized UnsavedChangesGuard via applyUnsavedChangesGuard()
 * - Functional guards (AuthGuard, AuthChildGuard, ModuleAccessGuard)
 * - Component input binding enabled
 * - Lazy loading for all feature modules
 */
const baseRoutes: Routes = [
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
        loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
        data: { preload: true, reuseRoute: true }
      },
      {
        path: 'dashboardchartwizard',
        loadComponent: () => import('./components/dashboard/chartWizard/chartWizard.component').then(m => m.ChartWizardComponent)
      },
      {
        path: 'dashboarddatamanager',
        loadComponent: () => import('./components/dashboard/dataManager/dataManager.component').then(m => m.DataManagerComponent)
      },
      {
        path: 'dmcategory',
        loadChildren: () => import('./components/codeMaintenance/dmCategory/dmCategory.routes').then(m => m.DmCategoryRoute)
      },
      {
        path: 'dmdepartmenttoapprovalrelation',
        loadChildren: () => import('./components/codeMaintenance/dmDepartmentToApprovalRelation/dmDepartmentToApprovalRelation.routes').then(m => m.DmDepartmentToApprovalRelationRoute)
      },
      {
        path: 'dmescalation',
        loadChildren: () => import('./components/codeMaintenance/dmEscalation/dmEscalation.routes').then(m => m.DmEscalationRoute)
      },
      {
        path: 'dmheaderpage',
        loadChildren: () => import('./components/codeMaintenance/dmHeaderPage/dmHeaderPage.routes').then(m => m.DmHeaderPageRoute)
      },
      {
        path: 'dmvoiddocument',
        loadChildren: () => import('./components/codeMaintenance/dmVoidDocument/dmVoidDocument.routes').then(m => m.DmVoidDocumentRoute)
      },
      {
        path: 'dmtype',
        loadChildren: () => import('./components/codeMaintenance/dmType/dmType.routes').then(m => m.DmTypeRoute)
      },
      {
        path: 'keyword',
        loadChildren: () => import('./components/codeMaintenance/keyWord/keyWord.routes').then(m => m.KeyWordRoute)
      },
      {
        path: 'dayofweek',
        loadComponent: () => import('./components/nonconformance/ncAdministration/ncGeneral/dayOfWeek/dayOfWeek.component').then(m => m.DayOfWeek)
      },
      {
        path: 'datasegment',
        loadChildren: () => import('./components/codeMaintenance/dataSegment/dataSegment.routes').then(m => m.DataSegmentRoutes)
      },
      {
        path: 'nonconformance',
        loadChildren: () => import('./components/nonconformance/nonconformance.routes').then(m => m.nonconformanceRoute),
        data: {
          preload: true,
          preloadDelay: 2000,
          preloadPermission: 'NC'  // Module-level check: preload if user has access to ANY NC feature
        }
      },
      {
        path: 'nctypesetup',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetup.routes').then(m => m.ncTypeSetupRoute)
      },
      {
        path: 'ncreports',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncReports/ncReports.routes').then(m => m.ncReportsRoute)
      },
      {
        path: 'ncescalation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalation.routes').then(m => m.ncEscalationRoute)
      },
      {
        path: 'nctaskplantemplate',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplate.routes').then(m => m.ncTaskPlanTemplateRoute)
      },
      {
        path: 'projecttoncrapprovalrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToNcrApprovalRelation/projectToNcrApprovalRelation.routes').then(m => m.projectToNcrApprovalRelationRoute)
      },
      {
        path: 'programtoncrapprovalrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToNcrApprovalRelation/programToNcrApprovalRelation.routes').then(m => m.programToNcrApprovalRelationRoute)
      },
      {
        path: 'factorytodispositionrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDispositionRelation/factoryToDispositionRelation.routes').then(m => m.factoryToDispositionRelationRoute)
      },
      {
        path: 'ncnotificationtemplate',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncNotificationTemplate/ncNotificationTemplate.routes').then(m => m.ncNotificationTemplateRoute)
      },
      {
        path: 'ncprocessreporttype',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncProcessReportType/ncProcessReportType.routes').then(m => m.ncProcessReportTypeRoute)
      },
      {
        path: 'correctiveaction',
        loadChildren: () => import('./components/correctiveAction/correctiveAction.routes').then(m => m.correctiveActionRoute),
        data: {
          preload: true,
          preloadDelay: 2000,
          preloadPermission: 'CA'  // Module-level check
        }
      },
      {
        path: 'careports',
        loadChildren: () => import('./components/correctiveAction/caAdministration/caReports/caReports.routes').then(m => m.CaReportsRoute)
      },
      {
        path: 'caescalation',
        loadChildren: () => import('./components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalation.routes').then(m => m.CaEscalationRoute)
      },
      {
        path: 'cataskplantemplate',
        loadChildren: () => import('./components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.routes').then(m => m.CaTaskPlanTemplateRoute)
      },
      {
        path: 'caletter',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caLetter/caLetter.component').then(m => m.CaLetter)
      },
      {
        path: 'caprocessreporttype',
        loadChildren: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caProcessReportType/caProcessReportType.routes').then(m => m.CaProcessReportTypeRoute)
      },
      {
        path: 'canotificationtemplate',
        loadComponent: () => import('./components/correctiveAction/caAdministration/caNotificationTemplate/caNotificationTemplate.component').then(m => m.CaNotificationTemplate)
      },
      {
        path: 'catype',
        loadChildren: () => import('./components/correctiveAction/caAdministration/caModuleSetup/caType/caType.routes').then(m => m.CaTypeRoute)
      },
      {
        path: 'cahumanfactorycategory',
        loadChildren: () => import('./components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategory.routes').then(m => m.CaHumanFactoryCategoryRoute)
      },
      {
        path: 'chreports',
        loadChildren: () => import('./components/complaintHandling/chAdministration/chReports/chReports.routes').then(m => m.ChReportsRoute)
      },
      {
        path: 'complainthandling',
        loadChildren: () => import('./components/complaintHandling/complaintHandling.routes').then(m => m.ComplaintHandlingRoute),
        data: {
          preload: true,
          preloadDelay: 2000,
          preloadPermission: 'CH'  // Module-level check
        }
      },
      {
        path: 'chescalation',
        loadChildren: () => import('./components/codeMaintenance/chEscalation/chEscalation.routes').then(m => m.ChEscalationRoute)
      },
      {
        path: 'chpersonorapprovalgroup',
        loadChildren: () => import('./components/complaintHandling/chPersonOrApprovalGroup/chPersonOrApprovalGroup.routes').then(m => m.ChPersonOrApprovalGroupRoute)
      },
      {
        path: 'chvoidcomplaint',
        loadChildren: () => import('./components/complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaint.routes').then(m => m.ChVoidComplaintRoute)
      },
      {
        path: 'chlettertype',
        loadChildren: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterType.routes').then(m => m.ChLetterTypeRoute)
      },
      {
        path: 'chprocessreporttype',
        loadChildren: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportType.routes').then(m => m.ChProcessReportTypeRoute)
      },
      {
        path: 'chtype',
        loadChildren: () => import('./components/complaintHandling/chAdministration/chModuleSetup/chType/chType.routes').then(m => m.ChTypeRoute)
      },
      {
        path: 'chnotificationtemplate',
        loadComponent: () => import('./components/complaintHandling/chNotificationTemplate/chNotificationTemplate.component').then(m => m.ChNotificationTemplate)
      },
      {
        path: 'dmnotificationtemplate',
        loadComponent: () => import('./components/documentManagement/dmNotificationTemplate/dmNotificationTemplate.component').then(m => m.DmNotificationTemplate)
      },
      {
        path: 'documentmanagement',
        loadChildren: () => import('./components/documentManagement/documentManagement.routes').then(m => m.DocumentManagementRoute),
        data: {
          preload: true,
          preloadPermission: 'DM'  // Module-level check
        }
      },
      {
        path: 'masterdata',
        loadChildren: () => import("./components/masterData/masterData.routes").then(m => m.MasterDataRoute),
        data: {
          preload: true,
          preloadPermission: 'MD'  // Module-level check
        }
      },
      {
        path: 'mdriskassessmentlevel',
        loadChildren: () => import("./components/codeMaintenance/riskAssessmentLevel/riskAssessmentLevel.routes").then(m => m.RiskAssessmentLevelRoute)
      },
      {
        path: 'traceablebom',
        loadChildren: () => import("./components/snTestInspectionTracebleConfigMaintenance/traceableBOM/traceableBOM.routes").then(m => m.TraceableBomRoute)
      },
      {
        path: 'tcsessionvariables',
        loadChildren: () => import('./components/traceableConfiguration/tcSessionVariables/tcSessionVariables.routes').then(m => m.tcSessionVariablesRoute)
      },
      {
        path: 'traceableconfiguration',
        loadChildren: () => import('./components/traceableConfiguration/traceableConfiguration.routes').then(m => m.TraceableConfigurationRoute)
      },
      {
        path: 'workinstruction',
        loadChildren: () => import('./components/workInstruction/workInstruction.routes').then(m => m.WorkInstructionRoute)
      },
      {
        path: 'cavoid',
        loadChildren: () => import('./components/caVoid/caVoid.routes').then(m => m.CaVoidRoute)
      },
      {
        path: 'ncvoid',
        loadChildren: () => import('./components/ncVoid/ncVoid.routes').then(m => m.ncVoidRoute)
      },
      {
        path: 'apqreports',
        loadChildren: () => import('./components/advProductQuality/apqReports/apqReports.routes').then(m => m.ApqReportsRoute)
      },
      {
        path: 'advproductquality',
        loadChildren: () => import("./components/advProductQuality/advProductQuality.routes").then(m => m.AdvProductQualityRoute),
        data: {
          preload: true,
          preloadDelay: 3000,
          preloadPermission: 'APQ'  // Module-level check
        }
      },
      {
        path: 'auditmanagement',
        loadChildren: () => import('./components/auditAdministration/auditAdministration.routes').then(m => m.AuditAdministrationRoutes),
        data: {
          preload: true,
          preloadDelay: 3000,
          preloadPermission: 'AM'  // Module-level check
        }
      },
      {
        path: 'changemanagement',
        loadChildren: () => import('./components/changeManagement/changeManagement.routes').then(m => m.ChangeManagementRoute),
        data: {
          preload: true,
          preloadDelay: 3000,
          preloadPermission: 'CM'  // Module-level check
        }
      },
      {
        path: 'cmtype',
        loadChildren: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmType/cmType.routes').then(m => m.CmTypeRoute)
      },
      {
        path: 'operationcode',
        loadChildren: () => import('./components/codeMaintenance/operationCode/operationCode.routes').then(m => m.OperationCodeRoutes)
      },
      {
        path: 'gttype',
        loadChildren: () => import('./components/codeMaintenance/gtType/gtType.routes').then(m => m.gtTypeRoute),
      },
      {
        path: 'gtescalation',
        loadChildren: () => import('./components/codeMaintenance/gtEscalation/gtEscalation.routes').then(m => m.GtEscalationRoute)
      },
      {
        path: 'codemaintenance',
        loadChildren: () => import("./components/codeMaintenance/codeMaintenance.routes").then(m => m.CodeMaintenanceRoute)
      },
      {
        path: 'dmtaskplantemplate',
        loadChildren: () => import("./components/codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.routes").then(m => m.DmTaskPlanTemplateRoute)
      },
      {
        path: 'apqvoid',
        loadChildren: () => import("./components/codeMaintenance/apqVoid/apqVoid.routes").then(m => m.ApqVoidRoute)
      },
      {
        path: 'apqescalation',
        loadChildren: () => import('./components/codeMaintenance/apqEscalation/apqEscalation.routes').then(m => m.ApqEscalationRoute)
      },
      {
        path: 'apqtype',
        loadChildren: () => import("./components/advProductQuality/apqAdministration/moduleSetup/apqType/apqType.routes").then(m => m.ApqTypeRoute)
      },
      {
        path: 'apqnotificationtemplate',
        loadComponent: () => import('./components/advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate.component').then(m => m.ApqNotificationTemplate)
      },
      {
        path: 'apqprocessreporttype',
        loadChildren: () => import("./components/advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType.routes").then(m => m.ApqProcessReportTypeRoute)
      },
      // Gage R&R Analysis
      {
        path: 'gagerr',
        loadChildren: () => import('./components/gageAndTool/process/gageRR/gageRR.routes').then(m => m.GageRRRoute)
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
        loadChildren: () => import('./components/gageAndTool/process/transactions/consumableTransaction/consumableTransaction.routes').then(m => m.ConsumableTransactionRoute)
      },
      // Check Out Transaction
      {
        path: 'gtcheckouttransaction',
        loadChildren: () => import('./components/gageAndTool/process/transactions/checkOutTransaction/checkOutTransaction.routes').then(m => m.CheckOutTransactionRoute)
      },
      // Check In Transaction
      {
        path: 'gtcheckintransaction',
        loadChildren: () => import('./components/gageAndTool/process/transactions/checkInTransaction/checkInTransaction.routes').then(m => m.CheckInTransactionRoute)
      },
      {
        path: 'failuremodeeffects',
        loadChildren: () => import('./components/failureModeEffects/failureModeEffects.routes').then(m => m.FailureModeEffectsRoutes)
      },
      {
        path: 'fmereports',
        loadChildren: () => import('./components/failureModeEffects/fmeReports/fmeReports.routes').then(m => m.FmeReportsRoutes),
      },
      // FME Notification Template
      {
        path: 'fmenotificationtemplate',
        loadChildren: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeNotificationTemplate/fmeNotificationTemplate.routes').then(m => m.FmeNotificationTemplateRoutes)
      },
      // FME Process Report Type
      {
        path: 'fmeprocessreporttype',
        loadChildren: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeProcessReportType/fmeProcessReportType.routes').then(m => m.FmeProcessReportTypeRoutes),
      },
      // FME Type
      {
        path: 'fmetype',
        loadChildren: () => import('./components/failureModeEffects/fmeAdministration/moduleSetup/fmeType/fmeType.routes').then(m => m.FmeTypeRoutes),
      },

      {
        path: 'fmeescalation',
        loadChildren: () => import('./components/codeMaintenance/fmeEscalation/fmeEscalation.routes').then(m => m.FmeEscalationRoutes),
      },

      {
        path: 'fmevoid',
        loadChildren: () => import('./components/codeMaintenance/fmeVoid/fmeVoid.routes').then(m => m.FmeVoidRoutes),
      },

      {
        path: 'auditprocess',
        loadChildren: () => import('./components/auditProcess/auditProcess.routes').then(m => m.AuditProcessRoute)
      },
      {
        path: 'auditadministration',
        loadChildren: () => import('./components/auditAdministration/auditAdministration.routes').then(m => m.AuditAdministrationRoutes)
      },
      {
        path: 'amtype',
        loadChildren: () => import('./components/auditAdministration/amType/amType.routes').then(m => m.AmTypeRoute)
      },
      {
        path: 'amnotificationtemplate',
        loadComponent: () => import('./components/auditAdministration/amNotificationTemplate/amNotificationTemplate.component').then(m => m.AmNotificationTemplate)
      },
      {
        path: 'ampassfailcode',
        loadChildren: () => import('./components/auditAdministration/amPassFailCode/amPassFailCode.routes').then(m => m.AmPassFailCodeRoute)
      },
      {
        path: 'amspecificcriteria',
        loadChildren: () => import('./components/auditAdministration/amSpecificCriteria/amSpecificCriteria.routes').then(m => m.AmSpecificCriteriaRoute)
      },
      {
        path: 'amcommoditytocommonrelation',
        loadChildren: () => import('./components/auditAdministration/commodityToCommonCrit/commodityToCommonCrit.routes').then(m => m.CommodityToCommonCritRoute)
      },
      {
        path: 'ampartgrouptocommonrelation',
        loadChildren: () => import('./components/auditAdministration/partGroupToCommonCrit/partGroupToCommonCrit.routes').then(m => m.PartGroupToCommonCritRoute)
      },
      {
        path: 'amprocesstocommonrelation',
        loadChildren: () => import('./components/auditAdministration/processToCommonCrit/processToCommonCrit.routes').then(m => m.ProcessToCommonCritRoute)
      },
      {
        path: 'auditobjectivecomments',
        loadChildren: () => import('./components/auditAdministration/auditObjectiveComments/auditObjectiveComments.routes').then(m => m.AuditObjectiveCommentsRoute)
      },
      {
        path: 'amaudittypetocommonrelation',
        loadChildren: () => import('./components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeToCommonRelation.routes').then(m => m.AmAuditTypeToCommonRelationRoute)
      },
      {
        path: 'amcommoncriteria',
        loadChildren: () => import('./components/codeMaintenance/amCommonCriteria/amCommonCriteria.routes').then(m => m.AmCommonCriteriaRoute)
      },
      {
        path: 'amescalation',
        loadChildren: () => import('./components/codeMaintenance/amEscalation/amEscalation.routes').then(m => m.AmEscalationRoute)
      },
      {
        path: 'charmanagement',
        loadChildren: () => import('./components/charManagement/charManagement.routes').then(m => m.charManagementRoute)
      },
      {
        path: 'configurationinterface',
        loadChildren: () => import('./components/configurationInterface/configurationInterface.routes').then(m => m.configurationInterfaceRoute)
      },
      {
        path: 'datasegmentexport',
        loadChildren: () => import('./components/dataSegmentExport/dataSegmentExport.routes').then(m => m.DataSegmentExportRoute)
      },
      {
        path: 'documentviewer',
        loadChildren: () => import('./components/documentViewer/documentViewer.routes').then(m => m.documentViewerRoute)
      },
      {
        path: 'unauthorizeddocumentviewer',
        loadChildren: () => import('./components/unAuthorized/dmViewer/unauthorizeddocumentviewer.routes').then(m => m.unauthorizedDocumentViewerRoute)
      },
      {
        path: 'fai',
        loadChildren: () => import('./components/fai/fai.routes').then(m => m.FaiRoute)
      },
      {
        path: 'gtmaster',
        loadChildren: () => import('./components/codeMaintenance/gtMaster/gtMaster.routes').then(m => m.gtMasterRoute)
      },
      {
        path: 'gtprocess',
        loadChildren: () => import('./components/gtProcess/gtProcess.routes').then(m => m.gtProcessRoute),
        data: {
          preload: true,
          preloadDelay: 3000,
          preloadPermission: 'GT'  // Module-level check
        }
      },

      // GT Notification Template
      {
        path: 'gtnotificationtemplate',
        loadComponent: () => import('./components/gageAndTool/common/gtNotificationTemplate/gtNotificationTemplate.component').then(m => m.GtNotificationTemplate)
      },

      // Consumable Item
      {
        path: 'consumableitem',
        loadChildren: () => import('./components/gageAndTool/gtConsumable/consumableItem/consumableItem.routes').then(m => m.ConsumableItemRoute)
      },

      // Consumable Inventory
      {
        path: 'consumableinventory',
        loadChildren: () => import('./components/gageAndTool/gtConsumable/consumableInventory/consumableInventory.routes').then(m => m.ConsumableInventoryRoute)
      },
      // View Consumable Transactions
      {
        path: 'viewconsumabletransactions',
        loadChildren: () => import('./components/gageAndTool/gtConsumable/viewConsumableTransactions/viewConsumableTransactions.routes').then(m => m.ViewConsumableTransactionsRoute)
      },
      {
        path: 'viewdpmresults',
        loadChildren: () => import('./components/serializedTestInspection/snProcess/viewDpmResults/viewDpmResults.routes').then(m => m.viewDpmResultsRoute)
      },
      {
        path: 'commoncalibration',
        loadChildren: () => import('./components/codeMaintenance/commonCalibration/commonCalibration.routes').then(m => m.CommonCalibrationRoute)
      },
      {
        path: 'defaultcalibration',
        loadChildren: () => import('./components/codeMaintenance/defaultCalibration/defaultCalibration.routes').then(m => m.DefaultCalibrationRoute)
      },
      {
        path: 'logevents',
        loadChildren: () => import('./components/logEvents/logEvents.routes').then(m => m.logEventsRoute)
      },
      {
        path: 'processmonthlyresults',
        loadChildren: () => import('./components/processMonthlyResults/processMonthlyResults.routes').then(m => m.ProcessMonthlyResultsRoute)
      },
      {
        path: 'processtocommonrelation',
        loadChildren: () => import('./components/processToCommonRelation/processToCommonRelation.routes').then(m => m.ProcessToCommonRelationRoute)
      },
      {
        path: 'proceduretocommonrelation',
        loadChildren: () => import('./components/codeMaintenance/procedureToCommonRelation/procedureToCommonRelation.routes').then(m => m.ProcedureToCommonRelationRoute)
      },
      {
        path: 'programtonotificationrelation',
        loadChildren: () => import('./components/codeMaintenance/programToNotificationRelation/programToNotificationRelation.routes').then(m => m.ProgramToNotificationRelationRoute)
      },
      {
        path: 'contracttolocationrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelation.routes').then(m => m.ContractToLocationRelationRoutes)
      },
      {
        path: 'contracttoprogramrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/contractToProgramRelation/contractToProgramRelation.routes').then(m => m.ContractToProgramRelationRoutes)
      },
      {
        path: 'defectlocationtodefectrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelation.routes').then(m => m.DefectLocationToDefectRelationRoutes)
      },
      {
        path: 'defecttofactoryrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelation.routes').then(m => m.DefectToFactoryRelationRoutes)
      },
      {
        path: 'factorytodefectrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelation.routes').then(m => m.FactoryToDefectRelationRoutes)
      },
      {
        path: 'factorytooperationrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelation.routes').then(m => m.FactoryToOperationRelationRoutes)
      },
      {
        path: 'locationtofactoryrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelation.routes').then(m => m.LocationToFactoryRelationRoutes)
      },
      {
        path: 'locationtoworkcenterrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelation.routes').then(m => m.LocationToWorkCenterRelationRoutes)
      },
      {
        path: 'processtodefectrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelation.routes').then(m => m.ProcessToDefectRelationRoutes)
      },
      {
        path: 'programtoprojectrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelation.routes').then(m => m.ProgramToProjectRelationRoutes)
      },
      {
        path: 'projecttoprogramrelation',
        loadChildren: () => import('./components/nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelation.routes').then(m => m.ProjectToProgramRelationRoutes)
      },
      {
        path: 'partgrouptocommonrelation',
        loadChildren: () => import('./components/partGroupToCommonRelation/partGroupToCommonRelation.routes').then(m => m.PartGroupToCommonRelationRoute)
      },
      {
        path: 'planningapprovaltype',
        loadChildren: () => import('./components/masterData/General/planningApprovalType/planningApprovalType.routes').then(m => m.PlanningApprovalTypeRoutes)
      },
      {
        path: 'programtoplanapprovalrelation',
        loadChildren: () => import('./components/masterData/General/programToPlanApprovalRelation/programToPlanApprovalRelation.routes').then(m => m.ProgramToPlanApprovalRelationRoutes)
      },
      {
        path: 'receivinginspection',
        loadChildren: () => import('./components/receivingInspection/receivingInspection.routes').then(m => m.receivingInspectionRoute),
        data: {
          preload: true,
          preloadDelay: 2500,
          preloadPermission: 'RI'  // Module-level check
        }
      },
      {
        path: 'riclause',
        loadChildren: () => import('./components/riAdministration/riClause/riClause.routes').then(m => m.riClauseRoute)
      },
      {
        path: 'riclausetocommonrelation',
        loadChildren: () => import('./components/receivingInspection/clauseToCommonCrit/clauseToCommonCrit.routes').then(m => m.clauseToCommonCritRoute)
      },
      {
        path: 'ricommoditytocommonrelation',
        loadChildren: () => import('./components/receivingInspection/commodityToCommonCrit/commodityToCommonCrit.routes').then(m => m.commodityToCommonCritRoute)
      },
      {
        path: 'ripartgrouptocommonrelation',
        loadChildren: () => import('./components/receivingInspection/partGroupToCommonCrit/partGroupToCommonCrit.routes').then(m => m.partGroupToCommonCritRoute)
      },
      {
        path: 'ricommoncriteria',
        loadChildren: () => import('./components/riAdministration/riCommonCriteria/riCommonCriteria.routes').then(m => m.RiCommonCriteriaRoute)
      },
      {
        path: 'ridefaultcriteria',
        loadChildren: () => import('./components/riAdministration/riDefaultCriteria/riDefaultCriteria.routes').then(m => m.riDefaultCriteriaRoute)
      },
      {
        path: 'rifai',
        loadChildren: () => import('./components/riAdministration/riFai/riFai.routes').then(m => m.riFaiRoute)
      },
      {
        path: 'rifaireport',
        loadChildren: () => import('./components/receivingInspection/riReports/riFaiReport/riFaiReport.routes').then(m => m.riFaiReportRoute)
      },
      {
        path: 'riinspectionleveltolotqty',
        loadChildren: () => import('./components/receivingInspection/inspectionLevelToLotQty/inspectionLevelToLotQty.routes').then(m => m.InspectionLevelToLotQtyRoute)
      },
      {
        path: 'rilotcertificationletter',
        loadChildren: () => import('./components/receivingInspection/riReports/riLotCertificationLetter/riLotCertificationLetter.routes').then(m => m.riLotCertificationLetterRoute)
      },
      {
        path: 'rimaintainlocbyinspection',
        loadChildren: () => import('./components/receivingInspection/riProcess/riMaintainLocByInspection/riMaintainLocByInspection.routes').then(m => m.riMaintainLocByInspectionRoute)
      },
      {
        path: 'riprioritybyinspection',
        loadChildren: () => import('./components/receivingInspection/riProcess/riPriorityByInspection/riPriorityByInspection.routes').then(m => m.riPriorityByInspectionRoute)
      },
      {
        path: 'riprioritybypartnumber',
        loadChildren: () => import('./components/codeMaintenance/riPriorityByPartNumber/riPriorityByPartNumber.routes').then(m => m.riPriorityByPartNumberRoute)
      },
      {
        path: 'riprioritybypolinenumber',
        loadChildren: () => import('./components/receivingInspection/riProcess/riPriorityByPoLineNumber/riPriorityByPoLineNumber.routes').then(m => m.riPriorityByPoLineNumberRoute)
      },
      {
        path: 'riprioritybyproject',
        loadChildren: () => import('./components/codeMaintenance/riPriorityByProject/riPriorityByProject.routes').then(m => m.riPriorityByProjectRoute)
      },
      {
        path: 'rispecificcriteria',
        loadChildren: () => import('./components/riAdministration/riSpecificCriteria/riSpecificCriteria.routes').then(m => m.riSpecificCriteriaRoute)
      },
      {
        path: 'rimaintenance',
        loadChildren: () => import('./components/riMaintenance/riMaintenance.routes').then(m => m.riMaintenanceRoute)
      },
      {
        path: 'rimasterrelation',
        loadChildren: () => import('./components/riAdministration/riMasterRelation/riMasterRelation.routes').then(m => m.riMasterRelationRoute)
      },
      {
        path: 'riskiplotgeneral',
        loadChildren: () => import('./components/codeMaintenance/riSkipLotGeneral/riSkipLotGeneral.routes').then(m => m.riSkipLotGeneralRoute)
      },
      {
        path: 'riparameters',
        loadChildren: () => import('./components/riAdministration/riParameters/riParameters.routes').then(m => m.riParametersRoute)
      },
      {
        path: 'riwarning',
        loadChildren: () => import('./components/receivingInspection/riReports/riWarning/riWarning.routes').then(m => m.riWarningRoute)
      },
      {
        path: 'riskmanagement',
        loadChildren: () => import('./components/riskManagement/riskManagement.routes').then(m => m.RiskManagementRoute)
      },
      {
        path: 'serialassign',
        loadComponent: () => import('./components/serialAssign/serialAssign.component').then(m => m.SerialAssignComponent)
      },
      {
        path: 'sfedashboard',
        loadComponent: () => import('./components/sfeDashboard/sfeDashboard.component').then(m => m.SfeDashboard),
        data: { preload: true, reuseRoute: true }
      },
      {
        path: 'snreports',
        loadChildren: () => import('./components/snReports/snReports.routes').then(m => m.snReportsRoute)
      },
      {
        path: 'specificcriteria',
        loadChildren: () => import('./components/codeMaintenance/specificCriteria/specificCriteria.routes').then(m => m.SpecificCriteriaRoute)
      },
      {
        path: 'specificcalibration',
        loadChildren: () => import('./components/codeMaintenance/specificCalibration/specificCalibration.routes').then(m => m.SpecificCalibrationRoute)
      },
      {
        path: 'suppliercategory',
        loadChildren: () => import('./components/supplierCategory/supplierCategory.routes').then(m => m.SupplierCategoryRoute)
      },
      {
        path: 'suppliermanagement',
        loadChildren: () => import('./components/supplierManagement/supplierManagement.routes').then(m => m.SupplierManagementRoute)
      },
      {
        path: 'suppliermaster',
        loadChildren: () => import('./components/supplierMaster/supplierMaster.routes').then(m => m.SupplierMasterRoute)
      },
      {
        path: 'trainingmanagement',
        loadChildren: () => import('./components/trainingManagement/trainingManagement.routes').then(m => m.TrainingManagementRoutes)
      },
      {
        path: 'tmcoursetemplate',
        loadChildren: () => import('./components/trainingManagement/tmCourseTemplate/tmCourseTemplate.routes').then(m => m.TmCourseTemplateRoutes)
      },
      {
        path: 'tmescalation',
        loadChildren: () => import('./components/codeMaintenance/tmEscalation/tmEscalation.routes').then(m => m.TmEscalationRoutes)
      },
      {
        path: 'transfer',
        loadComponent: () => import('./components/transfer/transfer.component').then(m => m.TransferComponent)
      },
      {
        path: 'internalcustserialnumrel',
        loadChildren: () => import('./components/serializedTestInspection/snProcess/internalCustSerialNumRel/internalCustSerialNumRel.routes').then(m => m.internalCustSerialNumRelRoute)
      },
      {
        path: 'ipinspect',
        loadChildren: () => import('./components/ipInspect/ipInspect.routes').then(m => m.IpInspectRoute),
        data: {
          preload: true,
          preloadDelay: 3000,
          preloadPermission: 'IP'  // Module-level check
        }
      },
      {
        path: 'ipglobalparams',
        loadChildren: () => import('./components/ipInspectAdministration/ipGlobalParams/ipGlobalParams.routes').then(m => m.ipGlobalParamsRoute)
      },
      {
        path: 'ipdefaultcriteria',
        loadChildren: () => import('./components/ipInspectAdministration/ipDefaultCriteria/ipDefaultCriteria.routes').then(m => m.ipDefaultCriteriaRoute)
      },
      {
        path: 'ipmasterrelation',
        loadChildren: () => import('./components/ipInspectAdministration/ipMasterRelation/ipMasterRelation.routes').then(m => m.ipMasterRelationRoute)
      },
      {
        path: 'iptypeparams',
        loadChildren: () => import('./components/ipInspectAdministration/ipTypeParams/ipTypeParams.routes').then(m => m.ipTypeParamsRoute)
      },
      {
        path: 'ipskiplot',
        loadChildren: () => import('./components/ipInspectAdministration/ipSkipLot/ipSkipLot.routes').then(m => m.ipSkipLotRoute)
      },
      {
        path: 'itemmaster',
        loadChildren: () => import('./components/codeMaintenance/itemMaster/itemMaster.routes').then(m => m.ItemMasterRoute)
      },
      {
        path: 'ipmain',
        loadChildren: () => import('./components/ipInspectAdministration/ipMain/ipMain.routes').then(m => m.ipMainRoute)
      },
      {
        path: 'ipcommoncriteria',
        loadChildren: () => import('./components/codeMaintenance/ipCommonCriteria/ipCommonCriteria.routes').then(m => m.IpCommonCriteriaRoute)
      },
      {
        path: 'ipcommoditytocommonrelation',
        loadChildren: () => import('./components/ipCommidityToCommonRelation/commodityToCommonRelation.routes').then(m => m.IpCommodityToCommonRelationRoute)
      },
      {
        path: 'operationtocommonrelation',
        loadChildren: () => import('./components/operationToCommonRelation/operationToCommonRelation.routes').then(m => m.OperationToCommonRelationRoute)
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
        loadChildren: () => import('./components/logEvents/logEvents.routes').then(m => m.logEventsRoute)
      },
      {
        path: 'rimaintenance',
        loadChildren: () => import('./components/riMaintenance/riMaintenance.routes').then(m => m.riMaintenanceRoute)
      },
      {
        path: 'snnotificationtemplate',
        loadChildren: () => import('./components/serializedTestInspection/snModuleSetup/snNotificationTemplate/snNotificationTemplate.routes').then(m => m.snNotificationTemplateRoute)
      },
      {
        path: 'snprocreporttype',
        loadChildren: () => import('./components/serializedTestInspection/snModuleSetup/snProcessReportType/snProcessReportType.routes').then(m => m.snProcessReportTypeRoute)
      },
      {
        path: 'snparams',
        loadChildren: () => import('./components/serializedTestInspection/snModuleSetup/snParams/snParams.routes').then(m => m.SnParamsRoute)
      },
      {
        path: 'serialnumassignments',
        loadChildren: () => import('./components/serializedTestInspection/snGeneral/serialNumAssignments/serialNumAssignments.routes').then(m => m.serialNumAssignmentsRoute)
      },
      {
        path: 'shopfloorexecution',
        loadChildren: () => import('./components/shopFloorExecution/shopFloorExecution.routes').then(m => m.ShopFloorExecutionRoute),
        data: {
          preload: true,
          preloadDelay: 2000,
          preloadPermission: 'SFE'  // Module-level check
        }
      },
      {
        path: 'snreports',
        loadChildren: () => import('./components/snReports/snReports.routes').then(m => m.snReportsRoute)
      },
      {
        path: 'sourceinspection',
        loadChildren: () => import('./components/sourceInspection/sourceInspection.routes').then(m => m.SourceInspectionRoute)
      },
      {
        path: 'statisticalprocesscontrol',
        loadChildren: () => import('./components/statisticalProcessControl/statisticalProcessControl.routes').then(m => m.StatisticalProcessControlRoute)
      },
      {
        path: 'suppliercategory',
        loadChildren: () => import('./components/supplierCategory/supplierCategory.routes').then(m => m.SupplierCategoryRoute)
      },
      {
        path: 'imsetup',
        loadChildren: () => import('./components/temperatureControlledMaterial/imSetup/imSetup.routes').then(m => m.ImSetupRoute)
      },
      {
        path: 'inventorymaster',
        loadChildren: () => import('./components/temperatureControlledMaterial/inventoryMaster/inventoryMaster.routes').then(m => m.InventoryMasterRoute)
      },
      {
        path: 'materialallocation',
        loadChildren: () => import('./components/temperatureControlledMaterial/imProcess/imProcess.routes').then(m => m.ImProcessRoute)
      },
      {
        path: 'tcmhostinventory',
        loadChildren: () => import('./components/temperatureControlledMaterial/tcmHostInventory/tcmHostInventory.routes').then(m => m.TcmHostInventoryRoute)
      },
      {
        path: 'tcmworkorderrelation',
        loadChildren: () => import('./components/temperatureControlledMaterial/tcmWorkOrderRelation/tcmWorkOrderRelation.routes').then(m => m.TcmWorkOrderRelationRoute)
      },
      {
        path: 'viewallocations',
        loadChildren: () => import('./components/temperatureControlledMaterial/viewAllocations/viewAllocations.routes').then(m => m.ViewAllocationsRoute)
      },
      {
        path: 'viewtransactions',
        loadChildren: () => import('./components/temperatureControlledMaterial/viewTransactions/viewTransactions.routes').then(m => m.ViewTransactionsRoute)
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
        loadChildren: () => import('./components/serializedTestInspection/TestInspect/testInspect.routes').then(m => m.testInspectRoute)
      },
      {
        path: 'traceelementstatus',
        loadChildren: () => import('./components/serializedTestInspection/snGeneral/traceElementStatus/traceElementStatus.routes').then(m => m.traceElementStatusRoute)
      },
      {
        path: 'traceableelementtransactions',
        loadChildren: () => import('./components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.routes').then(m => m.traceableElementTransactionsRoute)
      },
      {
        path: 'workordertraveller',
        loadComponent: () => import('./components/workOrderTraveller/workOrderTraveller.component').then(m => m.WorkOrderTraveller)
      },


      {
        path: 'accesscontrol',
        loadChildren: () => import('./components/accessControl/accessControl.routes').then(m => m.AccessControlRoute),
        data: {
          preload: true,
          preloadPermission: 'AC'  // Module-level check
        }
      },

      {
        path: 'cmreports/cmtrackingreport',
        loadComponent: () => import('./components/changeManagement/cmReports/cmTrackingReport/cmTrackingReport.component').then(m => m.CmTrackingReport)
      },

      {
        path: 'codemaintenance/changeclassification',
        loadChildren: () => import('./components/codeMaintenance/changeClassification/changeClassification.routes').then(m => m.ChangeClassificationRoute)
      },

      {
        path: 'codemaintenance/changedisposition',
        loadChildren: () => import('./components/codeMaintenance/changeDisposition/changeDisposition.routes').then(m => m.ChangeDispositionRoute)
      },

      {
        path: 'codemaintenance/changepriority',
        loadChildren: () => import('./components/codeMaintenance/changePriority/changePriority.routes').then(m => m.ChangePriorityRoute)
      },

      // CM Escalation
      {
        path: 'cmescalation',
        loadChildren: () => import('./components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.routes').then(m => m.CmEscalationRoute)
      },

      // CM Void
      {
        path: 'cmvoid',
        loadChildren: () => import('./components/codeMaintenance/cmVoid/cmVoid.routes').then(m => m.CmVoidRoute)
      },

      // CM Process Report Type
      {
        path: 'cmprocessreporttype',
        loadChildren: () => import('./components/changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.routes').then(m => m.CmProcessReportTypeRoute)
      },

      {
        path: 'codemaintenance/sfeworkorderpriority',
        loadChildren: () => import('./components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriority.routes').then(m => m.SfeWorkOrderPriorityRoute)
      },

      // CM Notification Template
      {
        path: 'cmnotificationtemplate',
        loadComponent: () => import('./components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component').then(m => m.GenericNotificationTemplate)
      },

      {
        path: 'assetinventory',
        loadChildren: () => import('./components/codeMaintenance/assetInventory/assetInventory.routes').then(m => m.AssetInventoryRoute)
      },

      {
        path: 'assetrepair',
        loadChildren: () => import('./components/codeMaintenance/assetRepair/assetRepair.routes').then(m => m.AssetRepairRoute)
      },
      {
        path: 'assettransaction',
        loadChildren: () => import('./components/codeMaintenance/assetTransaction/assetTransaction.routes').then(m => m.AssetTransactionRoute)
      },
      // RSK Escalation routes
      {
        path: 'rskescalation',
        loadChildren: () => import('./components/riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalation.routes').then(m => m.RskEscalationRoute)
      },
      // RSK Type routes
      {
        path: 'rsktype',
        loadChildren: () => import('./components/riskManagement/rskAdministration/rskModuleSetup/rskType/rskType.routes').then(m => m.RskTypeRoute)
      },
      // RSK Process Report Type routes
      {
        path: 'rskprocessreporttype',
        loadChildren: () => import('./components/riskManagement/rskAdministration/rskModuleSetup/rskProcessReportType/rskProcessReportType.routes').then(m => m.RskProcessReportTypeRoute)
      },
      // RSK Notification Template route
      {
        path: 'rsknotificationtemplate',
        loadComponent: () => import('./components/riskManagement/rskAdministration/rskModuleSetup/rskNotificationTemplate/rskNotificationTemplate.component').then(m => m.RskNotificationTemplateComponent)
      },
      {
        path: 'rskreports',
        loadChildren: () => import('./components/riskManagement/rskReports/rskReports.routes').then(m => m.RskReportsRoute)
      },
      {
        path: 'rskvoid',
        loadChildren: () => import('./components/codeMaintenance/rskVoid/rskVoid.routes').then(m => m.RskVoidRoute)
      },
      {
        path: 'massdocreassignment',
        loadChildren: () => import('./components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignment.routes').then(m => m.MassDocReassignmentRoute)
      },

      // Message of the Day
      {
        path: 'motd',
        loadChildren: () => import('./components/accessControl/acAdministration/acGeneral/motd/motd.routes').then(m => m.MotdRoute)
      },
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

export const routes = applyUnsavedChangesGuard(baseRoutes);

// Angular 20 Configuration moved to app.config.ts with provideRouter()
// This module is now a routes export for the standalone application configuration
