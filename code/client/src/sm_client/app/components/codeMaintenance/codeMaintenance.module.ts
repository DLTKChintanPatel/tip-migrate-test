import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { MachineCodeModule } from './machineCode/machineCode.module';
import { CountryCodeModule } from "./countryCode/countryCode.module";
import { PartCriticalityCodeModule } from "./partCriticalityCode/partCriticalityCode.module";
import { ActionModule } from "./action/action.module";
import { DefectCodeModule } from "./defectCode/defectCode.module";
import { MDCategoryCodeModule } from "./mdCategoryCode/mdCategoryCode.module";
import { ComplaintCodeModule } from "./complaintCode/complaintCode.module";
import { FindingCodeModule } from "./findingCode/findingCode.module";
import { DesignAuthorityModule } from "./designAuthority/designAuthority.module";
import { FactoryCodeModule } from "./factoryCode/factoryCode.module";
import { FracasModule } from "./fracas/fracas.module";
import { BinLocationModule } from "./binLocation/binLocation.module";
import { ProductGroupModule} from "./productGroup/productGroup.module"
import { WorkCenterModule } from "./workCenter/workCenter.module";
import { DefectLocationModule} from "./defectLocation/defectLocation.module";
import { ProductSubgroupModule } from "./productSubgroup/productSubgroup.module";
import { PlanningTypeModule } from '../masterData/General/planningType/planningType.module'
import { EndUsePartModelModule } from "./endUsePartModel/endUsePartModel.module";
import { RiskAssessmentLevelModule } from "./riskAssessmentLevel/riskAssessmentLevel.module";
import { ProcessCodeModule } from "./processCode/processCode.module";
import { CriteriaClassificationModule} from "./criteriaClassification/criteriaClassification.module"
import { ApprRejectModule } from "./apprReject/apprReject.module"
import { WorkOrderTypeModule } from "./workOrderType/workOrderType.module";
import { ProgramCodeModule } from "./programCode/programCode.module";
import { CriteriaStatusModule } from "./criteriaStatus/criteriaStatus.module";
import { ManufacturerModule } from "./manufacturer/manufacturer.module";
import { CorrectiveActionCodeModule } from "./correctiveActionCode/correctiveActionCode.module";
import { WorkShiftModule}  from "./workShift/workShift.module";
import { ExportClassificationModule } from "./exportClassification/exportClassification.module";
import { CauseCodeModule } from "./causeCode/causeCode.module";
import { RecordLockModule } from './recordLock/recordLock.module';
import { ProjectModule } from "./project/project.module";
import { TmJobTypeModule } from "../trainingManagement/tmAdministration/tmCodeMaintenance/tmJobType/tmJobType.module";
import { TmPersonnelClassModule } from "../trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClass.module";
import  { TmPersonnelTypeModule} from '../trainingManagement/tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelType.module'
import { TaskCodeModule } from "./taskCode/taskCode.module";
import { SubscriptionIdentifierModule } from "./subscriptionIdentifier/subscriptionIdentifier.module"
import { DepartmentModule } from "./department/department.module";
import { CustomerTypeModule } from "./customerType/customerType.module";
import { TitleOccupationModule } from "./titleOccupation/titleOccupation.module";
import { DetectionControlModule } from "./detectionControl/detectionControl.module";
import { MdTaskCodeModule } from './mdTaskCode/mdTaskCode.module';
import { AmPassFailCodeModule } from '../auditAdministration/amPassFailCode/amPassFailCode.module';
import { FailureModeModule } from "./failureMode/failureMode.module";
import { ChangeClassificationModule } from "./changeClassification/changeClassification.module";
import { PreventionControlModule } from "./PreventionControl/preventionControl.module";
import { EnvironmentModule } from './environment/environment.module';
import { StockroomModule } from './stockroom/stockroom.module';
import { StockRoomLocationModule } from './stockRoomLocation/stockRoomLocation.module';
import { EventLocationModule } from "./eventLocation/eventLocation.module";
import { ChangePriorityModule } from "./changePriority/changePriority.module";
import { ManufacturerSiteModule } from "./manufacturerSite/manufacturerSite.module";
import { SourceCodeModule } from "./sourceCode/sourceCode.module";
import { CaHumanFactoryCategoryModule } from "./caHumanFactoryCategory/caHumanFactoryCategory.module";
import { CostWorkTypeModule } from "./costWorkType/costWorkType.module";
import { AssetLimitationModule } from "./assetLimitation/assetLimitation.module";
import { FederalSupplyClassificationModule } from "./federalSupplyClassification/federalSupplyClassification.module";
import { TmSkillClassificationModule } from "./tmSkillClassification/tmSkillClassification.module";
import { TmSurveyFollowUpFreqModule } from "./tmSurveyFollowUpFreq/tmSurveyFollowUpFreq.module";
import { TmTrainingMethodModule } from "./tmTrainingMethod/tmTrainingMethod.module";
import { TmRoomSetupModule } from "./tmRoomSetup/tmRoomSetup.module";
import { TmTrainingTypeModule } from "./tmTrainingType/tmTrainingType.module";
import { ChangeDispositionModule } from "./changeDisposition/changeDisposition.module";
import { AssetCategoryModule } from "./assetCategory/assetCategory.module";
import { AssetClassificationModule } from "./assetClassification/assetClassification.module";
import { AssetCriticalityCodeModule } from "./assetCriticalityCode/assetCriticalityCode.module";
import { FederalSupplyCodeModule } from "./federalSupplyCode/federalSupplyCode.module";
import { IntervalTypeModule } from "./intervalType/intervalType.module";
import { ProcedureCodeModule } from "./procedureCode/procedureCode.module";
import { TmEscalationModule } from "./tmEscalation/tmEscalation.module";
import { SfeWorkOrderPriorityModule } from "./sfeWorkOrderPriority/sfeWorkOrderPriority.module";
import { PotentialAreasOfImpactModule } from "./potentialAreasOfImpact/potentialAreasOfImpact.module";
import { CapabilityCodeModule } from "./capabilityCode/capabilityCode.module";
import { QualitativeIndicatorModule } from "./qualitativeIndicator/qualitativeIndicator.module";
import { SupplierTypeModule } from "./supplierType/supplierType.module";
import { SurveyApprovalModule } from "./surveyApproval/surveyApproval.module";
import { AssetFamilyModule } from './assetFamily/assetFamily.module';
import { StandardClosureModule } from "./standardClosure/standardClosure.module";
import { IndustrialSecurityClassificationModule } from "./industrialSecurityClassification/industrialSecurityClassification.module";
import { StandardDispositionModule } from "./standardDisposition/standardDisposition.module";
import { RiSkipLotGeneralModule } from "./riSkipLotGeneral/riSkipLotGeneral.module";
import { RepairModule } from "./repair/repair.module";
import { RiClauseModule } from "../riAdministration/riClause/riClause.module";
import { RiPriorityByPartNumberModule } from "./riPriorityByPartNumber/riPriorityByPartNumber.module";
import { RiPriorityByProjectModule } from "./riPriorityByProject/riPriorityByProject.module";
import { ChEscalationModule } from "./chEscalation/chEscalation.module";
import { DmEscalationModule } from "./dmEscalation/dmEscalation.module";
import { DispositionCodeModule } from "./dispositionCode/dispositionCode.module";
import { SupplierStatusModule } from "./supplierStatus/supplierStatus.module";
import { StandardTextModule } from "./standardText/standardText.module";
import { KeyWordModule } from "./keyWord/keyWord.module";
import { AssetStatusModule } from "./assetStatus/assetStatus.module";
import { ApqVoidModule } from "./apqVoid/apqVoid.module";
import { FmeVoidModule } from "./fmeVoid/fmeVoid.module";
import { AllocationStatusModule } from "./allocationStatus/allocationStatus.module";
import { InventoryStatusModule } from "./inventoryStatus/inventoryStatus.module";
import {SampleAdjustModule} from "./sampleAdjust/sampleAdjust.module";
import { DmVoidDocumentModule } from "./dmVoidDocument/dmVoidDocument.module";
import { InspectionLevelModule } from "./inspectionLevel/inspectionLevel.module";
import { SampleMethodModule } from "./sampleMethod/sampleMethod.module";
import { LocationCodeModule } from "./locationCode/locationCode.module";
import { CommodityCodeModule } from "./commodityCode/commodityCode.module";
import { GtAssetsCurrentlyInUseModule } from "./gtAssetsCurrentlyInUse/gtAssetsCurrentlyInUse.module";
import { GtCertificationLetterModule } from "./gtCertificationLetter/gtCertificationLetter.module";
import { GtReprintReceipts } from "./gtReprintReceipts/gtReprintReceipts.component";
import { GtReprintReceiptsModule } from "./gtReprintReceipts/gtReprintReceipts.module";
import { GtPMScheduleModule } from "./gtPMSchedule/gtPMSchedule.module";
import { ReorderPointModule } from "./reorderPoint/reorderPoint.module";
import { GtAssetHistoryModule } from "./gtAssetHistory/gtAssetHistory.module";
import { GtCalibrationHistoryModule } from "./gtCalibrationHistory/gtCalibrationHistory.module";
import { GtCalibrationScheduleModule } from "./gtCalibrationSchedule/gtCalibrationSchedule.module";
import { GtInactiveToolsModule } from "./gtInactiveTools/gtInactiveTools.module";
import { GtOverdueAssetsModule } from "./gtOverdueAssets/gtOverdueAssets.module";
import { GtPmHistoryModule } from "./gtPmHistory/gtPmHistory.module";
import { WarehouseModule } from "./warehouse/warehouse.module";
import { RepairOrderModule } from "./repairOrder/repairOrder.module";
import { ExportLicenseModule } from "./exportLicense/exportLicense.module";
import { PopupCodeSetupModule } from "./popupCodeSetup/popupCodeSetup.module";
import { SampleMethodToSampleSizeModule } from "./sampleMethodToSampleSize/sampleMethodToSampleSize.module";
import { ProgramToNotificationRelationModule } from "./programToNotificationRelation/programToNotificationRelation.module";
import { AssetRepairModule } from './assetRepair/assetRepair.module';
import { CustomerMasterModule } from "./customerMaster/customerMaster.module";
import { PartGroupModule } from "./partGroup/partGroup.module";
import { SpecificInstructionModule } from "./specificInstruction/specificInstruction.module";
import { EventsModule } from "./events/events.module";
import { DataSegmentModule } from "./dataSegment/dataSegment.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CodeMaintenanceComponent  } from './codeMaintenance.component';

@NgModule({
    imports: [
        BrowserModule,
        MachineCodeModule,
        InspectionLevelModule,
        CountryCodeModule,
        PartCriticalityCodeModule,
        ActionModule,
        DefectCodeModule,
        MDCategoryCodeModule,
        StandardTextModule,
        ComplaintCodeModule,
        FindingCodeModule,
        DesignAuthorityModule,
        FactoryCodeModule,
        FracasModule,
        WarehouseModule,
        BinLocationModule,
        ProductGroupModule,
        WorkCenterModule,
        DefectLocationModule,
        ProductSubgroupModule,
        PlanningTypeModule,
        EndUsePartModelModule,
        RiskAssessmentLevelModule,
        ProcessCodeModule,
        CriteriaClassificationModule,
        ApprRejectModule,
        WorkOrderTypeModule,
        ProgramCodeModule,
        CriteriaStatusModule,
        ManufacturerModule,
        CorrectiveActionCodeModule,
        ExportClassificationModule,
        CauseCodeModule,
        RecordLockModule,
        ProjectModule,
        TmJobTypeModule,
        TmPersonnelClassModule,
        TmPersonnelTypeModule,
        TaskCodeModule,
        SubscriptionIdentifierModule,
        DepartmentModule,
        WorkShiftModule,
        TitleOccupationModule,
        CustomerTypeModule,
        AmPassFailCodeModule,
        MdTaskCodeModule,
        DetectionControlModule,
        FailureModeModule,
        ChangeClassificationModule,
        PreventionControlModule,
        EnvironmentModule,
        StockroomModule,
        StockRoomLocationModule,
        PreventionControlModule,
        ChangePriorityModule,
        EventLocationModule,
        ManufacturerSiteModule,
        SourceCodeModule,
        CaHumanFactoryCategoryModule,
        CostWorkTypeModule,
        AssetLimitationModule,
        FederalSupplyClassificationModule,
        TmSkillClassificationModule,
        TmSurveyFollowUpFreqModule,
        TmTrainingMethodModule,
        TmRoomSetupModule,
        TmTrainingTypeModule,
        ChangeDispositionModule,
        AssetCategoryModule,
        AssetClassificationModule,
        AssetCriticalityCodeModule,
        FederalSupplyCodeModule,
        IntervalTypeModule,
        ProcedureCodeModule,
        TmEscalationModule,
        SfeWorkOrderPriorityModule,
        PotentialAreasOfImpactModule,
        CapabilityCodeModule,
        QualitativeIndicatorModule,
        SupplierTypeModule,
        SurveyApprovalModule,
        AssetFamilyModule,
        StandardClosureModule,
        IndustrialSecurityClassificationModule,
        StandardDispositionModule,
        RiSkipLotGeneralModule,
        RepairModule,
        RiClauseModule,
        RiPriorityByPartNumberModule,
        RiPriorityByProjectModule,
        ChEscalationModule,
        DmEscalationModule,
        DispositionCodeModule,
        SupplierStatusModule,
        KeyWordModule,
        AssetStatusModule,
        ApqVoidModule,
        FmeVoidModule,
        AllocationStatusModule,
        InventoryStatusModule,
        SampleAdjustModule,
        DmVoidDocumentModule,
        SampleMethodModule,
        GtAssetHistoryModule,
        LocationCodeModule,
        CommodityCodeModule,
        GtCalibrationHistoryModule,
        GtCalibrationScheduleModule,
        GtInactiveToolsModule,
        GtAssetsCurrentlyInUseModule,
        GtCertificationLetterModule,
        GtReprintReceiptsModule,
        GtPMScheduleModule,
        ReorderPointModule,
        GtOverdueAssetsModule,
        GtPmHistoryModule,
        RepairOrderModule,
        ExportLicenseModule,
        PopupCodeSetupModule,
        SampleMethodToSampleSizeModule,
        ProgramToNotificationRelationModule,
        AssetRepairModule,
        EventsModule,
        CustomerMasterModule,
        PartGroupModule,
        SpecificInstructionModule,
        DataSegmentModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CodeMaintenanceComponent
    ],
})
class CodeMaintenanceModule { }

export { CodeMaintenanceModule };
