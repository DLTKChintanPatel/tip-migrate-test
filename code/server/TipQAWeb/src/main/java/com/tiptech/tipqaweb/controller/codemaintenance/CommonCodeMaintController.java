// LINT_TAG 420F3117DFC3EE4BF5A7E19534E48AF6F04A62F12F9CC594ADDE1B26D1C60F06
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;


import com.tiptech.tipqadatamodel.domain.AcExportClassificationRequestDTO;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationResponseDTO;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationSaveRequestDTO;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationSaveResponeDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceSubscriptionIdentifierRequestDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceSubscriptionIdentifierResponseDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceWorkShiftRequestDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceWorkShiftResponseDTO;
import com.tiptech.tipqadatamodel.domain.GtInventoryRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceSubscriptionIdentRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceSubscriptionIdentResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceWorkShiftRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceWorkShiftResponseDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApprRejectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssetLimitationRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssetStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CapabilityCodesListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangeClassificationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangeClassificationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChangeClassificationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangeClassificationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChangeDispositionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangeDispositionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChangeDispositionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangeDispositionUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChangePriorityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangePriorityListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChangePriorityUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChangePriorityUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ClassCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClassCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ClassCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClassCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CloneDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.CodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.Common5WhyPopupResponseDTO;
import com.tiptech.tipqadatamodel.dto.Common5WhyPopupResponseListDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaStatusUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectCodeFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DeleteGPlanApprTypeApprGrpRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeleteOrReactivatePlannApprTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.DesignAuthorityUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.EndUsePartModelLoginIdRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.EndUsePartModelLoginIdRelationListingRequestDTO;
import com.tiptech.tipqadatamodel.dto.EndUsePartModelLoginIdRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.EndUsePartModelLoginIdRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FactoryCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GCategorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCategorySaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GPlanApprTypeApprGrpListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GPlanApprTypeApprGrpListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GPlanningApprovalTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GPlanningApprovalTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GTMasterMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GTransactLogRequestDTO;
import com.tiptech.tipqadatamodel.dto.Get5WhyPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetInspToLotQtyListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetInspToLotQtyListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSampleMethodToSampleSizeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetSampleMethodToSampleSizeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseItemRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseItemRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetInventoryUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetinventoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriaSpecificCalibrationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriahstRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCategoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommCritHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommToCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommToCritRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtCustTransRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtFedSupplyClassRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtFedSupplyCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtIndustrialSecClassRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtIntervalRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtLocationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterCalibrationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterPropertyRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProgramToLoginRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProgramToLoginRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtRepairCdRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtRepairRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtStockRoomRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTestStaionAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolClassRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolFamilyRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTstStationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTstStationRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtVendUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspToLotQtySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.ListFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturerListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturerUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturerUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.MassUpdateEndUsePartModelLoginIdRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.MassUpdateEndUsePartModelLoginRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PopupSetupDataSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.PopupSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProjectUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProjectUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderCloseCheckRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderCloseCheckResponseDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SampleMethodListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SampleMethodListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SampleMethodToSampleSizeSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SampleMethodUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SampleMethodUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveGtEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveLocationCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveUpdateGPlanApprTypeApprGrpRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveUpdateGPlanningApprovalTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveUpdateGPlanningApprovalTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveWarehouseRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveWarehouseRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.SfeWorkOrderPriorityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeWorkOrderPriorityListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SfeWorkOrderPriorityUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeWorkOrderPriorityUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureListRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureListResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardTextListRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardTextListResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardTextUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardTextUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.dto.WarehouseMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkCenterUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkCenterUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRepairNumListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRepairNumListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ActionCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ActionCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApprRejectListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprRejectUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApprRejectUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.AssetLimitationResponseDTO;
import com.tiptech.tipqaservices.dto.AssetLimitationResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetStatusResponseDTO;
import com.tiptech.tipqaservices.dto.AssetStatusResponseListDTO;
import com.tiptech.tipqaservices.dto.BinLocationListRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationListResponseDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CapabilityCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.CauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CauseCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CauseCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ClauseCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ClauseCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CostWorkTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.CostWorkTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CostWorkTypeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CostWorkTypeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CountryCodeQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CountryCodeQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CreateLogEventRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CustomerTypeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerTypeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityListRequestDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityListResponseDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.DetectionControlListRequestDTO;
import com.tiptech.tipqaservices.dto.DetectionControlListResponseDTO;
import com.tiptech.tipqaservices.dto.DetectionControlUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.DetectionControlUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.EndUsePartModelListRequestDTO;
import com.tiptech.tipqaservices.dto.EndUsePartModelListResponseDTO;
import com.tiptech.tipqaservices.dto.EndUsePartModelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.EndUsePartModelUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.EnvironmentListRequestDTO;
import com.tiptech.tipqaservices.dto.EnvironmentListResponseDTO;
import com.tiptech.tipqaservices.dto.EnvironmentUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.EnvironmentUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.EventAuditAtRevisionRequestDTO;
import com.tiptech.tipqaservices.dto.EventAuditAtRevisionResponseDTO;
import com.tiptech.tipqaservices.dto.EventAuditListResponseDTO;
import com.tiptech.tipqaservices.dto.EventListRequestDTO;
import com.tiptech.tipqaservices.dto.EventListResponseDTO;
import com.tiptech.tipqaservices.dto.EventLocationListRequestDTO;
import com.tiptech.tipqaservices.dto.EventLocationListResponseDTO;
import com.tiptech.tipqaservices.dto.EventLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.EventLocationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.EventRequestDTO;
import com.tiptech.tipqaservices.dto.EventResponseDTO;
import com.tiptech.tipqaservices.dto.EventUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.EventUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FailureModeListRequestDTO;
import com.tiptech.tipqaservices.dto.FailureModeListResponseDTO;
import com.tiptech.tipqaservices.dto.FailureModeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FailureModeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FindingCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FindingCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GSkillLevelOverrideListRequestDTO;
import com.tiptech.tipqaservices.dto.GSkillLevelOverrideListResponseDTO;
import com.tiptech.tipqaservices.dto.GTransactLogResponseListDTO;
import com.tiptech.tipqaservices.dto.GetEventPartNumberRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetEventPartNumberRelListResponseDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelListResponseDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelPartsRequestDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelPartsResponseDTO;
import com.tiptech.tipqaservices.dto.GetPersonnelTitleDTO;
import com.tiptech.tipqaservices.dto.GtCalCriteriaSpecificCalibrationResponseDTO;
import com.tiptech.tipqaservices.dto.GtCalCriteriahstResponseDTO;
import com.tiptech.tipqaservices.dto.GtCalCriteriahstResponseListDTO;
import com.tiptech.tipqaservices.dto.GtCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.GtCategoryResponseListDTO;
import com.tiptech.tipqaservices.dto.GtCommCodeReponseDTO;
import com.tiptech.tipqaservices.dto.GtCommCodeReponseListDTO;
import com.tiptech.tipqaservices.dto.GtCommCritHistResponseDTO;
import com.tiptech.tipqaservices.dto.GtCommCritHistResponseListDTO;
import com.tiptech.tipqaservices.dto.GtCommCritResponseDTO;
import com.tiptech.tipqaservices.dto.GtCommToCritResponseDTO;
import com.tiptech.tipqaservices.dto.GtCommToCritResponseListDTO;
import com.tiptech.tipqaservices.dto.GtCustTransResponseDTO;
import com.tiptech.tipqaservices.dto.GtCustTransResponseListDTO;
import com.tiptech.tipqaservices.dto.GtCustTransResposesListDTO;
import com.tiptech.tipqaservices.dto.GtEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyClassResponseDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyClassResponseListDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyCodeResponseDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.GtIndustrialSecClassResponseDTO;
import com.tiptech.tipqaservices.dto.GtIndustrialSecClassResponseListDTO;
import com.tiptech.tipqaservices.dto.GtIntervalResponseDTO;
import com.tiptech.tipqaservices.dto.GtIntervalResponseListDTO;
import com.tiptech.tipqaservices.dto.GtLocationResponseDTO;
import com.tiptech.tipqaservices.dto.GtLocationResponseListDTO;
import com.tiptech.tipqaservices.dto.GtMasterCalibrationResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterHistResponseListDTO;
import com.tiptech.tipqaservices.dto.GtMasterPropertyRecordResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterResponseListDTO;
import com.tiptech.tipqaservices.dto.GtMasterUsageResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterUsageResponseListDTO;
import com.tiptech.tipqaservices.dto.GtPreventMaintenanceResponseListDTO;
import com.tiptech.tipqaservices.dto.GtProcessAllowedListDTO;
import com.tiptech.tipqaservices.dto.GtProcessResponseListDTO;
import com.tiptech.tipqaservices.dto.GtProgramToLoginResponseListDTO;
import com.tiptech.tipqaservices.dto.GtPwadminRequestDTO;
import com.tiptech.tipqaservices.dto.GtPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.GtRepairCdResponseDTO;
import com.tiptech.tipqaservices.dto.GtRepairCdResponseListDTO;
import com.tiptech.tipqaservices.dto.GtRepairResponseDTO;
import com.tiptech.tipqaservices.dto.GtStdUsedResponeListDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomResponseDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomResponseListDTO;
import com.tiptech.tipqaservices.dto.GtTestStationAuditRequestDTO;
import com.tiptech.tipqaservices.dto.GtToolClassResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolClassResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolFamilyResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolFamilyResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolUseResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolUseResponseListDTO;
import com.tiptech.tipqaservices.dto.GtTstStationResponseListDTO;
import com.tiptech.tipqaservices.dto.GtTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GtVendUseResponseDTO;
import com.tiptech.tipqaservices.dto.GtVendUseResponseListDTO;
import com.tiptech.tipqaservices.dto.LogEventListRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventListResponseDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryListRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteListRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.MassReassCommNcCaReesponseDTO;
import com.tiptech.tipqaservices.dto.MassReassignCommNcCaRequestDTO;
import com.tiptech.tipqaservices.dto.OperationStatusListRequestDTO;
import com.tiptech.tipqaservices.dto.OperationStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.PartCriticalityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.PartCriticalityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.PreventionControlListRequestDTO;
import com.tiptech.tipqaservices.dto.PreventionControlListResponseDTO;
import com.tiptech.tipqaservices.dto.PreventionControlUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.PreventionControlUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.SampleAdjustListReponseDTO;
import com.tiptech.tipqaservices.dto.SampleAdjustRequestDTO;
import com.tiptech.tipqaservices.dto.SampleAdjustSetupReponseDTO;
import com.tiptech.tipqaservices.dto.SaveCountryCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCountryCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGSkillLevelOverrideRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLabelDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLabelDataResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateTitleOccupationRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateEventPartNumberRelRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateEventSegmentRelRequestDTO;
import com.tiptech.tipqaservices.dto.SourceCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.SourceCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.SourceCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SourceCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.TitleOccupationQueryRequestDTO;
import com.tiptech.tipqaservices.dto.TitleOccupationQueryResponseDTO;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import com.tiptech.tipqaservices.service.FactoryService;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author rs
 */
@RestController(value = "CommonCodeMaintController")

public class CommonCodeMaintController {

    final static Logger logger = LogManager.getLogger(CommonCodeMaintController.class);

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private FactoryService factoryService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    private TipPopupMapUtilService tipPopupMapUtilService;

    
    @RequestMapping(value = "gt/getGtPwadmin", method = RequestMethod.PUT)
    public GtPwadminResponseDTO getGtPwadmin(@RequestBody GtPwadminRequestDTO req) {
        GtPwadminResponseDTO response = null;
        //this end-point is being called from app component
        try {
            if(req == null) {
                response = new GtPwadminResponseDTO();
                response.setMessage("No requrest information passed.");
                return response;
            }
            if(req.validate()) {
                response = commonCodeMaintService.getGtPwadmin(req);
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtPwadminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/listFactoryCodes", method = RequestMethod.PUT)
    public FactoryCodeListResponseDTO listFactoryCodes(@RequestBody ListFactoryCodeRequestDTO req) {
        FactoryCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = factoryService.listFactoryCodes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FactoryCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/listCommodityCodes", method = RequestMethod.PUT)
    public CommCodeListResponseDTO listCommodityCodes(@RequestBody ListCommCodeRequestDTO req) {
        CommCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953", "RIfrmRiCommodityToCriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listCommodityCodes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CommCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/listPartGroups", method = RequestMethod.PUT)
    public PartGroupListResponseDTO listPartGroups(@RequestBody PartGroupListRequestDTO req) {
        PartGroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPartGroup953", "RIfrmRiPgrpToCrit70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listPartGroups(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new PartGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/listClauseCodes", method = RequestMethod.PUT)
    public ClauseCodeListResponseDTO listClauseCodes(@RequestBody ClauseCodeListRequestDTO req) {
        ClauseCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953", "RIfrmClauseToCriteria70", "RIfrmGClauseCode92"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listClauseCodes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ClauseCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveClauseCode", method = RequestMethod.PUT)
    public ClauseCodeUpdateResponseDTO updateSaveClauseCode(@RequestBody ClauseCodeUpdateRequestDTO request) {
        ClauseCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmGClauseCode92"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveClauseCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ClauseCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteOrReactivateClauseCode", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateClauseCode(@RequestBody ClauseCodeDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmGClauseCode92"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.deleteOrReactivateClauseCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/listActionCodes", method = RequestMethod.PUT)
    public ActionCodeListResponseDTO listActionCodes(@RequestBody ActionCodeListRequestDTO req) {
        ActionCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAction953", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listActionCodes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ActionCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveActionCode", method = RequestMethod.PUT)
    public ActionCodeUpdateResponseDTO updateSaveActionCode(@RequestBody ActionCodeUpdateRequestDTO request) {
        ActionCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAction953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveActionCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ActionCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteOrReactivateActionCode", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateActionCode(@RequestBody ActionCodeDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAction953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.deleteOrReactivateActionCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/listFindingCodes", method = RequestMethod.PUT)
    public FindingCodeListResponseDTO listFindingCodes(@RequestBody FindingCodeListRequestDTO req) {
        FindingCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFinding953", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listFindingCodes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindingCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveFindingCode", method = RequestMethod.PUT)
    public FindingCodeUpdateResponseDTO updateSaveFindingCode(@RequestBody FindingCodeUpdateRequestDTO request) {
        FindingCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFinding953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveFindingCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindingCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteOrReactivateFindingCode", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateFindingCode(@RequestBody FindingCodeDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFinding953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.deleteOrReactivateFindingCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/listPartCriticalities", method = RequestMethod.PUT)
    public PartCriticalityListResponseDTO listPartCriticalities(@RequestBody PartCriticalityListRequestDTO req) {
        PartCriticalityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPartCriticalityCode953", "CAfrmCaProcess1", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listPartCriticalities(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new PartCriticalityListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSavePartCriticality", method = RequestMethod.PUT)
    public PartCriticalityUpdateResponseDTO updateSavePartCriticality(@RequestBody PartCriticalityUpdateRequestDTO request) {
        PartCriticalityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPartCriticalityCode953", "MDfrmPartCriticalityCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSavePartCriticality(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PartCriticalityUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteOrReactivatePartCriticality", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivatePartCriticality(@RequestBody PartCriticalityDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.deleteOrReactivatePartCriticality(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/listCommodityCodeLoginIdRelations", method = RequestMethod.PUT)
    public CommCodeLoginIdRelationListResponseDTO listCommodityCodeLoginIdRelations(@RequestBody CommCodeLoginIdRelationListRequestDTO req) {
        CommCodeLoginIdRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listCommodityCodeLoginIdRelations(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CommCodeLoginIdRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/listCommodityCodeClauseCodeRelations", method = RequestMethod.PUT)
    public CommCodeClauseCodeRelationListResponseDTO listCommodityCodeClauseCodeRelations(@RequestBody CommCodeClauseCodeRelationListRequestDTO req) {
        CommCodeClauseCodeRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listCommCodeClauseCodeRelations(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CommCodeClauseCodeRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/listPartGroupClauseCodeRelations", method = RequestMethod.PUT)
    public PartGroupClauseCodeRelationListResponseDTO listPartGroupClauseCodeRelations(@RequestBody PartGroupClauseCodeRelationListRequestDTO req) {
        PartGroupClauseCodeRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listPartGroupClauseCodeRelations(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new PartGroupClauseCodeRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getBinLocationList", method = RequestMethod.PUT)
    public BinLocationListResponseDTO getBinLocationList(@RequestBody BinLocationListRequestDTO request) {
        BinLocationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmBinLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getBinLocationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BinLocationListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveBinLocation", method = RequestMethod.PUT)
    public BinLocationUpdateResponseDTO updateSaveBinLocation(@RequestBody BinLocationUpdateRequestDTO request) {
        BinLocationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmBinLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveBinLocation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BinLocationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getDetectionControlList", method = RequestMethod.PUT)
    public DetectionControlListResponseDTO getDetectionControlList(@RequestBody DetectionControlListRequestDTO request) {
        DetectionControlListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeDetectionControl1103", "FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getDetectionControlList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DetectionControlListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveDetectionControl", method = RequestMethod.PUT)
    public DetectionControlUpdateResponseDTO updateSaveDetectionControl(@RequestBody DetectionControlUpdateRequestDTO request) {
        DetectionControlUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeDetectionControl1103", "FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveDetectionControl(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DetectionControlUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getPreventionControlList", method = RequestMethod.PUT)
    public PreventionControlListResponseDTO getPreventionControlList(@RequestBody PreventionControlListRequestDTO request) {
        PreventionControlListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmePreventionControl1103", "FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getPreventionControlList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PreventionControlListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSavePreventionControl", method = RequestMethod.PUT)
    public PreventionControlUpdateResponseDTO updateSavePreventionControl(@RequestBody PreventionControlUpdateRequestDTO request) {
        PreventionControlUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmePreventionControl1103", "FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSavePreventionControl(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PreventionControlUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getFailureModeList", method = RequestMethod.PUT)
    public FailureModeListResponseDTO getFailureModeList(@RequestBody FailureModeListRequestDTO request) {
        FailureModeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeFailureMode1103", "FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getFailureModeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FailureModeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveFailureMode", method = RequestMethod.PUT)
    public FailureModeUpdateResponseDTO updateSaveFailureMode(@RequestBody FailureModeUpdateRequestDTO request) {
        FailureModeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeFailureMode1103", "FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveFailureMode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FailureModeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getLogEventSummaryList", method = RequestMethod.PUT)
    public LogEventSummaryListResponseDTO getLogEventSummaryList(@RequestBody LogEventSummaryListRequestDTO request) {
        LogEventSummaryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnLogEvents5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getLogEventSummaryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LogEventSummaryListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getLogEventList", method = RequestMethod.PUT)
    public LogEventListResponseDTO getLogEventList(@RequestBody LogEventListRequestDTO request) {
        LogEventListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnLogEvents5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getLogEventList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LogEventListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getEventList", method = RequestMethod.PUT)
    public EventListResponseDTO getEventList(@RequestBody EventListRequestDTO request) {
        EventListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214", "SNfrmSnLogEvents5", "SNfrmMTBFReporting1147", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getEventList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getEvent", method = RequestMethod.PUT)
    public EventResponseDTO getEvent(@RequestBody EventRequestDTO request) {
        EventResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getEvent(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getEventAudit", method = RequestMethod.PUT)
    public EventAuditListResponseDTO getEventAudit(@RequestBody EventListRequestDTO request) {
        EventAuditListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214", "SNfrmSnLogEvents5", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getEventAudit(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventAuditListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getEventAuditAtRevision", method = RequestMethod.PUT)
    public EventAuditAtRevisionResponseDTO getEventAuditAtRevision(@RequestBody EventAuditAtRevisionRequestDTO request) {
        EventAuditAtRevisionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnLogEvents5", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getEventAuditAtRevision(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventAuditAtRevisionResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/createLogEvent", method = RequestMethod.PUT)
    public BaseDTO createLogEvent(@RequestBody CreateLogEventRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnLogEvents5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.createLogEvent(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveEvent", method = RequestMethod.PUT)
    public EventUpdateResponseDTO updateSaveEvent(@RequestBody EventUpdateRequestDTO request) {
        EventUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnLogEvents5", "SNfrmSnEvents214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveEvent(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "cm/getEventPartNumberRelList", method = RequestMethod.PUT)
    public @ResponseBody
    GetEventPartNumberRelListResponseDTO getEventPartNumberRelList(@RequestBody GetEventPartNumberRelListRequestDTO req) {
        GetEventPartNumberRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return commonCodeMaintService.getEventPartNumberRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetEventPartNumberRelListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/saveUpdateEventPartNumberRel", method = RequestMethod.PUT)
    public @ResponseBody
    GetEventPartNumberRelListResponseDTO saveUpdateEventPartNumberRel(@RequestBody SaveUpdateEventPartNumberRelRequestDTO req) {
        GetEventPartNumberRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return commonCodeMaintService.saveUpdateEventPartNumberRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetEventPartNumberRelListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getEventSegmentRelList", method = RequestMethod.PUT)
    public @ResponseBody
    GetEventSegmentRelListResponseDTO getEventSegmentRelList(@RequestBody GetEventSegmentRelListRequestDTO req) {
        GetEventSegmentRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnLogEvents5", "SNfrmSnEvents214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return commonCodeMaintService.getEventSegmentRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetEventSegmentRelListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getEventSegmentRelParts", method = RequestMethod.PUT)
    public @ResponseBody
    GetEventSegmentRelPartsResponseDTO getEventSegmentRelParts(@RequestBody GetEventSegmentRelPartsRequestDTO req) {
        GetEventSegmentRelPartsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return commonCodeMaintService.getEventSegmentRelParts(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetEventSegmentRelPartsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/saveUpdateEventSegmentRel", method = RequestMethod.PUT)
    public @ResponseBody
    GetEventSegmentRelListResponseDTO saveUpdateEventSegmentRel(@RequestBody SaveUpdateEventSegmentRelRequestDTO req) {
        GetEventSegmentRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return commonCodeMaintService.saveUpdateEventSegmentRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetEventSegmentRelListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCauseCodeList", method = RequestMethod.PUT)
    public CauseCodeListResponseDTO getCauseCodeList(@RequestBody CauseCodeListRequestDTO request) {
        CauseCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCause953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getCauseCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CauseCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveCauseCode", method = RequestMethod.PUT)
    public CauseCodeUpdateResponseDTO updateSaveCauseCode(@RequestBody CauseCodeUpdateRequestDTO request) {
        CauseCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCause953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCauseCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CauseCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getApprRejectList", method = RequestMethod.PUT)
    public ApprRejectListResponseDTO getApprRejectList(@RequestBody ApprRejectListRequestDTO request) {
        ApprRejectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmApprReject953", "CAtsApprovals336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getApprRejectList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApprRejectListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveApprReject", method = RequestMethod.PUT)
    public ApprRejectUpdateResponseDTO updateSaveApprReject(@RequestBody ApprRejectUpdateRequestDTO request) {
        ApprRejectUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmApprReject953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveApprReject(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApprRejectUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCorrectiveActionCodeList", method = RequestMethod.PUT)
    public CorrectiveActionCodeListResponseDTO getCorrectiveActionCodeList(@RequestBody CorrectiveActionCodeListRequestDTO request) {
        CorrectiveActionCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCorrectiveAction953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getCorrectiveActionCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CorrectiveActionCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveCorrectiveActionCode", method = RequestMethod.PUT)
    public CorrectiveActionCodeUpdateResponseDTO updateSaveCorrectiveActionCode(@RequestBody CorrectiveActionCodeUpdateRequestDTO request) {
        CorrectiveActionCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCorrectiveAction953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCorrectiveActionCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CorrectiveActionCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getDesignAuthorityList", method = RequestMethod.PUT)
    public DesignAuthorityListResponseDTO getDesignAuthorityList(@RequestBody DesignAuthorityListRequestDTO request) {
        DesignAuthorityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDesignAuthority953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getDesignAuthorityList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DesignAuthorityListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveDesignAuthority", method = RequestMethod.PUT)
    public DesignAuthorityUpdateResponseDTO updateSaveDesignAuthority(@RequestBody DesignAuthorityUpdateRequestDTO request) {
        DesignAuthorityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDesignAuthority953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveDesignAuthority(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DesignAuthorityUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveDefectCode", method = RequestMethod.PUT)
    public DefectCodeUpdateResponseDTO updateSaveDefectCode(@RequestBody DefectCodeUpdateRequestDTO request) {
        DefectCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveDefectCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DefectCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveDispositionCode", method = RequestMethod.PUT)
    public DispositionCodeUpdateResponseDTO updateSaveDispositionCode(@RequestBody DispositionCodeUpdateRequestDTO request) {
        DispositionCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmGDispCodes188"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveDispositionCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DispositionCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveDefectLocation", method = RequestMethod.PUT)
    public DefectLocationUpdateResponseDTO updateSaveLocationCode(@RequestBody DefectLocationUpdateRequestDTO request) {
        DefectLocationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveDefectLocation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DefectLocationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getDefectLocationList", method = RequestMethod.PUT)
    public DefectLocationListResponseDTO getDefectLocationList(@RequestBody DefectLocationListRequestDTO request) {
        DefectLocationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDefectLocation953", "MDfrmDefectLocToDefect953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getDefectLocationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DefectLocationListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getStandardClosureList", method = RequestMethod.PUT)
    public StandardClosureListResponseDTO getStandardClosureList(@RequestBody StandardClosureListRequestDTO request) {
        StandardClosureListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcCloseCmnts188"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getStandardClosureList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardClosureListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveStandardClosure", method = RequestMethod.PUT)
    public StandardClosureUpdateResponseDTO updateSaveStandardClosure(@RequestBody StandardClosureUpdateRequestDTO request) {
        StandardClosureUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcCloseCmnts188"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveStandardClosure(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardClosureUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getStandardDispositionList", method = RequestMethod.PUT)
    public StandardDispositionListResponseDTO getStandardDispositionList(@RequestBody StandardDispositionListRequestDTO request) {
        StandardDispositionListResponseDTO response = null;
        //this end-point is being called from tip-linked-nc-creation-prompt
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getStandardDispositionList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardDispositionListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveStandardDisposition", method = RequestMethod.PUT)
    public StandardDispositionUpdateResponseDTO updateSaveStandardDisposition(@RequestBody StandardDispositionUpdateRequestDTO request) {
        StandardDispositionUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcDispCmnts188"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveStandardDisposition(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardDispositionUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getTaskCodeList", method = RequestMethod.PUT)
    public TaskCodeListResponseDTO getTaskCodeList(@RequestBody TaskCodeListRequestDTO request) {
        TaskCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskCode188"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getTaskCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TaskCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveTaskCode", method = RequestMethod.PUT)
    public TaskCodeUpdateResponseDTO updateSaveTaskCode(@RequestBody TaskCodeUpdateRequestDTO request) {
        TaskCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcTaskCode188"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveTaskCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TaskCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getComplaintCodeList", method = RequestMethod.PUT)
    public ComplaintCodeListResponseDTO getComplaintCodeList(@RequestBody ComplaintCodeListRequestDTO request) {
        ComplaintCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmComplaintCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getComplaintCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComplaintCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveComplaintCode", method = RequestMethod.PUT)
    public ComplaintCodeUpdateResponseDTO updateSaveComplaintCode(@RequestBody ComplaintCodeUpdateRequestDTO request) {
        ComplaintCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmComplaintCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveComplaintCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComplaintCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getChangeDispositionList", method = RequestMethod.PUT)
    public ChangeDispositionListResponseDTO getChangeDispositionList(@RequestBody ChangeDispositionListRequestDTO request) {
        ChangeDispositionListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmChangeDisposition1133"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getChangeDispositionList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChangeDispositionListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveChangeDisposition", method = RequestMethod.PUT)
    public ChangeDispositionUpdateResponseDTO updateSaveChangeDisposition(@RequestBody ChangeDispositionUpdateRequestDTO request) {
        ChangeDispositionUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmChangeDisposition1133"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveChangeDisposition(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChangeDispositionUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getChangeClassificationList", method = RequestMethod.PUT)
    public ChangeClassificationListResponseDTO getChangeClassificationList(@RequestBody ChangeClassificationListRequestDTO request) {
        ChangeClassificationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmChangeClassification1133", "CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getChangeClassificationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChangeClassificationListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveChangeClassification", method = RequestMethod.PUT)
    public ChangeClassificationUpdateResponseDTO updateSaveChangeClassification(@RequestBody ChangeClassificationUpdateRequestDTO request) {
        ChangeClassificationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmChangeClassification1133"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveChangeClassification(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChangeClassificationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getChangePriorityList", method = RequestMethod.PUT)
    public ChangePriorityListResponseDTO getChangePriorityList(@RequestBody ChangePriorityListRequestDTO request) {
        ChangePriorityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmChangeClassification1133", "CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getChangePriorityList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChangePriorityListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveChangePriority", method = RequestMethod.PUT)
    public ChangePriorityUpdateResponseDTO updateSaveChangePriority(@RequestBody ChangePriorityUpdateRequestDTO request) {
        ChangePriorityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmChangePriority1133"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveChangePriority(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChangePriorityUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveWorkCenter", method = RequestMethod.PUT)
    public WorkCenterUpdateResponseDTO updateSaveWorkCenter(@RequestBody WorkCenterUpdateRequestDTO request) {
        WorkCenterUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkCenter953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveWorkCenter(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkCenterUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getWorkOrderTypeList", method = RequestMethod.PUT)
    public WorkOrderTypeListResponseDTO getWorkOrderTypeList(@RequestBody WorkOrderTypeListRequestDTO request) {
        WorkOrderTypeListResponseDTO response = null;
        //this end-point is being called from tip-work-order-find-form
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getWorkOrderTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveWorkOrderType", method = RequestMethod.PUT)
    public WorkOrderTypeUpdateResponseDTO updateSaveWorkOrderType(@RequestBody WorkOrderTypeUpdateRequestDTO request) {
        WorkOrderTypeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrderType953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveWorkOrderType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveFactoryCode", method = RequestMethod.PUT)
    public FactoryCodeUpdateResponseDTO updateSaveFactoryCode(@RequestBody FactoryCodeUpdateRequestDTO request) {
        FactoryCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveFactoryCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FactoryCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveCommodityCode", method = RequestMethod.PUT)
    public CommCodeUpdateResponseDTO updateSaveCommodityCode(@RequestBody CommCodeUpdateRequestDTO request) {
        CommCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFactory953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCommodityCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CommCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSavePartGroup", method = RequestMethod.PUT)
    public PartGroupUpdateResponseDTO updateSavePartGroup(@RequestBody PartGroupUpdateRequestDTO request) {
        PartGroupUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPartGroup953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSavePartGroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PartGroupUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveCommodityCodeLoginIdRelation", method = RequestMethod.PUT)
    public CommCodeLoginIdRelationUpdateResponseDTO updateSaveCommodityCodeLoginIdRelation(@RequestBody CommCodeLoginIdRelationUpdateRequestDTO request) {
        CommCodeLoginIdRelationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCommodityCodeLoginIdRelation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CommCodeLoginIdRelationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveCommodityCodeClauseCodeRelation", method = RequestMethod.PUT)
    public CommCodeClauseCodeRelationUpdateResponseDTO updateSaveCommodityCodeClauseCodeRelation(@RequestBody CommCodeClauseCodeRelationUpdateRequestDTO request) {
        CommCodeClauseCodeRelationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCommodityCodeClauseCodeRelation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CommCodeClauseCodeRelationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSavePartGroupClauseCodeRelation", method = RequestMethod.PUT)
    public PartGroupClauseCodeRelationUpdateResponseDTO updateSavePartGroupClauseCodeRelation(@RequestBody PartGroupClauseCodeRelationUpdateRequestDTO request) {
        PartGroupClauseCodeRelationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSavePartGroupClauseCodeRelation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PartGroupClauseCodeRelationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getProgramCodeList", method = RequestMethod.PUT)
    public ProgramCodeListResponseDTO getProgramCodeList(@RequestBody ProgramCodeListRequestDTO request) {
        ProgramCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgram953", "GTfrmGtProgramToLogin476", "MDfrmProgramToPlanAprovalRelation953", "MDfrmProjectToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getProgramCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProgramCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveProgramCode", method = RequestMethod.PUT)
    public ProgramCodeUpdateResponseDTO updateSaveProgramCode(@RequestBody ProgramCodeUpdateRequestDTO request) {
        ProgramCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveProgramCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProgramCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getProgramCode", method = RequestMethod.PUT)
    public ProgramCodeResponseDTO getProgramCode(@RequestBody ProgramCodeRequestDTO request) {
        ProgramCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgram953", "GTfrmGtProgramToLogin476", "MDfrmProgramToPlanAprovalRelation953", "MDfrmProjectToProgram953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getProgramCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProgramCodeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getProcessCodeList", method = RequestMethod.PUT)
    public ProcessCodeListResponseDTO getProcessCodeList(@RequestBody ProcessCodeListRequestDTO request) {
        ProcessCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProcess953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getProcessCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProcessCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveProcessCode", method = RequestMethod.PUT)
    public ProcessCodeUpdateResponseDTO updateSaveProgramCode(@RequestBody ProcessCodeUpdateRequestDTO request) {
        ProcessCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProcess953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveProcessCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProcessCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getDepartmentListForCodeMaintenance", method = RequestMethod.PUT)
    public CodeMaintenanceDepartmentListResponseDTO getDepartmentListForCodeMaintenance(@RequestBody CodeMaintenanceDepartmentListRequestDTO request) {
        CodeMaintenanceDepartmentListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGDepartments330", "TMfrmTMPersonnelMaster571"};
        try {
            if(request.isFromDmViewer()){
                response = commonCodeMaintService.getDepartmentList(request);
            }else {
                if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                    response = commonCodeMaintService.getDepartmentList(request);
                } else {
                    throw new IllegalStateException("Unauthorized Access");
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CodeMaintenanceDepartmentListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateDepartmentListForCodeMaintenance", method = RequestMethod.PUT)
    public SaveCodeMaintenanceDepartmentListResponseDTO saveOrUpdateDepartmentListForCodeMaintenance(@RequestBody SaveCodeMaintenanceDepartmentListRequestDTO request) {
        SaveCodeMaintenanceDepartmentListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGDepartments330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateDepartmentRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveCodeMaintenanceDepartmentListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getSubscriptionIdentsForCodeMaintenance", method = RequestMethod.PUT)
    public CodeMaintenanceSubscriptionIdentifierResponseDTO getSubscriptionIdentsForCodeMaintenance(@RequestBody CodeMaintenanceSubscriptionIdentifierRequestDTO request) {
        CodeMaintenanceSubscriptionIdentifierResponseDTO response = null;
        //this end-point is being called from tip-process-subscription
        try {
            response = commonCodeMaintService.getSubscriptionIdents(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CodeMaintenanceSubscriptionIdentifierResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateSubscriptionIdentForCodeMaintenance", method = RequestMethod.PUT)
    public SaveCodeMaintenanceSubscriptionIdentResponseDTO saveOrUpdateSubscriptionIdentForCodeMaintenance(@RequestBody SaveCodeMaintenanceSubscriptionIdentRequestDTO request) {
        SaveCodeMaintenanceSubscriptionIdentResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGSubscriptionIdent330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateSubscriptionIdentRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveCodeMaintenanceSubscriptionIdentResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getWorkShiftsForCodeMaintenance", method = RequestMethod.PUT)
    public CodeMaintenanceWorkShiftResponseDTO getWorkShiftsForCodeMaintenance(@RequestBody CodeMaintenanceWorkShiftRequestDTO request) {
        CodeMaintenanceWorkShiftResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGWorkShift330", "TMfrmTMPersonnelMaster571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getWorkShifts(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CodeMaintenanceWorkShiftResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateWorkShiftForCodeMaintenance", method = RequestMethod.PUT)
    public SaveCodeMaintenanceWorkShiftResponseDTO saveOrUpdateWorkShiftForCodeMaintenance(@RequestBody SaveCodeMaintenanceWorkShiftRequestDTO request) {
        SaveCodeMaintenanceWorkShiftResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGWorkShift330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateWorkShiftRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveCodeMaintenanceWorkShiftResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getTitleOccupationQueryResult", method = RequestMethod.PUT)
    public TitleOccupationQueryResponseDTO getTitleOccupationQueryResult(@RequestBody TitleOccupationQueryRequestDTO request) {
        TitleOccupationQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcPersonnelTitle330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getTitleOccupationQueryResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TitleOccupationQueryResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateTitleOccupationData", method = RequestMethod.PUT)
    public GetPersonnelTitleDTO saveOrUpdateTitleOccupationData(@RequestBody SaveOrUpdateTitleOccupationRequestDTO request) {
        GetPersonnelTitleDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcPersonnelTitle330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateTitleOccupationData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetPersonnelTitleDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCountryCodeQueryResult", method = RequestMethod.PUT)
    public CountryCodeQueryResponseDTO getCountryCodeQueryResult(@RequestBody CountryCodeQueryRequestDTO request) {
        CountryCodeQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcCountryCode330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getCountryCodeQueryResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CountryCodeQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateCountryCode", method = RequestMethod.PUT)
    public SaveCountryCodeResponseDTO saveOrUpdateCountryCode(@RequestBody SaveCountryCodeRequestDTO request) {
        SaveCountryCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcCountryCode330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateCountryCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveCountryCodeResponseDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getWarehouseQueryResult", method = RequestMethod.PUT)
    public GetWarehouseListResponseDTO getWarehouseQueryResult(@RequestBody GetWarehouseListRequestDTO request) {
        GetWarehouseListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWarehouse953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getWarehouseQueryResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetWarehouseListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateWarehouse", method = RequestMethod.PUT)
    public SaveWarehouseRecordResponseDTO saveOrUpdateWarehouse(@RequestBody SaveWarehouseRecordRequestDTO request) {
        SaveWarehouseRecordResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWarehouse953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateWarehouse(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveWarehouseRecordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getWarehouseItemRelationList", method = RequestMethod.PUT)
    public GetWarehouseItemRelationListResponseDTO getWarehouseItemRelationList(@RequestBody GetWarehouseItemRelationListRequestDTO request) {
        GetWarehouseItemRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWarehouse953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getWarehouseItemRelationDTOs(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetWarehouseItemRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateWarehouseItemRelations", method = RequestMethod.PUT)
    public SuccessDTO updateWarehouseItemRelations(@RequestBody WarehouseMassUpdateRequestDTO request) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWarehouse953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.updateWarehouseItemRelations(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    } 

    @RequestMapping(value = "/cm/getLocationCodeList", method = RequestMethod.PUT)
    public LocationCodeListResponseDTO getLocationCodeList(@RequestBody LocationCodeListRequestDTO request) {
        LocationCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getLocationCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LocationCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateLocationCode", method = RequestMethod.PUT)
    public SaveLocationCodeResponseDTO saveOrUpdateLocationCode(@RequestBody SaveLocationCodeRequestDTO request) {
        SaveLocationCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateLocationCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveLocationCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/locCodeBinRelUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    LocCodeBinRelResponseDTO locCodeBinRelUpdate(@RequestBody LocCodeBinRelSaveRequestDTO req) {
        LocCodeBinRelResponseDTO response = new LocCodeBinRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.locCodeBinRelUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LocCodeBinRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/locCodeBinRelList", method = RequestMethod.PUT)
    public @ResponseBody
    LocCodeBinRelResponseDTO locCodeBinRelList(@RequestBody LocCodeBinRelListRequestDTO req) {
        LocCodeBinRelResponseDTO response = new LocCodeBinRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmLocation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.locCodeBinRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LocCodeBinRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/assetStatusQueryScreen", method = RequestMethod.PUT)
    public AssetStatusResponseListDTO getAssetStatusQueryScreen(@RequestBody AssetStatusRequestDTO req) {
        AssetStatusResponseListDTO response = null;
        //this end-point is being called from tip-asset-status-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getAssetStatusQueryScreen(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetStatusResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateAssetStatusQueryScreen", method = RequestMethod.PUT)
    public AssetStatusResponseDTO saveOrUpdateAssetStatusQueryScreen(@RequestBody AssetStatusRequestDTO request) {
        AssetStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtStatusCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateAssetStatusQueryScreen(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AssetStatusResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteAssetStatusQueryScreen", method = RequestMethod.PUT)
    public AssetStatusResponseDTO deleteAssetStatusQueryScreen(@RequestBody AssetStatusRequestDTO request) {
        AssetStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtStatusCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteAssetStatusQueryScreen(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AssetStatusResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/assetLimitation", method = RequestMethod.PUT)
    public AssetLimitationResponseListDTO getAssetLimitation(@RequestBody AssetLimitationRequestDTO req) throws IllegalArgumentException, IllegalAccessException, Exception {
        AssetLimitationResponseListDTO response = null;
        //this end-point is being called from tip-asset-limitation-find-form
      //  AspectUtils aut=new AspectUtils();
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getAssetLimitation(req);
               
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetLimitationResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
             
        return response;
        
    }

    @RequestMapping(value = "/cm/saveOrUpdateAssetLimitation", method = RequestMethod.PUT)
    public AssetLimitationResponseDTO saveOrUpdateAssetLimitation(@RequestBody AssetLimitationRequestDTO request) {
        AssetLimitationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolLimitationCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateAssetLimitation(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.info(e.getMessage(), e);
            response = new AssetLimitationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteAssetLimitation", method = RequestMethod.PUT)
    public AssetLimitationResponseDTO deleteAssetLimitation(@RequestBody AssetLimitationRequestDTO request) {
        AssetLimitationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolLimitationCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteAssetLimitation(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AssetLimitationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/assetCriticality", method = RequestMethod.PUT)
    public GtToolCriticalityResponseListDTO getAssetCriticalityCode(@RequestBody GtToolCriticalityRequestDTO req) {
        GtToolCriticalityResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolCriticalityCode262", "GTfrmGtMaintBase231", "GTfrmCheckInCustomer233", "GTfrmCheckInEmp233",
        "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    response = commonCodeMaintService.getAssetCriticalityCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtToolCriticalityResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateAssetCriticalityCodes", method = RequestMethod.PUT)
    public GtToolCriticalityResponseDTO saveOrUpdateAssetCriticalityCode(@RequestBody GtToolCriticalityRequestDTO request) {
        GtToolCriticalityResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolCriticalityCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateAssetCriticalityCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolCriticalityResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteAssetCriticality", method = RequestMethod.PUT)
    public GtToolCriticalityResponseDTO deleteAssetCriticality(@RequestBody GtToolCriticalityRequestDTO request) {
        GtToolCriticalityResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolCriticalityCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteAssetCriticalityCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolCriticalityResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/assetCategory", method = RequestMethod.PUT)
    public GtCategoryResponseListDTO getAssetCategory(@RequestBody GtCategoryRequestDTO req) {
        GtCategoryResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCategoryCodes262", "GTfrmGtMaintBase231", "GTfrmConsumableItem1150"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getAssetCategory(req);

                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCategoryResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateAssetCategory", method = RequestMethod.PUT)
    public GtCategoryResponseDTO saveOrUpdateAssetCategory(@RequestBody GtCategoryRequestDTO request) {
        GtCategoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCategoryCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateAssetCategory(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCategoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteOrReActivateAssetCategory", method = RequestMethod.PUT)
    public GtCategoryResponseDTO deleteOrReActivateAssetCategory(@RequestBody GtCategoryRequestDTO request) {
        GtCategoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCategoryCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteOrReActivateAssetCategory(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCategoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getStockRoom", method = RequestMethod.PUT)
    public GtStockRoomResponseListDTO getStockRoom(@RequestBody GtStockRoomRequestDTO req) {
        GtStockRoomResponseListDTO response = null;
        //this end-point is being called from tip-stock-room-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getStockRoom(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtStockRoomResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateStockRoom", method = RequestMethod.PUT)
    public GtStockRoomResponseDTO saveOrUpdateStockRoom(@RequestBody GtStockRoomRequestDTO request) {
        GtStockRoomResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtStockRooms262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateStockRoom(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtStockRoomResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteStockRoom", method = RequestMethod.PUT)
    public GtStockRoomResponseDTO deleteStockRoom(@RequestBody GtStockRoomRequestDTO request) {
        GtStockRoomResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtStockRooms262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteStockRoom(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtStockRoomResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getStockRoomLocation", method = RequestMethod.PUT)
    public GtLocationResponseListDTO getStockRoomLocation(@RequestBody GtLocationRequestDTO req) {
         GtLocationResponseListDTO response = null;
         //this end-point is being called from tip-stock-room-loc-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getStockRoomLocation(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtLocationResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateStockRoomLocation", method = RequestMethod.PUT)
    public GtLocationResponseDTO  saveOrUpdateStockRoomLocation(@RequestBody GtLocationRequestDTO request) {
        GtLocationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtLocationCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateStockRoomLocation(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtLocationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteStockRoomLocation", method = RequestMethod.PUT)
    public  GtLocationResponseDTO deleteStockRoomLocation(@RequestBody GtLocationRequestDTO request) {
         GtLocationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtLocationCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteStockRoomLocation(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtLocationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getAssetClassification", method = RequestMethod.PUT)
    public GtToolClassResponseListDTO getAssetClassification(@RequestBody GtToolClassRequestDTO req) {
         GtToolClassResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolClass262", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getAssetClassification(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtToolClassResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateAssetClassification", method = RequestMethod.PUT)
    public GtToolClassResponseDTO  saveOrUpdateAssetClassification(@RequestBody GtToolClassRequestDTO request) {
        GtToolClassResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolClass262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateAssetClassification(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolClassResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteAssetClassification", method = RequestMethod.PUT)
    public  GtToolClassResponseDTO deleteAssetClassification(@RequestBody GtToolClassRequestDTO request) {
         GtToolClassResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolClass262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteAssetClassification(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtToolClassResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getRepair", method = RequestMethod.PUT)
    public GtRepairCdResponseListDTO getRepair(@RequestBody GtRepairCdRequestDTO req) {
         GtRepairCdResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRepair233", "GTfrmGtRepairCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getRepair(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtRepairCdResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateRepair", method = RequestMethod.PUT)
    public GtRepairCdResponseDTO  saveOrUpdateRepair(@RequestBody GtRepairCdRequestDTO request) {
        GtRepairCdResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRepairCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateRepair(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtRepairCdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteRepair", method = RequestMethod.PUT)
    public  GtRepairCdResponseDTO deleteRepair(@RequestBody GtRepairCdRequestDTO request) {
         GtRepairCdResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRepairCodes262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteRepair(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtRepairCdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getProcedureCode", method = RequestMethod.PUT)
    public GtCommCodeReponseListDTO getProcedureCode(@RequestBody GtCommCodeRequestDTO req) {
         GtCommCodeReponseListDTO response = null;
         //this end-point is being called from tip-procedure-code-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getProcedureCode(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCommCodeReponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateProcedureCode", method = RequestMethod.PUT)
    public GtCommCodeReponseDTO  saveOrUpdateProcedureCode(@RequestBody GtCommCodeRequestDTO request) {
        GtCommCodeReponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateProcedureCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCommCodeReponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteProcedureCode", method = RequestMethod.PUT)
    public  GtCommCodeReponseDTO deleteProcedureCode(@RequestBody GtCommCodeRequestDTO request) {
         GtCommCodeReponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteProcedureCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtCommCodeReponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
   @RequestMapping(value = "/cm/getIntervalType", method = RequestMethod.PUT)
    public GtIntervalResponseListDTO getIntervalType(@RequestBody GtIntervalRequestDTO req) {
         GtIntervalResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTfrmGTIntervalType262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getIntervalType(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtIntervalResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateIntervalType", method = RequestMethod.PUT)
    public GtIntervalResponseDTO  saveOrUpdateIntervalType(@RequestBody GtIntervalRequestDTO request) {
        GtIntervalResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTIntervalType262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateIntervalType(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtIntervalResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteIntervalType", method = RequestMethod.PUT)
    public  GtIntervalResponseDTO deleteIntervalType(@RequestBody GtIntervalRequestDTO request) {
         GtIntervalResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTIntervalType262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteIntervalType(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtIntervalResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getFederalSupplyClassification", method = RequestMethod.PUT)
    public GtFedSupplyClassResponseListDTO getFederalSupplyClassification(@RequestBody GtFedSupplyClassRequestDTO req) {
         GtFedSupplyClassResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtFedSupplyClass262", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getFederalSupplyClassification(req);
                }
            }else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtFedSupplyClassResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateFederalSupplyClassification", method = RequestMethod.PUT)
    public GtFedSupplyClassResponseDTO  saveOrUpdateFederalSupplyClassification(@RequestBody GtFedSupplyClassRequestDTO request) {
        GtFedSupplyClassResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtFedSupplyClass262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateFederalSupplyClassification(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtFedSupplyClassResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteFederalSupplyClassification", method = RequestMethod.PUT)
    public  GtFedSupplyClassResponseDTO deleteFederalSupplyClassification(@RequestBody GtFedSupplyClassRequestDTO request) {
         GtFedSupplyClassResponseDTO response = null;
         //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.deleteFederalSupplyClassification(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtFedSupplyClassResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getFederalSupplyCode", method = RequestMethod.PUT)
    public GtFedSupplyCodeResponseListDTO getFederalSupplyCode(@RequestBody GtFedSupplyCodeRequestDTO req) {
         GtFedSupplyCodeResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtFedSupplyCode262", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getFederalSupplyCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtFedSupplyCodeResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateFederalSupplyCode", method = RequestMethod.PUT)
    public GtFedSupplyCodeResponseDTO  saveOrUpdateFederalSupplyCode(@RequestBody GtFedSupplyCodeRequestDTO request) {
        GtFedSupplyCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtFedSupplyCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateFederalSupplyCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtFedSupplyCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteFederalSupplyCode", method = RequestMethod.PUT)
    public  GtFedSupplyCodeResponseDTO deleteFederalSupplyCode(@RequestBody GtFedSupplyCodeRequestDTO request) {
         GtFedSupplyCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtFedSupplyCode262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteFederalSupplyCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtFedSupplyCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getIndustrialSecurityClassification", method = RequestMethod.PUT)
    public GtIndustrialSecClassResponseListDTO getIndustrialSecurityClassification(@RequestBody GtIndustrialSecClassRequestDTO req) {
         GtIndustrialSecClassResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTfrmIndustrialSecClassification262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getIndustrialSecurityClassification(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtIndustrialSecClassResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateIndustrialSecurityClassification", method = RequestMethod.PUT)
    public GtIndustrialSecClassResponseDTO  saveOrUpdateIndustrialSecurityClassification(@RequestBody GtIndustrialSecClassRequestDTO request) {
        GtIndustrialSecClassResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmIndustrialSecClassification262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateIndustrialSecurityClassification(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtIndustrialSecClassResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteIndustrialSecurityClassification", method = RequestMethod.PUT)
    public  GtIndustrialSecClassResponseDTO deleteIndustrialSecurityClassification(@RequestBody GtIndustrialSecClassRequestDTO request) {
         GtIndustrialSecClassResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmIndustrialSecClassification262"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteIndustrialSecurityClassification(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtIndustrialSecClassResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getCommonCalibration", method = RequestMethod.PUT)
    public GtCommCritResponseDTO getCommonCalibration(@RequestBody GtCommCritRequestDTO req) {
        GtCommCritResponseDTO response = null;
        //this end-point is being called from tip-common-criteria-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getCommonCalibration(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCommCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateCommonCalibration", method = RequestMethod.PUT)
    public GtCommCritResponseDTO  saveOrUpdateCommonCalibration(@RequestBody GtCommCritRequestDTO request) {
        GtCommCritResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateCommonCalibration(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCommCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getCommonRelation", method = RequestMethod.PUT)
    public GtCommToCritResponseListDTO getCommonRelation(@RequestBody GtCommToCritRequestDTO req) {
        GtCommToCritResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommToCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getCommonRelation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCommToCritResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    /*@RequestMapping(value = "/cm/saveOrUpdateCommonRelation", method = RequestMethod.PUT)
    public GtCommToCritResponseDTO  saveOrUpdateCommonRelation(@RequestBody GtCommToCritRequestDTO request) {
        GtCommToCritResponseDTO response = null;
        try {
            response = commonCodeMaintService.saveOrUpdateCommonRelation(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCommToCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
     */
    @RequestMapping(value = "/cm/getSpecificCalibration", method = RequestMethod.PUT)
    public GtCalCriteriaSpecificCalibrationResponseDTO getSpecificCalibration(@RequestBody GtCalCriteriaSpecificCalibrationRequestDTO req) {
        GtCalCriteriaSpecificCalibrationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtDfltCrit477", "GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getSpecificCalibration(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCalCriteriaSpecificCalibrationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateSpecificCalibration", method = RequestMethod.PUT)
    public GtCalCriteriaSpecificCalibrationResponseDTO saveOrUpdateSpecificCalibration(@RequestBody GtCalCriteriaSpecificCalibrationRequestDTO request) {
        GtCalCriteriaSpecificCalibrationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtDfltCrit477", "GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveorUpdateSpecificCalibration(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCalCriteriaSpecificCalibrationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getProgramToLogin", method = RequestMethod.PUT)
    public GtProgramToLoginResponseListDTO getProgramToLogin(@RequestBody GtProgramToLoginRequestDTO req) {
        GtProgramToLoginResponseListDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtProgramToLogin476"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    responseDTO = commonCodeMaintService.getProgramToLogin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            responseDTO = new GtProgramToLoginResponseListDTO();
            responseDTO.setMessage(e.getMessage());
            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }

        return responseDTO;

    }

    @RequestMapping(value = "/cm/saveorUpdateProgramToLoginRelation", method = RequestMethod.PUT)
    public GtProgramToLoginResponseListDTO saveorUpdateProgramToLoginRelation(@RequestBody GtProgramToLoginRequestListDTO req) {
        GtProgramToLoginResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtProgramToLogin476"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateProgramToLogin(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtProgramToLoginResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    @RequestMapping(value = "cm/deleteGtProgramToLoginRel", method = RequestMethod.PUT)
    public ResultDTO deleteGtProgramToLoginRel(@RequestBody GtProgramToLoginRequestDTO request) {
        ResultDTO response = new ResultDTO();
        boolean deleteResponse = false;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtProgramToLogin476"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                deleteResponse = commonCodeMaintService.deleteGtProgramToLoginRel(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        if(deleteResponse){
            response.setSuccess(deleteResponse);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateProceduretoCommonRelation", method = RequestMethod.PUT)
    public GtCommToCritResponseListDTO saveOrUpdateProceduretoCommonRelation(@RequestBody GtCommToCritRequestListDTO req) {
        GtCommToCritResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommToCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveAndUpdateProceduretoCommonRelation(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;

    }

    @RequestMapping(value = "/cm/getToolFamilyList", method = RequestMethod.PUT)
    public GtToolFamilyResponseListDTO getGtToolFamily(@RequestBody GtToolFamilyRequestDTO req) {
        GtToolFamilyResponseListDTO response = null;
        //this end-point is being called from tip-asset-family-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getGtToolFamily(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolFamilyResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveToolFamily", method = RequestMethod.PUT)
    public GtToolFamilyResponseDTO saveOrUpdateGtToolFamily(@RequestBody GtToolFamilyRequestDTO request) {
        GtToolFamilyResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolFamily475"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.saveOrUpdateGtToolFamily(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolFamilyResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteGtToolFamily", method = RequestMethod.PUT)
    public GtToolFamilyResponseDTO deleteGtToolFamily(@RequestBody GtToolFamilyRequestDTO request) {
        GtToolFamilyResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtToolFamily475"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteGtToolFamily(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolFamilyResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getGtType", method = RequestMethod.PUT)
    public GtTypeResponseDTO getGtType(@RequestBody GtTypeRequestDTO req) {
        GtTypeResponseDTO response = null;
        //this end-pont is being called from tip-tool-type-find-form
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getGtType(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getGtTypeHist", method = RequestMethod.PUT)
    public GtTypeResponseDTO getGtTypeHist(@RequestBody GtTypeRequestDTO req) {
        GtTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtType475"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtTypeHist(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getSpecificCalibrationHist", method = RequestMethod.PUT)
    public GtCalCriteriahstResponseListDTO getGtCalCriteriahst(@RequestBody GtCalCriteriahstRequestDTO req) {
        GtCalCriteriahstResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtDfltCrit477", "GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtCalCriteriahst(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCalCriteriahstResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateGtCalCriteriahst", method = RequestMethod.PUT)
    public GtCalCriteriahstResponseDTO saveorUpdateGtCalCriteriahst(@RequestBody GtCalCriteriahstRequestDTO req) {
        GtCalCriteriahstResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveorUpdateGtCalCriteriahst(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCalCriteriahstResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveGtType", method = RequestMethod.PUT)
    public GtTypeResponseDTO saveOrUpdateGtType(@RequestBody GtTypeRequestDTO request) {
        GtTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtType475"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.saveOrUpdateGtType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteGtTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteGtTypeRecord(@RequestBody GtTypeRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtType475"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.deleteGtTypeRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCommonCalibrationHist", method = RequestMethod.PUT)
    public GtCommCritHistResponseListDTO getCommonCalibrationHist(@RequestBody GtCommCritHistRequestDTO req) {
        GtCommCritHistResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getCommonCalibrationHist(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCommCritHistResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateCommonCalibrationHist", method = RequestMethod.PUT)
    public GtCommCritHistResponseDTO saveOrUpdateCommonCalibrationHist(@RequestBody GtCommCritHistRequestDTO request) {
        GtCommCritHistResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveOrUpdateCommonCalibrationHist(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCommCritHistResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtMaster", method = RequestMethod.PUT)
    public GtMasterResponseListDTO getGtMaster(@RequestBody GtMasterRequestDTO req) {
        GtMasterResponseListDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getGtMaster(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtMasterResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/gt/getGtMaster", method = RequestMethod.PUT)
    public GtMasterResponseListDTO getGtMasterAPI(@RequestBody GtMasterRequestDTO req) {
        GtMasterResponseListDTO response = null;
        //api call -> request object deos not have loginId
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getGtMaster(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtMasterResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/queryGtMaster", method = RequestMethod.PUT)
    public GtMasterResponseListDTO queryGtMaster(@RequestBody QueryRequestDTO req) {
        GtMasterResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.queryGtMaster(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtMasterResponseListDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/gtProcessData", method = RequestMethod.PUT)
    public GtProcessResponseDTO gtProcessData(@RequestBody GtProcessRequestDTO req) {
        GtProcessResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = commonCodeMaintService.gtProcessData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (NullPointerException e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtProcessResponseDTO();
            response.setMessage("NULL_POINTER_EXCEPTION");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtProcessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
        
    }
    
    @RequestMapping(value = "/gt/queryGtProcess", method = RequestMethod.PUT)
    public GtProcessResponseListDTO queryGtProcess(@RequestBody QueryRequestDTO req) {
        GtProcessResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(!isNullorEmpty(req.getRadioChoice()) && StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.queryGtProcess(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtProcessResponseListDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/queryGtProcessList", method = RequestMethod.PUT)
    public GtProcessResponseListDTO queryGtProcessList(@RequestBody QueryRequestDTO req) {
        GtProcessResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(!isNullorEmpty(req.getRadioChoice()) && StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.queryGtProcessList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error("Exception Occurred : " + e.getMessage(), e);
            response = new GtProcessResponseListDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtMasterHist", method = RequestMethod.PUT)
    public GtMasterHistResponseListDTO getGtMasterHist(@RequestBody GtMasterHistRequestDTO req) {
        GtMasterHistResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtMasterHist(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtMasterHistResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getToolRepair", method = RequestMethod.PUT)
    public GtRepairResponseDTO getToolRepair(@RequestBody GtRepairRequestDTO req) {
        GtRepairResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRepair233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getToolRepair(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtRepairResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveOrUpdateToolRepair", method = RequestMethod.PUT)
    public GtRepairResponseDTO saveOrUpdateToolRepair(@RequestBody GtRepairRequestDTO request) {
        GtRepairResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRepair233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateToolRepair(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtRepairResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getOutTransactions", method = RequestMethod.PUT)
    public GtCustTransResponseListDTO getOutTransactions(@RequestBody GtCustTransRequestDTO req) {
        GtCustTransResponseListDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getOutTransactions(req);
            }
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCustTransResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateOutTransactions", method = RequestMethod.PUT)
    public GtCustTransResponseDTO saveOrUpdateOutTransactions(@RequestBody GtCustTransRequestDTO request) {
        GtCustTransResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveOrUpdateOutTransactions(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCustTransResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getGtCustTransList", method = RequestMethod.PUT)
    public GtCustTransResposesListDTO getGtCustTransList(@RequestBody GtCustTransRequestDTO req) {
        GtCustTransResposesListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmViewToolGTTransactions233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtCustTransList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCustTransResposesListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtMasterUsage", method = RequestMethod.PUT)
    public GtMasterUsageResponseListDTO getGtMasterUsage(@RequestBody GtMasterUsageRequestDTO req) {
        GtMasterUsageResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtMasterUsage(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtMasterUsageResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveOrUpdateGtMasterUsage", method = RequestMethod.PUT)
    public GtMasterUsageResponseDTO saveOrupdateGtMasterUsage(@RequestBody GtMasterUsageRequestDTO request) {
        GtMasterUsageResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveOrUpdateGtMasterUsage(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterUsageResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtPreventMaintenance", method = RequestMethod.PUT)
    public GtPreventMaintenanceResponseListDTO getGtPreventMaintenance(@RequestBody GtPreventMaintenanceRequestDTO req) {
        GtPreventMaintenanceResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtEscalation476", "GTfrmGtMaintBase231", "GTfrmCheckInCustomer233","GTfrmCheckInEmp233","GTfrmCheckInSupplier233","GTfrmTransferInEmp233", "GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtPreventMaintenance(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtPreventMaintenanceResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveOrUpdateGtPreventMaintenance", method = RequestMethod.PUT)
    public GtPreventMaintenanceResponseListDTO saveOrupdateGtPreventMaintenance(@RequestBody GtPreventMaintenanceRequestDTO request) {
        GtPreventMaintenanceResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateGtPreventMaintenance(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtPreventMaintenanceResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtListForEsc", method = RequestMethod.PUT)
    public  GtMasterResponseListDTO getGtListForEsc(@RequestBody GtListEscalationRequestDTO req) {
        GtMasterResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtEscalation476"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGtListForEsc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new  GtMasterResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveGtEscalationData", method = RequestMethod.PUT)
    public GtEscalationResponseDTO saveGtEscalationData(@RequestBody SaveGtEscalationDataRequestDTO req) {
        GtEscalationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtEscalation476"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.saveGtEscalationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new  GtEscalationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/gt/getInventory", method = RequestMethod.PUT)
    public GtAssetinventoryResponseDTO getInventory(@RequestBody GtInventoryRequestDTO req) {
        GtAssetinventoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMassInventoryUpdate233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getInventory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtAssetinventoryResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveOrUpdateInventory", method = RequestMethod.PUT)
    public GtAssetinventoryResponseDTO saveOrupdateInventory(@RequestBody GtAssetInventoryUpdateRequestDTO request) {
        GtAssetinventoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMassInventoryUpdate233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateInventory(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtAssetinventoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/massUpdateGtMaster", method = RequestMethod.PUT)
    BaseDTO massUpdateAcIdsBum(@RequestBody GTMasterMassUpdateRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            commonCodeMaintService.massUpdateGtMaster(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/cm/getInTransactions", method = RequestMethod.PUT)
    public GtToolUseResponseListDTO getInTransactions(@RequestBody GtToolUseRequestDTO req) {
        GtToolUseResponseListDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getInTransactions(req);
            }
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtToolUseResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateInTransactions", method = RequestMethod.PUT)
    public GtToolUseResponseDTO saveOrUpdateInTransactions(@RequestBody GtToolUseRequestDTO request) {
        GtToolUseResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveOrUpdateInTransactions(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolUseResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtMasterCalibration", method = RequestMethod.PUT)
    public GtMasterCalibrationResponseDTO getGtMasterCalibration(@RequestBody GtMasterCalibrationRequestDTO req) {
        GtMasterCalibrationResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.getGtMasterCalibration(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtMasterCalibrationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }

    @RequestMapping(value = "/gt/saveorupdateGtMasterCalibration", method = RequestMethod.PUT)
    public GtMasterCalibrationResponseDTO saveorupdateGtMasterCalibration(@RequestBody GtMasterCalibrationRequestDTO request) {
        GtMasterCalibrationResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveorupdateGtMasterCalibration(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterCalibrationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/gt/getGtMasterPropertyRecord", method = RequestMethod.PUT)
    public GtMasterPropertyRecordResponseDTO getGtMasterPropertyRecord(@RequestBody GtMasterPropertyRecordRequestDTO req) {
        GtMasterPropertyRecordResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.getGtMasterPropertyRecord(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterPropertyRecordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveandupdateGtMasterPropertyRecord", method = RequestMethod.PUT)
    public GtMasterPropertyRecordResponseDTO saveandupdateGtMasterPropertyRecord(@RequestBody GtMasterPropertyRecordRequestDTO req) {
        GtMasterPropertyRecordResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveandupdateGtMasterPropertyRecord(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterPropertyRecordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtTstStation", method = RequestMethod.PUT)
    public GtTstStationResponseListDTO getGtTstStation(@RequestBody GtTstStationRequestDTO req) {

        GtTstStationResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTtsTestStation232"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getToolNum() != null && req.getBusinessUnit() != null) {
                    response = commonCodeMaintService.getGtTstStation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtTstStationResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveAndUpdateGtTstStation", method = RequestMethod.PUT)
    public GtTstStationResponseListDTO saveandupdateGtTstStation(@RequestBody GtTstStationRequestListDTO request) {
        GtTstStationResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTtsTestStation232"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveandupdateGtTstStation(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtTstStationResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getTestStationAuditTrail", method = RequestMethod.PUT)
    public GtTestStaionAuditTrailResponseDTO saveandupdateGtTstStation(@RequestBody GtTestStationAuditRequestDTO request) {
        GtTestStaionAuditTrailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTtsTestStation232"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getGtTstStationAuditTrail(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtTestStaionAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/getGtStdUsed", method = RequestMethod.PUT)
    public GtStdUsedResponeListDTO getGtStdUsed(@RequestBody GtStdUsedRequestDTO req) {
        GtStdUsedResponeListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTtsStandardToolNumber232"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getGtStdUsed(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtStdUsedResponeListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/saveAndUpdareGtStdUsed", method = RequestMethod.PUT)
    public GtStdUsedResponeListDTO saveandupdareGtStdUsed(@RequestBody GtStdUsedRequestListDTO request) {
        GtStdUsedResponeListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTtsStandardToolNumber232"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveAndUpdareGtStdUsed(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtStdUsedResponeListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }


    @RequestMapping(value = "/gt/saveUpdateDeleteGtRoomLocationRel", method = RequestMethod.PUT)
    public GtAssetToStockRoomResponseDTO saveUpdateDeleteAssetToStockRoomRel(@RequestBody GtAssetToStockRoomSaveUpdateDeleteRequestDTO request) {
        GtAssetToStockRoomResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = commonCodeMaintService.saveUpdateDeleteAssetToStockRoomRel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtAssetToStockRoomResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }

    @RequestMapping(value = "/gt/getGtRoomLocationRelList", method = RequestMethod.PUT)
    public GtAssetToStockRoomSaveUpdateDeleteRequestDTO getGtRoomLocationRelList(@RequestBody GtAssetToStockRoomDTO request) {
        GtAssetToStockRoomSaveUpdateDeleteRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTfrmCheckInCustomer233", "GTfrmCheckInEmp233","GTfrmCheckInSupplier233","GTfrmTransferInEmp233","TCMfrmInventoryMaster998", "TCMfrmTransactionIn998", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = commonCodeMaintService.getGtAssetToStockRoomRelationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtAssetToStockRoomSaveUpdateDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }
    
    @RequestMapping(value = "/gt/getAllowedPairs", method = RequestMethod.PUT)
    public GtProcessAllowedListDTO getAllowedPairs() {
        GtProcessAllowedListDTO response = null;
        //this end-point is not being callled from front-end
        try {
            response = commonCodeMaintService.getAllowedPairs();
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtProcessAllowedListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteGtCommCrit", method = RequestMethod.PUT)
    public GtCommCritResponseDTO deleteGtCommCrit(@RequestBody GtCommCritRequestDTO req) {
         GtCommCritResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteGtCommCrit(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtCommCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }
    
    @RequestMapping(value = "/cm/deleteGtSpecificCrit", method = RequestMethod.PUT)
    public GtCalCriteriaSpecificCalibrationResponseDTO deleteGtSpecificCrit(@RequestBody GtCalCriteriaSpecificCalibrationRequestDTO req) {
         GtCalCriteriaSpecificCalibrationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteGtSpecificCriteria(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  GtCalCriteriaSpecificCalibrationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
     @RequestMapping(value = "/cm/getVendUse", method = RequestMethod.PUT)
    public GtVendUseResponseListDTO getVendUse(@RequestBody GtVendUseRequestDTO req) {
        GtVendUseResponseListDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.getVendUse(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtVendUseResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
      @RequestMapping(value = "/cm/saveOrUpdateVendUse", method = RequestMethod.PUT)
    public GtVendUseResponseDTO saveOrUpdateVendUse(@RequestBody GtVendUseRequestDTO req) {
        GtVendUseResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.saveOrUpdateVendUse(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtVendUseResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

}
    @RequestMapping(value = "/cm/deleteGtCommToCrit", method = RequestMethod.PUT)
    public GtCommToCritResponseDTO deleteGtCommToCrit(@RequestBody GtCommToCritRequestDTO req) {
         GtCommToCritResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = commonCodeMaintService.deleteGtCommToCrit(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCommToCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    } 
    @RequestMapping(value = "/cm/getOperationStatusList", method = RequestMethod.PUT)
    public  OperationStatusListResponseDTO getOperationStatusList(@RequestBody OperationStatusListRequestDTO request) {
         OperationStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpType478"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getOperationStatusList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  OperationStatusListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCriteriaStatusList", method = RequestMethod.PUT)
    public CriteriaStatusListResponseDTO getCriteriaStatusList(@RequestBody CriteriaStatusListRequestDTO request) {
        CriteriaStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCriteriaStatus953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getCriteriaStatusList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CriteriaStatusListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getCriteriaStatusHist", method = RequestMethod.PUT)
    public CriteriaStatusHistResponseDTO getCriteriaStatusHist(@RequestBody CriteriaStatusHistRequestDTO request) {
        CriteriaStatusHistResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCriteriaStatus953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getCriteriaStatusHist(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CriteriaStatusHistResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveCriteriaStatus", method = RequestMethod.PUT)
    public CriteriaStatusUpdateResponseDTO updateSaveCriteriaStatus(@RequestBody CriteriaStatusUpdateRequestDTO request) {
        CriteriaStatusUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCriteriaStatus953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCriteriaStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CriteriaStatusUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/deleteOrReactivateCriteriaStatus", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateCriteriaStatus(@RequestBody CriteriaStatusDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCriteriaStatus953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.deleteOrReactivateCriteriaStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getClassCodeList", method = RequestMethod.PUT)
    public ClassCodeListResponseDTO getClassCodeList(@RequestBody ClassCodeListRequestDTO request) {
        ClassCodeListResponseDTO response = null;
        //this end point is being called from tip-criteria-class-code-find-form
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getClassCodeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ClassCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveClassCode", method = RequestMethod.PUT)
    public ClassCodeUpdateResponseDTO updateSaveClassCode(@RequestBody ClassCodeUpdateRequestDTO request) {
        ClassCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCriteriaClassification953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveClassCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ClassCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getManufacturer", method = RequestMethod.PUT)
    public ManufacturerUpdateResponseDTO getManufacturer(@RequestBody ManufacturerRequestDTO request) {
        ManufacturerUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getManufacturer(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturerUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getManufacturerList", method = RequestMethod.PUT)
    public ManufacturerListResponseDTO getManufacturerList(@RequestBody FindFormManufacturerRequestDTO request) {
        ManufacturerListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmManufacturer953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getManufacturerList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturerListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveManufacturer", method = RequestMethod.PUT)
    public ManufacturerUpdateResponseDTO updateSaveManufacturer(@RequestBody ManufacturerUpdateRequestDTO request) {
        ManufacturerUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmManufacturer953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveManufacturer(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturerUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveProject", method = RequestMethod.PUT)
    public ProjectUpdateResponseDTO updateSaveProject(@RequestBody ProjectUpdateRequestDTO request) {
        ProjectUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProject953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveProject(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProjectUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getStandardTextList", method = RequestMethod.PUT)
    public StandardTextListResponseDTO getStandardTextList(@RequestBody StandardTextListRequestDTO request) {
        StandardTextListResponseDTO response = null;
        //"MDfrmStandardText953", "CAfrmCaType416", "CAtsCauseCorrect336", "CAtsDiscrepancy336", "CAtsFollowup336"
        //this end-point is being called from tip-linked-ca-creation-prompt
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getStandardTextList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardTextListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getStandardTextListForCa", method = RequestMethod.PUT)
    public StandardTextListResponseDTO getStandardTextListForCa(@RequestBody StandardTextListRequestDTO request) {
        StandardTextListResponseDTO response = null;
        //this end-point is being called from tip-ca-std-texts-find-form
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getStandardTextListForCa(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardTextListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveStandardText", method = RequestMethod.PUT)
    public StandardTextUpdateResponseDTO updateSaveStandardText(@RequestBody StandardTextUpdateRequestDTO request) {
        StandardTextUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmStandardText953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveStandardText(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardTextUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getInspectionLevelList", method = RequestMethod.PUT)
    public InspectionLevelListResponseDTO getInspectionLevelList(@RequestBody InspectionLevelListRequestDTO request) {
        InspectionLevelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmInspLevelToLotQty953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getInspectionLevelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectionLevelListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveInspectionLevel", method = RequestMethod.PUT)
    public InspectionLevelUpdateResponseDTO updateSaveInspectionLevel(@RequestBody InspectionLevelUpdateRequestDTO request) {
        InspectionLevelUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmInspectionLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveInspectionLevel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectionLevelUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getCostWorkTypeList", method = RequestMethod.PUT)
    public CostWorkTypeListResponseDTO getCostWorkTypeList(@RequestBody CostWorkTypeListRequestDTO request) {
        CostWorkTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChCostWorkType509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getCostWorkTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CostWorkTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveCostWorkType", method = RequestMethod.PUT)
    public CostWorkTypeUpdateResponseDTO updateSaveCostWorkType(@RequestBody CostWorkTypeUpdateRequestDTO request) {
        CostWorkTypeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChCostWorkType509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCostWorkType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CostWorkTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getSampleMethodList", method = RequestMethod.PUT)
    public SampleMethodListResponseDTO getSampleMethodList(@RequestBody SampleMethodListRequestDTO request) {
        SampleMethodListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmSampleMethod953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getSampleMethodList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SampleMethodListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getFullSampleMethodList", method = RequestMethod.PUT)
    public SampleMethodListResponseDTO getFullSampleMethodList(@RequestBody SampleMethodListRequestDTO request) {
        SampleMethodListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmSampleMethodToSize953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getFullSampleMethodList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SampleMethodListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveSampleMethod", method = RequestMethod.PUT)
    public SampleMethodUpdateResponseDTO updateSaveSampleMethod(@RequestBody SampleMethodUpdateRequestDTO request) {
        SampleMethodUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmSampleMethod953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveSampleMethod(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SampleMethodUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "cm/getInspToLotQtyList", method = RequestMethod.PUT)
    public @ResponseBody GetInspToLotQtyListResponseDTO getInspToLotQtyList(@RequestBody GetInspToLotQtyListRequestDTO request) {
        GetInspToLotQtyListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmInspLevelToLotQty953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getInspToLotQtyList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetInspToLotQtyListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/InspToLotQtySaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody GetInspToLotQtyListResponseDTO InspToLotQtySaveOrUpdate(@RequestBody InspToLotQtySaveOrUpdateRequestDTO request) {
        GetInspToLotQtyListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmInspLevelToLotQty953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.InspToLotQtySaveOrUpdate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetInspToLotQtyListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/getSampleMethodToSampleSizeList", method = RequestMethod.PUT)
    public @ResponseBody GetSampleMethodToSampleSizeListResponseDTO getSampleMethodToSampleSizeList(@RequestBody GetSampleMethodToSampleSizeListRequestDTO request) {
        GetSampleMethodToSampleSizeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmSampleMethodToSize953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getSampleMethodToSampleSizeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetSampleMethodToSampleSizeListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/getSampleAdjustList", method = RequestMethod.PUT)
    public @ResponseBody SampleAdjustListReponseDTO getSampleAdjustList(@RequestBody SampleAdjustRequestDTO request) {
        SampleAdjustListReponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAdjustLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getSampleAdjustList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SampleAdjustListReponseDTO();
            String message = e.getMessage();
            if (StringUtils.isBlank(message)) {
                message = e.getClass().getName();
            }
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/getSampleAdjustSetup", method = RequestMethod.PUT)
    public @ResponseBody SampleAdjustSetupReponseDTO getSampleAdjustSetup(@RequestBody SampleAdjustRequestDTO request) {
        SampleAdjustSetupReponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAdjustLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getSampleAdjustSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SampleAdjustSetupReponseDTO();
            String message = e.getMessage();
            if (StringUtils.isBlank(message)) {
                message = e.getClass().getName();
            }
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/saveSampleAdjustDetail", method = RequestMethod.PUT)
    public @ResponseBody SampleAdjustListReponseDTO saveSampleAdjustDetail(@RequestBody SampleAdjustRequestDTO request) {
        SampleAdjustListReponseDTO response = new SampleAdjustListReponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAdjustLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.saveSampleAdjustDetail(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SampleAdjustListReponseDTO();
            String message = e.getMessage();
            if (StringUtils.isBlank(message)) {
                message = e.getClass().getName();
            }
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/deleteSampleAdjustDetail", method = RequestMethod.PUT)
    public @ResponseBody SuccessDTO deleteSampleAdjustDetail(@RequestBody SampleAdjustRequestDTO request) {
        SuccessDTO response = new SuccessDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmAdjustLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.deleteSampleAdjustDetail(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            String message = e.getMessage();
            if (StringUtils.isBlank(message)) {
                message = e.getClass().getName();
            }
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "cm/sampleMethodToSampleSizeSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody GetSampleMethodToSampleSizeListResponseDTO sampleMethodToSampleSizeSaveOrUpdate(@RequestBody SampleMethodToSampleSizeSaveOrUpdateRequestDTO request) {
        GetSampleMethodToSampleSizeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmSampleMethodToSize953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.sampleMethodToSampleSizeSaveOrUpdate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetSampleMethodToSampleSizeListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/cm/getCustomerTypeList", method = RequestMethod.PUT)
    public CustomerTypeListResponseDTO getCustomerTypeList(@RequestBody CustomerTypeListRequestDTO request) {
        CustomerTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChCustomerTypeCode509", "CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getCustomerTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveCustomerType", method = RequestMethod.PUT)
    public CustomerTypeUpdateResponseDTO updateSaveCustomerType(@RequestBody CustomerTypeUpdateRequestDTO request) {
        CustomerTypeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChCustomerTypeCode509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveCustomerType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getEnvironmentList", method = RequestMethod.PUT)
    public EnvironmentListResponseDTO getEnvironmentList(@RequestBody EnvironmentListRequestDTO request) {
        EnvironmentListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEnvironment509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getEnvironmentList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EnvironmentListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveEnvironment", method = RequestMethod.PUT)
    public EnvironmentUpdateResponseDTO updateSaveEnvironment(@RequestBody EnvironmentUpdateRequestDTO request) {
        EnvironmentUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEnvironment509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveEnvironment(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EnvironmentUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getEventLocationList", method = RequestMethod.PUT)
    public EventLocationListResponseDTO getEventLocationList(@RequestBody EventLocationListRequestDTO request) {
        EventLocationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEventLocation509", "CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getEventLocationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventLocationListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveEventLocation", method = RequestMethod.PUT)
    public EventLocationUpdateResponseDTO updateSaveEventLocation(@RequestBody EventLocationUpdateRequestDTO request) {
        EventLocationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEventLocation509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveEventLocation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EventLocationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getSourceCodeList", method = RequestMethod.PUT)
    public SourceCodeListResponseDTO getSourceCodeList(@RequestBody SourceCodeListRequestDTO request) {
        SourceCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChSourceCode509", "CHfrmChType506","CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getSourceCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SourceCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateSaveSourceCode", method = RequestMethod.PUT)
    public SourceCodeUpdateResponseDTO updateSaveSourceCode(@RequestBody SourceCodeUpdateRequestDTO request) {
        SourceCodeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChSourceCode509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveSourceCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SourceCodeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getManufacturerSiteList", method = RequestMethod.PUT)
    public ManufacturerSiteListResponseDTO getManufacturerSiteList(@RequestBody ManufacturerSiteListRequestDTO request) {
        ManufacturerSiteListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChManufacturerSite509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getManufacturerSiteList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturerSiteListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveManufacturerSite", method = RequestMethod.PUT)
    public ManufacturerSiteUpdateResponseDTO updateSaveManufacturerSite(@RequestBody ManufacturerSiteUpdateRequestDTO request) {
        ManufacturerSiteUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChManufacturerSite509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveManufacturerSite(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturerSiteUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/getAllTablesName", method = RequestMethod.PUT)
    public List<String> getAllTablesName(String fieldName) {
        List<String> list= new ArrayList<String>();
        //this end-point is not being called from front-end
        try {            
                list = commonCodeMaintService.getAllTablesName(fieldName);
            
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
        return list;
    }
    @RequestMapping(value="/cm/saveCSVToDatabase",method=RequestMethod.PUT)
    public String saveCSVToDatabase(String fileName){
        //this end-point is not being called from front-end
        //commonCodeMaintService.saveCSVToDatabase(fileName);
        return "Success";
    }
    
    @RequestMapping(value = "/cm/getRepairOrderList", method = RequestMethod.PUT)
    public RepairOrderListResponseDTO getRepairOrderList(@RequestBody RepairOrderListRequestDTO request) {
        RepairOrderListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRepairOrders953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getRepairOrderList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RepairOrderListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveRepairOrder", method = RequestMethod.PUT)
    public RepairOrderUpdateResponseDTO updateSaveRepairOrder(@RequestBody RepairOrderUpdateRequestDTO request) {
        RepairOrderUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRepairOrders953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveRepairOrder(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RepairOrderUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/checkRepairOrderClose", method = RequestMethod.PUT)
    public RepairOrderCloseCheckResponseDTO checkRepairOrderClose(@RequestBody RepairOrderCloseCheckRequestDTO request) {
        RepairOrderCloseCheckResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRepairOrders953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.checkRepairOrderClose(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RepairOrderCloseCheckResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getWorkOrderRepairNumList", method = RequestMethod.PUT)
    public WorkOrderRepairNumListResponseDTO getWorkOrderRepairNumList(@RequestBody WorkOrderRepairNumListRequestDTO request) {
        WorkOrderRepairNumListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRepairOrders953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getWorkOrderRepairNumList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderRepairNumListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/cloneDataExport", method = RequestMethod.PUT)
    public void cloneDataExport(@RequestBody CloneDataRequestDTO request) {
        //this end-point is not being called from front-end
        try {
            commonCodeMaintService.cloneDataExport(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
    }
    
    @RequestMapping(value = "/cm/cloneDataImport", method = RequestMethod.PUT)
    public void cloneDataImport(@RequestBody CloneDataRequestDTO request) {
        //this end-point is not being called from front-end
        try {
            commonCodeMaintService.cloneDataImport(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
    }
    
    @RequestMapping(value = "/cm/getGTransactLog", method = RequestMethod.PUT)
    public GTransactLogResponseListDTO getGTransactLog(@RequestBody GTransactLogRequestDTO req) {
        GTransactLogResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmTransactionLog326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getGTransactLog(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            e.printStackTrace();
            response = new GTransactLogResponseListDTO();
            response.setMessage(e.getMessage());
            return response;

        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getExportClassificationForCodeMaintenance", method = RequestMethod.PUT)
    public AcExportClassificationResponseDTO getExportClassifactionForCodeMaintenance(@RequestBody AcExportClassificationRequestDTO request) {
        AcExportClassificationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportClassification330","ACfrmExportLicense330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getExportClassifications(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcExportClassificationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveOrUpdateExportClassificationForCodeMaintenance", method = RequestMethod.PUT)
    public AcExportClassificationSaveResponeDTO saveOrUpdateExportClassificationForCodeMaintenance(@RequestBody AcExportClassificationSaveRequestDTO request) {
        AcExportClassificationSaveResponeDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportClassification330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateExportClassificationRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcExportClassificationSaveResponeDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getPlanningApprovalTypeList", method = RequestMethod.PUT)
    public GPlanningApprovalTypeListResponseDTO getGTransactLog(@RequestBody GPlanningApprovalTypeListRequestDTO req) {
        GPlanningApprovalTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953","MDfrmPlanningApprovalType953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.getPlanningApprovalTypeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            e.printStackTrace();
            response = new GPlanningApprovalTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "cm/saveUpdateGPlanningApprovalType", method = RequestMethod.PUT)
    public SaveUpdateGPlanningApprovalTypeResponseDTO saveUpdateGPlanningApprovalType(@RequestBody SaveUpdateGPlanningApprovalTypeRequestDTO request){
        SaveUpdateGPlanningApprovalTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningApprovalType953"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.saveUpdateGPlanningApprovalType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new SaveUpdateGPlanningApprovalTypeResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteOrReactivateGPlanningApprovalType", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivatePlannApprType(@RequestBody DeleteOrReactivatePlannApprTypeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningApprovalType953"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.deleteOrReactivatePlannApprType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new SaveUpdateGPlanningApprovalTypeResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "cm/getGPlanApprovalGroupList", method = RequestMethod.PUT)
    public GPlanApprTypeApprGrpListResponseDTO getGPlanApprovalGroupList(@RequestBody GPlanApprTypeApprGrpListRequestDTO request){
        GPlanApprTypeApprGrpListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningApprovalType953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getGPlanApprovalGroupList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new GPlanApprTypeApprGrpListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "cm/saveUpdateGPlanApprovalGroup", method = RequestMethod.PUT)
    public SaveUpdateGPlanningApprovalTypeRequestDTO saveUpdateGPlanApprTypeApprGrp(
            @RequestBody SaveUpdateGPlanApprTypeApprGrpRequestDTO request) {
        SaveUpdateGPlanningApprovalTypeRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningApprovalType953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.saveUpdateGPlanApprTypeApprGrp(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new SaveUpdateGPlanningApprovalTypeRequestDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }

        return response;
    }

    @RequestMapping(value = "cm/deleteGPlanApprovalGroup", method = RequestMethod.PUT)
    public BaseDTO deleteGPlanApprTypeApprGrp(@RequestBody DeleteGPlanApprTypeApprGrpRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningApprovalType953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.deleteGPlanApprTypeApprGrp(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/performMassReassCommForNcCa", method = RequestMethod.PUT)
    public MassReassCommNcCaReesponseDTO saveOrUpdateExportClassificationForCodeMaintenance(@RequestBody MassReassignCommNcCaRequestDTO request) {
        MassReassCommNcCaReesponseDTO response = null;
        //this end-point is being called from tip-mass-reass-comm-for-nc-ca
        try {
            response = commonCodeMaintService.performMassReassCommForNcCa(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MassReassCommNcCaReesponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getPopupCodeSetupData", method = RequestMethod.PUT)
    public PopupSetupResponseDTO getPopupCodeSetupData(@RequestBody BaseRequestDTO request) {
        PopupSetupResponseDTO response = null;
        try {
            response = commonCodeMaintService.getPopupCodeSetupData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PopupSetupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/savePopupCodeSetupData", method = RequestMethod.PUT)
    public PopupSetupResponseDTO savePopupCodeSetupData(@RequestBody PopupSetupDataSaveRequestDTO request) {
        PopupSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGDllCodesMaint953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.savePopupCodeSetupData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new PopupSetupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getCapabilityCodeList", method = RequestMethod.PUT)
    public CapabilityCodesListResponseDTO getCapabilityCodeList(@RequestBody CapabilityCodesListRequestDTO request) {
        CapabilityCodesListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSrPCodeStatus467"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getCapabilityCodeList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CapabilityCodesListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getSfeWorkOrderPriorityList", method = RequestMethod.PUT)
    public SfeWorkOrderPriorityListResponseDTO getSfeWorkOrderPriorityList(@RequestBody SfeWorkOrderPriorityListRequestDTO request) {
        SfeWorkOrderPriorityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeWorkOrderPriority828"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getSfeWorkOrderPriorityList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SfeWorkOrderPriorityListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/saveOrUpdateSfeWorkOrderPriority", method = RequestMethod.PUT) 
    public SfeWorkOrderPriorityUpdateResponseDTO saveOrUpdateSfeWorkOrderPriority(@RequestBody SfeWorkOrderPriorityUpdateRequestDTO request) {
        SfeWorkOrderPriorityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeWorkOrderPriority828"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveOrUpdateSfeWorkOrderPriority(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SfeWorkOrderPriorityUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getGSkillLevelOverrideList", method = RequestMethod.PUT) 
    public GSkillLevelOverrideListResponseDTO getGSkillLevelOverrideList(@RequestBody GSkillLevelOverrideListRequestDTO request) {
        GSkillLevelOverrideListResponseDTO response = null;
        //this end point is being called from tip-skill-level-override
        try {
            response = commonCodeMaintService.getGSkillLevelOverrideList(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GSkillLevelOverrideListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveGSkillLevelOverride", method = RequestMethod.PUT)
    public BaseDTO saveGSkillLevelOverride(@RequestBody SaveGSkillLevelOverrideRequestDTO request) {
        BaseDTO response = null;

        try {
            commonCodeMaintService.saveGSkillLevelOverride(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response =  new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getEndUsePartModelList", method = RequestMethod.PUT)
    public EndUsePartModelListResponseDTO getEndUsePartModelList(@RequestBody EndUsePartModelListRequestDTO request) {
        EndUsePartModelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGModelNumber953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.getEndUsePartModelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EndUsePartModelListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveEndUsePartModel", method = RequestMethod.PUT)
    public EndUsePartModelUpdateResponseDTO updateSaveEndUsePartModel(@RequestBody EndUsePartModelUpdateRequestDTO request) {
        EndUsePartModelUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGModelNumber953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveEndUsePartModel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EndUsePartModelUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveEndUsePartModelLoginIdRelation", method = RequestMethod.PUT)
    public EndUsePartModelLoginIdRelationUpdateResponseDTO updateSaveCommodityCodeLoginIdRelation(@RequestBody EndUsePartModelLoginIdRelationUpdateRequestDTO request) {
        EndUsePartModelLoginIdRelationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGModelNumber953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.updateSaveEndUsePartModelLoginIdRelation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EndUsePartModelLoginIdRelationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/listEndUsePartModelLoginIdRelations", method = RequestMethod.PUT)
    public EndUsePartModelLoginIdRelationListResponseDTO listEndUsePartModelLoginIdRelations(@RequestBody EndUsePartModelLoginIdRelationListingRequestDTO req) {
        EndUsePartModelLoginIdRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGModelNumber953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.listEndUsePartModelLoginIdRelations(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new EndUsePartModelLoginIdRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/massUdpateEndUsePartModelLoginIdRel", method = RequestMethod.PUT)
    public MassUpdateEndUsePartModelLoginIdRelResponseDTO listEndUsePartModelLoginIdRelations(@RequestBody MassUpdateEndUsePartModelLoginRelRequestDTO req) {
        MassUpdateEndUsePartModelLoginIdRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGModelNumber953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = commonCodeMaintService.massUpdateEndUsePartModelLoginIdRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new MassUpdateEndUsePartModelLoginIdRelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getGCategoryList", method = RequestMethod.PUT)
    public GCategoryListResponseDTO getGCategoryList(@RequestBody GCategoryListRequestDTO request) {
        GCategoryListResponseDTO response = null;
        //this end-point is being called from tip-category-code-find-form
        try {
            if (request != null && request.validate()) {
                response = commonCodeMaintService.getGCategoryList(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GCategoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveUpdateGCategory", method = RequestMethod.PUT)
    public GCategorySaveUpdateResponseDTO saveUpdateGCategory(@RequestBody GCategorySaveUpdateRequestDTO request) {
        GCategorySaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGCategoryCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = commonCodeMaintService.saveUpdateGCategory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GCategorySaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveLabelData", method = RequestMethod.PUT)
    public @ResponseBody
    SaveLabelDataResponseDTO saveLabelData(@RequestBody SaveLabelDataRequestDTO request) {
        SaveLabelDataResponseDTO response = new SaveLabelDataResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233", "GTfrmGTCalibration231",
        "IPfrmIpInspect4", "NCfrmNcProcess65"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveLabelData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getInactiveDefectCode", method = RequestMethod.PUT)
    public DefectCodeUpdateResponseDTO getInactiveDefectCode(@RequestBody DefectCodeFindFormRequestDTO request) {
        DefectCodeUpdateResponseDTO response = new DefectCodeUpdateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349","NCtsCreatePreSupRvw349","NCtsCreatePrePredis349"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getInactiveDefectCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/get5WhyPopupData", method = RequestMethod.PUT)
    public Common5WhyPopupResponseListDTO get5WhyPopupDataForAuditTrail(@RequestBody Get5WhyPopupRequestDTO request) {
        Common5WhyPopupResponseListDTO response = new Common5WhyPopupResponseListDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {};
        try{
            if ("CH".equals(request.getModuleName())) {
                String[] menuAccessMapValuesOfCh = {"CHfrmChProcess502", "CHtsProduct503", "CHtsComplaint503", "CHtsEvaluation503", "CHtsCause503", "CHtsClosure503"};
                menuAccessMapValues = menuAccessMapValuesOfCh;
            } else if ("NC".equals(request.getModuleName())) {
                String[] menuAccessMapValuesOfNc = {"NCtsCauseCorrect349", "NCtsDisposition349", "NCfrmNcProcess65", "NCtsClosure349"};
                menuAccessMapValues = menuAccessMapValuesOfNc;
            }else if ("CA".equals(request.getModuleName())) {
                String[] menuAccessMapValuesOfCa = {"CAtsDiscrepancy336", "CAfrmCaProcess1", "CAtsCauseCorrect336"};
                menuAccessMapValues = menuAccessMapValuesOfCa;
            } else {
                throw new IllegalStateException("Module not supported");
            }
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.get5WhyPopupData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/save5WhyPopupData", method = RequestMethod.PUT)
    public BaseDTO save5WhyPopupData(@RequestBody Common5WhyPopupResponseDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {};
        try{
            if ("CH".equals(request.getModuleType())) {
                String[] menuAccessMapValuesOfCh = {"CHfrmChProcess502", "CHtsProduct503", "CHtsComplaint503", "CHtsEvaluation503", "CHtsCause503", "CHtsClosure503"};
                menuAccessMapValues = menuAccessMapValuesOfCh;
            } else if ("NC".equals(request.getModuleType())) {
                String[] menuAccessMapValuesOfNc = {"NCtsCauseCorrect349", "NCtsDisposition349", "NCfrmNcProcess65", "NCtsClosure349"};
                menuAccessMapValues = menuAccessMapValuesOfNc;
            }else if ("CA".equals(request.getModuleType())) {
                String[] menuAccessMapValuesOfCa = {"CAtsDiscrepancy336", "CAfrmCaProcess1", "CAtsCauseCorrect336"};
                menuAccessMapValues = menuAccessMapValuesOfCa;
            } else {
                throw new IllegalStateException("Module not supported");
            }
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.save5WhyPopupData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getTipPopupData", method = RequestMethod.PUT)
    public TipPopupRequestResponseDTO getTipPopupData(@RequestBody TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {};
        try{
            if ("CH".equals(request.getModuleName()) || "NC".equals(request.getModuleName()) || "CA".equals(request.getModuleName()) || "AM".equals(request.getModuleName())) {
                menuAccessMapValues = tipPopupMapUtilService.getTipPopupMenuAccessKeyList().get(request.getPopupId());
            } else {
                throw new IllegalStateException("Module not supported");
            }
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.getTipPopupData(request);
            } else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveTipPopupData", method = RequestMethod.PUT)
    public BaseDTO save5WhyPopupData(@RequestBody TipPopupRequestResponseDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {};
        try{
            if ("CH".equals(request.getModuleType()) || "NC".equals(request.getModuleType()) || "CA".equals(request.getModuleType()) || "AM".equals(request.getModuleType())) {
                menuAccessMapValues = tipPopupMapUtilService.getTipPopupMenuAccessKeyList().get(request.getPopupId());
            } else {
                throw new IllegalStateException("Module not supported");
            }
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveTipPopupData(request);
            } else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveTipPopupGridData", method = RequestMethod.PUT)
    public TipPopupRequestResponseDTO saveTipPopupGridData(@RequestBody TipPopupRequestResponseDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {};
        try{
            if ("CA".equals(request.getModuleType())) {
                menuAccessMapValues = tipPopupMapUtilService.getTipPopupMenuAccessKeyList().get(request.getPopupId());
            } else {
                throw new IllegalStateException("Module not supported");
            }
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.saveTipPopupGridData(request);
            } else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/deleteTipPopupGridData", method = RequestMethod.PUT)
    public BaseDTO deleteTipPopupGridData(@RequestBody TipPopupRequestResponseDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {};
        try{
            if ("CA".equals(request.getModuleType())) {
                menuAccessMapValues = tipPopupMapUtilService.getTipPopupMenuAccessKeyList().get(request.getPopupId());
            } else {
                throw new IllegalStateException("Module not supported");
            }
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintService.deleteTipPopupGridData(request);
            } else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
