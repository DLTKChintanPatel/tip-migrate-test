import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./codeMaintenance.component').then(m => m.CodeMaintenanceComponent),
    children: [
        {
            path: '',
            redirectTo: 'action',
            pathMatch: 'full'
        },
        {
            path: 'action',
            loadChildren: () => import('./action/action.routes').then(m => m.ActionRoute)
        },
        {
            path: 'apprreject',
            loadChildren: () => import('./apprReject/apprReject.routes').then(m => m.ApprRejectRoute)
        },
        {
            path: 'approvalgroup',
            loadChildren: () => import('./approvalGroup/approvalGroup.routes').then(m => m.ApprovalGroupRoute)
        },
        {
            path: 'assetfamily',
            loadChildren: () => import('./assetFamily/assetFamily.routes').then(m => m.AssetFamilyRoute)
        },
        {
            path: 'gtassethistory',
            loadComponent: () => import('./gtAssetHistory/gtAssetHistory.component').then(m => m.GtAssetHistory)
        },
        {
            path: 'gtassetscurrentlyinuse',
            loadComponent: () => import('./gtAssetsCurrentlyInUse/gtAssetsCurrentlyInUse.component').then(m => m.GtAssetsCurrentlyInUse)
        },
        {
            path: 'gtcalibrationhistory',
            loadComponent: () => import('./gtCalibrationHistory/gtCalibrationHistory.component').then(m => m.GtCalibrationHistory)
        },
        {
            path: 'gtcalibrationschedule',
            loadComponent: () => import('./gtCalibrationSchedule/gtCalibrationSchedule.component').then(m => m.GtCalibrationSchedule)
        },
        {
            path: 'gtcertificationletter',
            loadComponent: () => import('./gtCertificationLetter/gtCertificationLetter.component').then(m => m.GtCertificationLetter)
        },
        {
            path: 'gtinactivetools',
            loadComponent: () => import('./gtInactiveTools/gtInactiveTools.component').then(m => m.GtInactiveTools)
        },
        {
            path: 'gtoverdueassets',
            loadComponent: () => import('./gtOverdueAssets/gtOverdueAssets.component').then(m => m.GtOverdueAssets)
        },
        {
            path: 'gtpmhistory',
            loadComponent: () => import('./gtPmHistory/gtPmHistory.component').then(m => m.GtPmHistory)
        },
        {
            path: 'gtpmschedule',
            loadComponent: () => import('./gtPMSchedule/gtPMSchedule.component').then(m => m.GtPMSchedule)
        },
        {
            path: 'gtreprintreceipts',
            loadComponent: () => import('./gtReprintReceipts/gtReprintReceipts.component').then(m => m.GtReprintReceipts)
        },
        {
            path: 'assetcategory',
            loadChildren: () => import('./assetCategory/assetCategory.routes').then(m => m.AssetCategoryRoute)
        },
        {
            path: 'assetclassification',
            loadChildren: () => import('./assetClassification/assetClassification.routes').then(m => m.AssetClassificationRoute)
        },
        {
            path: 'allocationstatus',
            loadChildren: () => import('./allocationStatus/allocationStatus.routes').then(m => m.AllocationStatusRoute)
        },
        {
            path: 'assetcriticalitycode',
            loadChildren: () => import('./assetCriticalitycode/assetCriticalityCode.routes').then(m => m.AssetCriticalityCodeRoute)
        },
        {
            path: 'assetlimitation',
            loadChildren: () => import('./assetLimitation/assetLimitation.routes').then(m => m.AssetLimitationRoute)
        },
        {
            path: 'assetstatus',
            loadChildren: () => import('./assetStatus/assetStatus.routes').then(m => m.AssetStatusRoute)
        },
        {
            path: 'binlocation',
            loadChildren: () => import('./binLocation/binLocation.routes').then(m => m.BinLocationRoute)
        },
        {
            path: 'defectcode',
            loadChildren: () => import('./defectCode/defectCode.routes').then(m => m.DefectCodeRoutes)
        },
        {
            path: 'dispositioncode',
            loadChildren: () => import('./dispositionCode/dispositionCode.routes').then(m => m.dispositionCodeRoute)
        },
        {
            path: 'cahumanfactorycategory',
            loadChildren: () => import('./caHumanFactoryCategory/caHumanFactoryCategory.routes').then(m => m.CaHumanFactoryCategoryRoute)
        },
        {
            path: 'causecode',
            loadChildren: () => import('./causeCode/causeCode.routes').then(m => m.CauseCodeRoute)
        },
        {
            path: 'capabilitycode',
            loadChildren: () => import('./capabilityCode/capabilityCode.routes').then(m => m.CapabilityCodeRoute)
        },
        {
            path: 'commoditycode',
            loadChildren: () => import('./commodityCode/commodityCode.routes').then(m => m.CommodityCodeRoute)
        },
        {
            path: 'complaintcode',
            loadChildren: () => import('./complaintCode/complaintCode.routes').then(m => m.ComplaintCodeRoute)
        },
        {
            path: 'criteriaclassification',
            loadChildren: () => import('./criteriaClassification/criteriaClassification.routes').then(m => m.CriteriaClassificationRoutes)
        },
        {
            path: 'criteriastatus',
            loadChildren: () => import('./criteriaStatus/criteriaStatus.routes').then(m => m.CriteriaStatusRoutes)
        },
        {
            path: 'customermaster',
            loadChildren: () => import('./customerMaster/customerMaster.routes').then(m => m.CustomerMasterRoutes)
        },
        {
            path: 'defectlocation',
            loadChildren: () => import('./defectLocation/defectLocation.routes').then(m => m.DefectLocationRoutes)
        },
        {
            path: 'designauthority',
            loadChildren: () => import('./designAuthority/designAuthority.routes').then(m => m.DesignAuthorityRoutes)
        },
        {
            path: 'endusepartmodel',
            loadChildren: () => import('./endUsePartModel/endUsePartModel.routes').then(m => m.EndUsePartModelRoutes)
        },
        {
            path: 'factorycode',
            loadChildren: () => import('./factoryCode/factoryCode.routes').then(m => m.FactoryCodeRoutes)
        },
        {
            path: 'findingcode',
            loadChildren: () => import('./findingCode/findingCode.routes').then(m => m.FindingCodeRoutes)
        },
        {
            path: 'fracas',
            loadChildren: () => import('./fracas/fracas.routes').then(m => m.FracasRoutes)
        },
        {
            path: 'inspectionlevel',
            loadChildren: () => import('./inspectionLevel/inspectionLevel.routes').then(m => m.InspectionLevelRoute)
        },
        {
            path: 'inventorystatus',
            loadChildren: () => import('./inventoryStatus/inventoryStatus.routes').then(m => m.InventoryStatusRoute)
        },
        {
            path: 'itemmaster',
            loadChildren: () => import('./itemMaster/itemMaster.routes').then(m => m.ItemMasterRoute)
        },
        {
            path: 'machinecode',
            loadChildren: () => import('./machineCode/machineCode.routes').then(m => m.MachineCodeRoutes)
        },
        {
            path: 'manufacturer',
            loadChildren: () => import("./manufacturer/manufacturer.routes").then(m => m.ManufacturerRoute)
        },
        {
            path: 'mdtaskcode',
            loadChildren: () => import('./mdTaskCode/mdTaskCode.routes').then(m => m.MdTaskCodeRoute)
        },
        {
            path: 'partcriticalitycode',
            loadChildren: () => import('./partCriticalityCode/partCriticalityCode.routes').then(m => m.PartCriticalityCodeRoutes)
        },
        {
            path: 'partgroup',
            loadChildren: () => import('./partGroup/partGroup.routes').then(m => m.PartGroupRoutes)
        },
        {
            path: 'processcode',
            loadChildren: () => import('./processCode/processCode.routes').then(m => m.ProcessCodeRoutes)
        },
        {
            path: 'productgroup',
            loadChildren: () => import('./productGroup/productGroup.routes').then(m => m.ProductGroupRoutes)
        },
        {
            path: 'productsubgroup',
            loadChildren: () => import('./productSubgroup/productSubgroup.routes').then(m => m.ProductSubgroupRoutes)
        },
        {
            path: 'project',
            loadChildren: () => import('./project/project.routes').then(m => m.ProjectRoute)
        },
        {
            path: 'programcode',
            loadChildren: () => import('./programCode/programCode.routes').then(m => m.ProgramCodeRoutes)
        },
        {
            path: 'qualitativeindicator',
            loadChildren: () => import('./qualitativeIndicator/qualitativeIndicator.routes').then(m => m.QualitativeIndicatorRoute)
        },
        {
            path: "recordlock",
            loadChildren: () => import("./recordLock/recordLock.routes").then(m => m.RecordLockRoute)
        },
        {
            path: 'repairorder',
            loadChildren: () => import('./repairOrder/repairOrder.routes').then(m => m.RepairOrderRoutes)
        },
        {
            path: 'specificinstruction',
            loadChildren: () => import('./specificInstruction/specificInstruction.routes').then(m => m.SpecificInstructionRoute)
        },
        {
            path: 'standardtext',
            loadChildren: () => import('./standardText/standardText.routes').then(m => m.StandardTextRoutes)
        },
        {
            path: 'standardclosure',
            loadChildren: () => import('./standardClosure/standardClosure.routes').then(m => m.standardClosureRoute)
        },
        {
            path: 'standarddisposition',
            loadChildren: () => import('./standardDisposition/standardDisposition.routes').then(m => m.standardDispositionRoute)
        },
        {
            path: 'correctiveactioncode',
            loadChildren: () => import('./correctiveActionCode/correctiveActionCode.routes').then(m => m.CorrectiveActionCodeRoutes)
        },
        {
            path: 'intervaltype',
            loadChildren: () => import('./intervalType/intervalType.routes').then(m => m.IntervalTypeRoute)
        },
        {
            path: 'locationcode',
            loadChildren: () => import('./locationCode/locationCode.routes').then(m => m.LocationCodeRoutes)
        },
        {
            path: 'mdcategorycode',
            loadChildren: () => import("./mdCategoryCode/mdCategoryCode.routes").then(m => m.MdCategoryCodeRoute)
        },
        {
            path: 'procedurecode',
            loadChildren: () => import('./procedureCode/procedureCode.routes').then(m => m.ProcedureCodeRoute)
        },
        {
            path: 'repair',
            loadChildren: () => import('./repair/repair.routes').then(m => m.RepairRoute)
        },
        {
            path: 'reorderpoint',
            loadComponent: () => import('./reorderPoint/reorderPoint.component').then(m => m.ReorderPoint)
        },
        {
            path: 'stockroom',
            loadChildren: () => import('./stockRoom/stockroom.routes').then(m => m.StockroomRoute)
        },
        {
            path: 'stockroomlocation',
            loadChildren: () => import('./stockRoomLocation/stockRoomLocation.routes').then(m => m.StockRoomLocationRoute)
        },
        {
            path: 'supplierstatus',
            loadChildren: () => import('./supplierStatus/supplierStatus.routes').then(m => m.SupplierStatusRoute)
        },
        {
            path: 'suppliertype',
            loadChildren: () => import('./supplierType/supplierType.routes').then(m => m.SupplierTypeRoute)
        },
        {
            path: 'surveyapproval',
            loadChildren: () => import('./surveyApproval/surveyApproval.routes').then(m => m.SurveyApprovalRoute)
        },
        {
            path: 'taskcode',
            loadChildren: () => import("./taskCode/taskCode.routes").then(m => m.TaskCodeRoute)
        },
        {
            path: 'countrycode',
            loadChildren: () => import('./countryCode/countryCode.routes').then(m => m.CountryCodeRoute)
        },
        {
            path: 'department',
            loadChildren: () => import('./department/department.routes').then(m => m.departmentRoute)
        },
        {
            path: 'exportclassification',
            loadChildren: () => import('./exportClassification/exportClassification.routes').then(m => m.ExportClassificationRoute)
        },
        {
            path: 'exportlicense',
            loadChildren: () => import('./exportLicense/exportLicense.routes').then(m => m.ExportLicenseRoute)
        },
        {
            path: 'subscriptionidentifier',
            loadChildren: () => import('./subscriptionIdentifier/subscriptionIdentifier.routes').then(m => m.SubscriptionIdentifierRoute)
        },
        {
            path: 'titleoccupation',
            loadChildren: () => import('./titleOccupation/titleOccupation.routes').then(m => m.TitleOccupationRoute)
        },
        {
            path: 'workordertype',
            loadChildren: () => import('./workOrderType/workOrderType.routes').then(m => m.WorkOrderTypeRoutes)
        },
        {
            path: 'warehouse',
            loadChildren: () => import('./warehouse/warehouse.routes').then(m => m.WarehouseRoutes)
        },
        {
            path: 'workcenter',
            loadChildren: () => import('./workCenter/workCenter.routes').then(m => m.WorkCenterRoutes)
        },
        {
            path: 'workshift',
            loadChildren: () => import('./workShift/workShift.routes').then(m => m.WorkShiftRoute)
        },
        // CH Administration Code Maintenance modules
        {
            path: 'sourcecode',
            loadChildren: () => import('./sourceCode/sourceCode.routes').then(m => m.SourceCodeRoute)
        },
        {
            path: 'customertype',
            loadChildren: () => import('./customerType/customerType.routes').then(m => m.CustomerTypeRoute)
        },
        {
            path: 'environment',
            loadChildren: () => import('./environment/environment.routes').then(m => m.EnvironmentRoute)
        },
        {
            path: 'events',
            loadChildren: () => import('./events/events.routes').then(m => m.eventsRoute)
        },
        {
            path: 'eventlocation',
            loadChildren: () => import('./eventLocation/eventLocation.routes').then(m => m.EventLocationRoute)
        },
        {
            path: 'federalsupplyclassification',
            loadChildren: () => import('./federalSupplyClassification/federalSupplyClassification.routes').then(m => m.FederalSupplyClassificationRoute)
        },
        {
            path: 'federalsupplycode',
            loadChildren: () => import('./federalSupplyCode/federalSupplyCode.routes').then(m => m.FederalSupplyCodeRoute)
        },
        {
            path: 'industrialsecurityclassification',
            loadChildren: () => import('./industrialSecurityClassification/industrialSecurityClassification.routes').then(m => m.IndustrialSecurityClassificationRoute)
        },
        {
            path: 'manufacturersite',
            loadChildren: () => import('./manufacturerSite/manufacturerSite.routes').then(m => m.ManufacturerSiteRoute)
        },
        {
            path: 'costworktype',
            loadChildren: () => import('./costWorkType/costWorkType.routes').then(m => m.CostWorkTypeRoute)
        },
        {
            path: "samplemethod",
            loadChildren: () => import("./sampleMethod/sampleMethod.routes").then(m => m.SampleMethodRoute)
        },
        {
            path: "samplemethodtosamplesize",
            loadChildren: () => import("./sampleMethodToSampleSize/sampleMethodToSampleSize.routes").then(m => m.SampleMethodToSampleSizeRoute)
        },
        {
            path: 'sampleadjust',
            loadChildren: () => import('./sampleAdjust/sampleAdjust.routes').then(m => m.SampleAdjustRoute)
        },
        {
            path: "popupcodesetup",
            loadComponent: () => import("./popupCodeSetup/popupCodeSetup.component").then(m => m.PopupCodeSetup)
        },
        {
            path: "potentialareasofimpact",
            loadChildren: () => import("./potentialAreasOfImpact/potentialAreasOfImpact.routes").then(m => m.potentialAreasOfImpactRoute)
        },
        {
            path: 'tmskillclassification',
            loadChildren: () => import('./tmSkillClassification/tmSkillClassification.routes').then(m => m.TmSkillClassificationRoutes)
        },
        {
            path: 'tmsurveyfollowupfreq',
            loadChildren: () => import('./tmSurveyFollowUpFreq/tmSurveyFollowUpFreq.routes').then(m => m.TmSurveyFollowUpFreqRoutes)
        },
        {
            path: 'tmtrainingmethod',
            loadChildren: () => import('./tmTrainingMethod/tmTrainingMethod.routes').then(m => m.TmTrainingMethodRoutes)
        },
        {
            path: 'tmroomsetup',
            loadChildren: () => import('./tmRoomSetup/tmRoomSetup.routes').then(m => m.TmRoomSetupRoutes)
        },
        {
            path: 'tmtrainingtype',
            loadChildren: () => import('./tmTrainingType/tmTrainingType.routes').then(m => m.TmTrainingTypeRoutes)
        },
        {
            path: 'detectioncontrol',
            loadChildren: () => import('./detectionControl/detectionControl.routes').then(m => m.detectionControlRoute)
        },
        {
            path: 'failuremode',
            loadChildren: () => import('./failureMode/failureMode.routes').then(m => m.failureModeRoute)
        },
        {
            path: 'preventioncontrol',
            loadChildren: () => import('./preventionControl/preventionControl.routes').then(m => m.preventionControlRoute)
        },
    ]
}];

export const CodeMaintenanceRoute = applyUnsavedChangesGuard(routes);
