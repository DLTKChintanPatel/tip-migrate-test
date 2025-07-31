import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { CodeMaintenanceModule } from "./codeMaintenance/codeMaintenance.module";
import { MasterDataModule } from './masterData/masterData.module';
import { NonconformanceModule } from "./nonconformance/nonconformance.module";
import { AuditAdministrationModule } from "./auditAdministration/auditAdministration.module";
import { GtConsumablesModule } from "./gageAndTool/gtConsumable/gtConsumables.module";
import { NcVoidModule } from "./ncVoid/ncVoid.module";
import { ReceivingInspectionModule } from "./receivingInspection/receivingInspection.module";
import { RskAdministrationModule } from "./riskManagement/rskAdministration/rskAdministration.module";
import { NcEscalationModule } from "./nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalation.module";
import { AdvProductQualityModule } from "./advProductQuality/advProductQuality.module";
import { CaVoidModule } from "./caVoid/caVoid.module";
import { ApqVoidModule } from "./codeMaintenance/apqVoid/apqVoid.module";
import { FmeVoidModule } from "./codeMaintenance/fmeVoid/fmeVoid.module";
import { RskVoidModule } from "./codeMaintenance/rskVoid/rskVoid.module";
import { FmeEscalationModule } from "./codeMaintenance/fmeEscalation/fmeEscalation.module";
import { AmEscalationModule } from "./codeMaintenance/amEscalation/amEscalation.module";
import { ApqEscalationModule } from "./codeMaintenance/apqEscalation/apqEscalation.module";
import { CaEscalationModule } from "./correctiveAction/caAdministration/caGeneral/caEscalation/caEscalation.module";
import { ContractToLocationRelationModule } from "./nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelation.module";
import { ChAdministrationModule } from "./complaintHandling/chAdministration/chAdministration.module";
import { CmVoidModule } from "./codeMaintenance/cmVoid/cmVoid.module";
import { GtEscalationModule } from "./codeMaintenance/gtEscalation/gtEscalation.module";
import { ContractToProgramRelationModule } from "./nonconformance/ncAdministration/ncGeneral/contractToProgramRelation/contractToProgramRelation.module";
import { DefectLocationToDefectRelationModule } from "./nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelation.module";
import { DefectToFactoryRelationModule } from "./nonconformance/ncAdministration/ncGeneral/defectToFactoryRelation/defectToFactoryRelation.module";
import { FactoryToDefectRelationModule } from "./nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelation.module";
import { ProjectToProgramRelationModule } from "./nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelation.module";
import { ProcessToDefectRelationModule } from "./nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelation.module";
import { ProgramToProjectRelationModule } from "./nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelation.module";
import { ProjectToPlanApprovalRelationModule } from "./masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module";
import { PartGroupToCommonCritModule } from "./auditAdministration/partGroupToCommonCrit/amPartGroupToCommonRelation.module";
import { AccessControlModule } from "./accessControl/accessControl.module";
import { ApqProcessReportTypeModule } from "./advProductQuality/apqAdministration/moduleSetup/apqProcessReportType/apqProcessReportType.module";
import { AmProcessToCommonRelationModule } from "./auditAdministration/processToCommonCrit/amProcessToCommonRelation.module";
import { RiMaintainLocByInspectionModule } from "./receivingInspection/riProcess/riMaintainLocByInspection/riMaintainLocByInspection.module";
import { AmAuditTypeToCommonRelationModule } from "./auditAdministration/amAuditTypeToCommonRelation/amAuditTypeToCommonRelation.module";
import { DmCategoryModule } from "./codeMaintenance/dmCategory/dmCategory.module";
import { ApqTypeModule } from "./advProductQuality/apqAdministration/moduleSetup/apqType/apqType.module";
import { CorrectiveActionModule } from "./correctiveAction/correctiveAction.module";
import { CaReportsActionPendingModule } from "./correctiveAction/caAdministration/caReports/caReportsActionPending/caReportsActionPending.module";
import { MassDocReassignmentModule } from "./accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignment.module";
import { TrainingManagementModule } from "./trainingManagement/trainingManagement.module";
import { FirstPassYieldModule } from "./ipInspect/ipReport/firstPassYield/firstPassYield.module";
import { IpFaiModule } from "./ipInspect/ipReport/ipFai/ipFai.module";
import { AmSpecificCriteriaModule } from "./auditAdministration/amSpecificCriteria/amSpecificCriteria.module";
import { AmCommonCriteriaModule } from "./codeMaintenance/amCommonCriteria/amCommonCriteria.module";
import { FmeProcessReportTypeModule } from "./failureModeEffects/fmeAdministration/moduleSetup/fmeProcessReportType/fmeProcessReportType.module";
import { FmeTypeModule } from "./failureModeEffects/fmeAdministration/moduleSetup/fmeType/fmeType.module";
import { RskProcessReportTypeModule } from "./riskManagement/rskAdministration/rskModuleSetup/rskProcessReportType/rskProcessReportType.module";
import { SnProcessReportTypeModule } from "./serializedTestInspection/snModuleSetup/snProcessReportType/snProcessReportType.module";
import { ChProcessReportTypeModule } from "./complaintHandling/chAdministration/chModuleSetup/chProcessReportType/chProcessReportType.module";
import { ComplaintHandlingModule } from "./complaintHandling/complaintHandlingModule";
import { ChNotificationTemplateModule } from "./complaintHandling/chNotificationTemplate/chNotificationTemplate.module";
import { AmNotificationTemplateModule } from "./auditAdministration/amNotificationTemplate/amNotificationTemplate.module";
import { ApqNotificationTemplateModule } from "./advProductQuality/apqAdministration/apqNotificationTemplate/apqNotificationTemplate.module";
import { CaNotificationTemplateModule } from "./correctiveAction/caAdministration/caNotificationTemplate/caNotificationTemplate.module";
import { DmNotificationTemplateModule } from "./documentManagement/dmNotificationTemplate/dmNotificationTemplate.module";
import { NcNotificationTemplateModule } from "./nonconformance/ncAdministration/ncNotificationTemplate/ncNotificationTemplate.module";
import { DmTaskPlanTemplateModule } from "./codeMaintenance/dmTaskPlanTemplate/dmTaskPlanTemplate.module";
import { ChLetterTypeModule } from "./complaintHandling/chAdministration/chModuleSetup/chLetterType/chLetterType.module";
import { NcProcessReportTypeModule } from "./nonconformance/ncAdministration/ncProcessReportType/ncProcessReportType.module";
import { CaTaskPlanTemplateModule } from "./correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplate.module";
import { SnNotificationTemplateModule } from "./serializedTestInspection/snModuleSetup/snNotificationTemplate/snNotificationTemplate.module";
import { TemperatureControllerMaterialModule } from "./temperatureControlledMaterial/temperatureControllerMaterial.module";
import { DocumentManagementModule } from "./documentManagement/documentManagement.module";
import { ErrorModule } from "./error/error.module";
import { NcTaskPlanTemplateModule } from "./nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplate.module";
import { TcSessionVariablesModule } from "./traceableConfiguration/tcSessionVariables/tcSessionVariables.module";
import { FailureModeEffectsModule } from "./failureModeEffects/failureModeEffects.module";
import { NcTypeSetupModule } from './nonconformance/ncAdministration/ncTypeSetup/ncTypeSetup.module';
import { RepairOrderModule } from "./codeMaintenance/repairOrder/repairOrder.module";
import { NcReportsModule } from "./nonconformance/ncAdministration/ncReports/ncReports.module";
import { RiskManagementModule } from "./riskManagement/riskManagement.module";
import { SnReportsModule } from "./snReports/snReports.module";
import { DmDepartmentToApprovalRelationModule } from "./codeMaintenance/dmDepartmentToApprovalRelation/dmDepartmentToApprovalRelation.module";
import { ProcessToCommonRelationModule } from "./processToCommonRelation/processToCommonRelation.module";
import { SupplierManagementModule } from "./supplierManagement/supplierManagement.module";
import { CommodityToCommonRelationModule } from "./ipCommidityToCommonRelation/commodityToCommonRelation.module";
import { IpCommonCriteriaModule } from "./codeMaintenance/ipCommonCriteria/ipCommonCriteria.module";
import { IpDefaultCriteriaModule } from "./ipInspectAdministration/ipDefaultCriteria/ipDefaultCriteria.module";
import { IpGlobalParamsModule } from "./ipInspectAdministration/ipGlobalParams/ipGlobalParams.module";
import {IpSkipLotModule} from "./ipInspectAdministration/ipSkipLot/ipSkipLot.module";
import { ProcedureToCommonRelationModule } from "./codeMaintenance/procedureToCommonRelation/procedureToCommonRelation.module";
import { RiDefaultCriteriaModule } from "./riAdministration/riDefaultCriteria/riDefaultCriteria.module";
import { IpTypeParamsModule } from "./ipInspectAdministration/ipTypeParams/ipTypeParams.module";
import {OperationToCommonRelationModule} from "./operationToCommonRelation/operationToCommonRelation.module";
import { MotdModule } from "./accessControl/acAdministration/acGeneral/motd/motd.module";
import { WorkOrderTravellerModule } from "./workOrderTraveller/workOrderTraveller.module";
import {InternalCustSerialNumRelModule} from "./serializedTestInspection/snProcess/internalCustSerialNumRel/internalCustSerialNumRel.module";
import { RiMasterRelationModule } from "./riAdministration/riMasterRelation/riMasterRelation.module";
import { TmSkillLevelModule } from "./trainingManagement/tmProcess/tmSkillLevel/tmSkillLevel.module";
import { TraceableBOMModule } from "./snTestInspectionTracebleConfigMaintenance/traceableBOM/traceableBOM.module";
import { IpMasterRelationModule } from "./ipInspectAdministration/ipMasterRelation/ipMasterRelation.module";
import { StatisticalProcessControlModule } from "./statisticalProcessControl/statisticalProcessControl.module";
import { IPpartGroupToCommonRelationModule } from "./partGroupToCommonRelation/partGroupToCommonRelation.module";
import { DataSegmentExportModule } from "./dataSegmentExport/dataSegmentExport.module";
import { AssetInventoryModule } from "./codeMaintenance/assetInventory/assetInventory.module";
import { LoginIdModule } from "./accessControl/loginId/loginId.module";
import { IssuedToUpdateModule } from "./gageAndTool/process/transactions/issuedToUpdate/issuedToUpdate.module"
import { DmTypeModule } from "./codeMaintenance/dmType/dmType.module";
import { GageRRModule } from "./gageAndTool/process/gageRR/gageRR.module";
import { OperationCodeModule } from "./codeMaintenance/operationCode/operationCode.module";
import { RecordToolUsageModule } from "./gageAndTool/process/transactions/recordToolUsage/recordToolUsage.module"
import { ProcessMonthlyResultsModule } from "./processMonthlyResults/processMonthlyResults.module";
import { SpecificCriteriaModule } from "./codeMaintenance/specificCriteria/specificCriteria.module";
import { CmTypeModule } from "./changeManagement/cmAdministration/cmModuleSetup/cmType/cmType.module";
import { ApprovalGroupModule } from "./codeMaintenance/approvalGroup/approvalGroup.module";
import { RiParametersModule } from "./riAdministration/riParameters/riParameters.module";
import { RiSpecificCriteriaModule } from "./riAdministration/riSpecificCriteria/riSpecificCriteria.module";
import { ChangeManagementModule } from "./changeManagement/changeManagement.module";
import { DmProcessModule } from "./documentManagement/dmProcess/dmProcess.module";
import { ChTypeModule } from "./complaintHandling/chAdministration/chModuleSetup/chType/chType.module";
import { AuditProcessModule } from "./auditProcess/auditProcess.module";
import { CommonCalibrationModule } from "./codeMaintenance/commonCalibration/commonCalibration.module";
import { IpInspectModule } from "./ipInspect/ipInspect.module";
import { CharManagementModule } from "./charManagement/charManagement.module";
import {ItemMasterModule} from "./codeMaintenance/itemMaster/itemMaster.module";
import { RiCommonCriteriaModule } from "./riAdministration/riCommonCriteria/riCommonCriteria.module";
import { ConsumableTransactionModule } from "./gageAndTool/process/transactions/consumableTransaction/consumableTransaction.module";
import { CheckInTransactionModule } from "./gageAndTool/process/transactions/checkInTransaction/checkInTransaction.module";
import { AssetTransactionModule } from "./codeMaintenance/assetTransaction/assetTransaction.module";
import { GtTypeModule } from "./codeMaintenance/gtType/gtType.module";
import { RiMaintenanceModule } from "./riMaintenance/riMaintenance.module";
import { ShopFloorExecutionModule } from "./shopFloorExecution/shopFloorExecution.module";
import { TraceElementStatusModule } from "./serializedTestInspection/snGeneral/traceElementStatus/traceElementStatus.module";
import { SupplierCategoryModule } from "./supplierCategory/supplierCategory.module";

import { WorkInstructionModule } from "./workInstruction/workInstruction.module";

import { CheckOutTransactionModule } from "./gageAndTool/process/transactions/checkOutTransaction/checkOutTransaction.module";
import { RskTypeModule } from "./riskManagement/rskAdministration/rskModuleSetup/rskType/rskType.module";
import { LogEventsModule } from "./logEvents/logEvents.module";
import { SerialAssignModule } from "./serialAssign/serialAssign.module";
import { FaiModule } from "./fai/fai.module";
import { ConfigurationInterfaceModule } from "./configurationInterface/configurationInterface.module";
import { IpLotCertificationLetterModule } from "./ipInspect/ipReport/ipLotCertificationLetter/ipLotCertificationLetter.module";
import { DefaultCalibrationModule } from "./codeMaintenance/defaultCalibration/defaultCalibration.module";
import { DmHeaderPageModule } from "./codeMaintenance/dmHeaderPage/dmHeaderPage.module";
import { ProgramToNcrApprovalRelationModule } from "./nonconformance/ncAdministration/ncGeneral/programToNcrApprovalRelation/programToNcrApprovalRelation.module";
import { ProjectToNcrApprovalRelationModule } from "./nonconformance/ncAdministration/ncGeneral/projectToNcrApprovalRelation/projectToNcrApprovalRelation.module";
import { IpMainModule } from "./ipInspectAdministration/ipMain/ipMain.module";
import { ViewDpmResultsModule } from "./serializedTestInspection/snProcess/viewDpmResults/viewDpmResults.module";
import { LoggedInUsersModule } from "./accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsers.module";
import { TraceableElementTransactionsModule } from "./serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.module";
import { RiFaiModule } from "./riAdministration/riFai/riFai.module";
import { SpecificCalibrationModule } from "./codeMaintenance/specificCalibration/specificCalibration.module";
//import { TraceableConfigurationModule } from "./traceableConfiguration/traceableConfiguration.module";
import { SnParamsModule } from "./serializedTestInspection/snModuleSetup/snParams/snParams.module";
import { SourceInspectionModule } from "./sourceInspection/sourceInspection.module";
import { GtMasterModule } from "./codeMaintenance/gtMaster/gtMaster.module";
import { TraceableConfigurationModule } from "./traceableConfiguration/traceableConfiguration.module";
import { SupplierMasterModule } from "./supplierMaster/supplierMaster.module";
import { DocumentViewerModule } from "./documentViewer/documentViewer.module";
import { UnauthorizedDocumentViewerModule } from "./unAuthorized/dmViewer/dmViewer.module";
import { TmPersonnelToSkillRelationModule } from "./trainingManagement/tmProcess/tmPersonnelToSkillRelation/tmPersonnelToSkillRelation.module";
import { TransferModule } from "./transfer/transfer.module";
import { DashboardModule } from "./dashboard/dashboard.module";
import { GtProcessModule } from "./gtProcess/gtProcess.module";
import { TestInspectModule } from "./serializedTestInspection/TestInspect/testInspect.module";
import { SerialNumAssignmentsModule } from "./serializedTestInspection/snGeneral/serialNumAssignments/serialNumAssignments.module";
import { DownloadModuleTypeSettingsModule } from "./downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { LocationToFactoryRelationModule } from "./nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelation.module";
import { LocationToWorkCenterRelationModule } from "./nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelation.module";
import { LockManagementModule } from "./lockManagement/lockManagement.module";

@NgModule({
  imports: [
    BrowserModule,
    MassDocReassignmentModule,
    CodeMaintenanceModule,
    ChAdministrationModule,
    MasterDataModule,
    AccessControlModule,
    NonconformanceModule,
    ChLetterTypeModule,
    AuditAdministrationModule,
    GtConsumablesModule,
    NcVoidModule,
    ReceivingInspectionModule,
    RskAdministrationModule,
    NcEscalationModule,
    ChangeManagementModule,
    AdvProductQualityModule,
    CaVoidModule,
    ApqVoidModule,
    FmeVoidModule,
    RskVoidModule,
    FmeEscalationModule,
    AmEscalationModule,
    ApqEscalationModule,
    CaEscalationModule,
    ContractToLocationRelationModule,
    CmVoidModule,
    GtEscalationModule,
    ContractToProgramRelationModule,
    DefectLocationToDefectRelationModule,
    DefectToFactoryRelationModule,
    FactoryToDefectRelationModule,
    ProjectToProgramRelationModule,
    ProcessToDefectRelationModule,
    ProgramToProjectRelationModule,
    PartGroupToCommonCritModule,
    ApqProcessReportTypeModule,
    AmProcessToCommonRelationModule,
    RiMaintainLocByInspectionModule,
    AmAuditTypeToCommonRelationModule,
    ProjectToPlanApprovalRelationModule,
    DmCategoryModule,
    ApqTypeModule,
    CorrectiveActionModule,
    CaReportsActionPendingModule,
    TrainingManagementModule,
    FirstPassYieldModule,
    IpFaiModule,
    AmSpecificCriteriaModule,
    AmCommonCriteriaModule,
    FmeProcessReportTypeModule,
    FmeTypeModule,
    RskProcessReportTypeModule,
    SnProcessReportTypeModule,
    ChProcessReportTypeModule,
    ComplaintHandlingModule,
    ChNotificationTemplateModule,
    AmNotificationTemplateModule,
    ApqNotificationTemplateModule,
    CaNotificationTemplateModule,
    DmNotificationTemplateModule,
    NcNotificationTemplateModule,
    DmTaskPlanTemplateModule,
    NcProcessReportTypeModule,
    CaTaskPlanTemplateModule,
    SnNotificationTemplateModule,
    TemperatureControllerMaterialModule,
    DocumentManagementModule,
    ErrorModule,
    NcTaskPlanTemplateModule,
    TcSessionVariablesModule,
    FailureModeEffectsModule,
    NcTypeSetupModule,
    RepairOrderModule,
    RiskManagementModule,
    NcReportsModule,
    SnReportsModule,
    DmDepartmentToApprovalRelationModule,
    ProcessToCommonRelationModule,
    DmDepartmentToApprovalRelationModule,
    SupplierManagementModule,
    CommodityToCommonRelationModule,
    IpCommonCriteriaModule,
    IpDefaultCriteriaModule,
    IpGlobalParamsModule,
    WorkOrderTravellerModule,
    IpSkipLotModule,
    ProcedureToCommonRelationModule,
    RiDefaultCriteriaModule,
    IpTypeParamsModule,
    OperationToCommonRelationModule,
    LoggedInUsersModule,
    MotdModule,
    WorkOrderTravellerModule,
    // SampleMethodToSampleSizeModule,
    InternalCustSerialNumRelModule,
    RiMasterRelationModule,
    TraceableBOMModule,
    IpMasterRelationModule,
    StatisticalProcessControlModule,
    IPpartGroupToCommonRelationModule,
    DataSegmentExportModule,
    TmSkillLevelModule,
    AssetInventoryModule,
    IssuedToUpdateModule,
    DmTypeModule,
    GageRRModule,
     OperationCodeModule,
    IssuedToUpdateModule,
    RecordToolUsageModule,
    ProcessMonthlyResultsModule,
    ApprovalGroupModule,
    SpecificCriteriaModule,
    ChTypeModule,
    CmTypeModule,
    DataSegmentExportModule,
    RiParametersModule,
    RiSpecificCriteriaModule,
    DmProcessModule,
    AuditProcessModule,
    CommonCalibrationModule,
    IpInspectModule,
    CharManagementModule,
    FaiModule,
    FailureModeEffectsModule,
    ItemMasterModule,
    RiCommonCriteriaModule,
    CheckInTransactionModule,
    ConsumableTransactionModule,
    AssetTransactionModule,
    RskTypeModule,
    GtTypeModule,
    WorkInstructionModule,
    RiMaintenanceModule,
    CheckOutTransactionModule,
    SerialAssignModule,
    ConfigurationInterfaceModule,
    IpLotCertificationLetterModule,
    ShopFloorExecutionModule,
    DefaultCalibrationModule,
    DmHeaderPageModule,
    ProgramToNcrApprovalRelationModule,
    ProjectToNcrApprovalRelationModule,
    IpMainModule,

    ViewDpmResultsModule,
    TraceableElementTransactionsModule,
    RiFaiModule,
    TraceElementStatusModule,
    SpecificCalibrationModule,
    SnParamsModule,
  SourceInspectionModule,
    LogEventsModule,
    GtMasterModule,
    TmPersonnelToSkillRelationModule,
    TraceableConfigurationModule,
    SupplierCategoryModule,
    SupplierMasterModule,
    TransferModule,
    DocumentViewerModule,
    UnauthorizedDocumentViewerModule,
    GtProcessModule,
    DashboardModule,
    TestInspectModule,
    SerialNumAssignmentsModule,
    DownloadModuleTypeSettingsModule,
    LocationToFactoryRelationModule,
    LocationToWorkCenterRelationModule,
    LockManagementModule,
  ],
  
})
class ComponentModule { }

export { ComponentModule };
