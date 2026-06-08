// LINT_TAG B2F5FD6022542FBE7055FB9592F2D5F7FD3E52815F2D435576DEBD410FF7DEF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChCostWorkTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChEnvironmentDAO;
import com.tiptech.tipqadatamodel.dao.ChEventLocationDao;
import com.tiptech.tipqadatamodel.dao.ChManufacturerSiteDao;
import com.tiptech.tipqadatamodel.dao.ChSourceDAO;
import com.tiptech.tipqadatamodel.dao.CmChangeClassificationDAO;
import com.tiptech.tipqadatamodel.dao.CmChangeDispositionDAO;
import com.tiptech.tipqadatamodel.dao.CmChangePriorityDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CountryCodeDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerTypeDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.DepartmentDAO;
import com.tiptech.tipqadatamodel.dao.DesignAuthorityDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.FmeDetectionControlDAO;
import com.tiptech.tipqadatamodel.dao.FmeFailureModeDAO;
import com.tiptech.tipqadatamodel.dao.FmePreventionControlDAO;
import com.tiptech.tipqadatamodel.dao.GActionCodeDAO;
import com.tiptech.tipqadatamodel.dao.GApprRejectDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GAqlSampleDAO;
import com.tiptech.tipqadatamodel.dao.GAutoLevelDAO;
import com.tiptech.tipqadatamodel.dao.GBinLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.GCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.dao.GClauseCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDllFormsDAO;
import com.tiptech.tipqadatamodel.dao.GFindingCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GLocationCodeDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GModelNumberDAO;
import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GPlanApprTypeApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.GPlanningApprovalTypeDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GRepairOrdersDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLettersDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GStandardTextDAO;
import com.tiptech.tipqadatamodel.dao.GTransactLogDAO;
import com.tiptech.tipqadatamodel.dao.GtAssetToStockRoomRelDAO;
import com.tiptech.tipqadatamodel.dao.GtCalCriteriaSpecificCalibrationDAO;
import com.tiptech.tipqadatamodel.dao.GtCalCriteriahstDAO;
import com.tiptech.tipqadatamodel.dao.GtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.GtCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCritDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCritHistDAO;
import com.tiptech.tipqadatamodel.dao.GtCommToCritDAO;
import com.tiptech.tipqadatamodel.dao.GtCustTransDAO;
import com.tiptech.tipqadatamodel.dao.GtFedSupplyClassDAO;
import com.tiptech.tipqadatamodel.dao.GtFedSupplyCodeDAO;
import com.tiptech.tipqadatamodel.dao.GtIndustrialSecClassDAO;
import com.tiptech.tipqadatamodel.dao.GtIntervalDAO;
import com.tiptech.tipqadatamodel.dao.GtInventoryDAO;
import com.tiptech.tipqadatamodel.dao.GtLocationDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterHistDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterUsageDAO;
import com.tiptech.tipqadatamodel.dao.GtPreventMaintenanceDAO;
import com.tiptech.tipqadatamodel.dao.GtProcessDAO;
import com.tiptech.tipqadatamodel.dao.GtProgramToLoginDAO;
import com.tiptech.tipqadatamodel.dao.GtRepairCdDAO;
import com.tiptech.tipqadatamodel.dao.GtRepairDAO;
import com.tiptech.tipqadatamodel.dao.GtResultToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.GtStatusDAO;
import com.tiptech.tipqadatamodel.dao.GtStdUsedDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtToolClassDAO;
import com.tiptech.tipqadatamodel.dao.GtToolCriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GtToolCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.GtToolFamilyDAO;
import com.tiptech.tipqadatamodel.dao.GtToolLimitationsDAO;
import com.tiptech.tipqadatamodel.dao.GtToolUseDAO;
import com.tiptech.tipqadatamodel.dao.GtTstStationDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.GtTypeHistDAO;
import com.tiptech.tipqadatamodel.dao.GtVendUseDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SfeWorkOrderPriorityDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnEventDAO;
import com.tiptech.tipqadatamodel.dao.SnUpperLevelDAO;
import com.tiptech.tipqadatamodel.dao.StandardClosureDAO;
import com.tiptech.tipqadatamodel.dao.StandardDispDAO;
import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dao.TablesNameDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcExportClassification;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationRequestDTO;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationResponseDTO;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationSaveRequestDTO;
import com.tiptech.tipqadatamodel.domain.AcExportClassificationSaveResponeDTO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.domain.CA5WhyPopup;
import com.tiptech.tipqadatamodel.domain.CA5WhyPopupAudit;
import com.tiptech.tipqadatamodel.domain.CH5WhyPopup;
import com.tiptech.tipqadatamodel.domain.CH5WhyPopupAudit;
import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.CmChangeClassification;
import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;
import com.tiptech.tipqadatamodel.domain.CmChangePriority;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceSubscriptionIdentifierRequestDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceSubscriptionIdentifierResponseDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceWorkShiftRequestDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceWorkShiftResponseDTO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.FmeDetectionControl;
import com.tiptech.tipqadatamodel.domain.FmeFailureMode;
import com.tiptech.tipqadatamodel.domain.FmePreventionControl;
import com.tiptech.tipqadatamodel.domain.GActionCodes;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAqlSampleExt;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GAutoLevelExt;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GClassCodeExt;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCommCodeToClauseRel;
import com.tiptech.tipqadatamodel.domain.GCommCodeToLoginRel;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GDllCodes;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;
import com.tiptech.tipqadatamodel.domain.GItemMasterRelSegment;
import com.tiptech.tipqadatamodel.domain.GLocToBinLocRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GManufacturerExt;
import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GPartGroupToClauseRel;
import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import com.tiptech.tipqadatamodel.domain.GPlanningApprovalType;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLettersExt;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.GStandardClosure;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.domain.GSubscriptionIdent;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtAssetToStockRoomRel;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.domain.GtCommToCrit;
import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCustTrans;
import com.tiptech.tipqadatamodel.domain.GtCustTransResDTO;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyClass;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyCode;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyCodeExt;
import com.tiptech.tipqadatamodel.domain.GtIndustrialSecClass;
import com.tiptech.tipqadatamodel.domain.GtInterval;
import com.tiptech.tipqadatamodel.domain.GtInventoryRequestDTO;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtProgramToLogin;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.GtRepair;
import com.tiptech.tipqadatamodel.domain.GtRepairCd;
import com.tiptech.tipqadatamodel.domain.GtRepairExt;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtStdUsed;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtStockRoomExt;
import com.tiptech.tipqadatamodel.domain.GtToolClass;
import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.GtToolLimitations;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeExt;
import com.tiptech.tipqadatamodel.domain.GtTypeExtHist;
import com.tiptech.tipqadatamodel.domain.GtTypeHist;
import com.tiptech.tipqadatamodel.domain.GtVendUse;
import com.tiptech.tipqadatamodel.domain.LabelCheckOutToolNum;
import com.tiptech.tipqadatamodel.domain.LabelGtCal;
import com.tiptech.tipqadatamodel.domain.LabelIpInsp;
import com.tiptech.tipqadatamodel.domain.LabelNcDfct;
import com.tiptech.tipqadatamodel.domain.LabelRiInsp;
import com.tiptech.tipqadatamodel.domain.NC5WhyPopup;
import com.tiptech.tipqadatamodel.domain.NC5WhyPopupAudit;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceSubscriptionIdentRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceSubscriptionIdentResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceWorkShiftRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceWorkShiftResponseDTO;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.domain.SnEventPartNumberRel;
import com.tiptech.tipqadatamodel.domain.SnEventSegmentRel;
import com.tiptech.tipqadatamodel.domain.SnLogEvent;
import com.tiptech.tipqadatamodel.domain.SnLogEventSummary;
import com.tiptech.tipqadatamodel.domain.SnLogEventSummaryDTO;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TmWorkShift;
import com.tiptech.tipqadatamodel.dto.ActionCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApprRejectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssetLimitationRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssetStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeStdLnRelDTO;
import com.tiptech.tipqadatamodel.dto.CapabilityCodesListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChListDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToSourceDTO;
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
import com.tiptech.tipqadatamodel.dto.FindFormAssetNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GAqlSampleDTO;
import com.tiptech.tipqadatamodel.dto.GAutoLevelDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCategoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GCategorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCategorySaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GDllCodeTypesDTO;
import com.tiptech.tipqadatamodel.dto.GPlanApprTypeApprGrpListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GPlanApprTypeApprGrpListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GPlanningApprovalTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GPlanningApprovalTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GSampleLettersDTO;
import com.tiptech.tipqadatamodel.dto.GSampleLevelsDTO;
import com.tiptech.tipqadatamodel.dto.GSamplePlansDTO;
import com.tiptech.tipqadatamodel.dto.GTMasterMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GTransactLogRequestDTO;
import com.tiptech.tipqadatamodel.dto.GUiElementsDTO;
import com.tiptech.tipqadatamodel.dto.Get5WhyPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetInspToLotQtyListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetInspToLotQtyListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSampleMethodToSampleSizeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetSampleMethodToSampleSizeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseItemRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseItemRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAllowPairDTO;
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
import com.tiptech.tipqadatamodel.dto.GtMasterDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterPropertyRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessItemDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProgramToLoginRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProgramToLoginRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtRepairCdRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtRepairRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtStockRoomDTO;
import com.tiptech.tipqadatamodel.dto.GtStockRoomRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTestStaionAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolClassRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolFamilyRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsListDTO;
import com.tiptech.tipqadatamodel.dto.GtTstStationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTstStationRequestListDTO;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtVendUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspToLotQtySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionLevelUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterRelSegmentDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelDTO;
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
import com.tiptech.tipqadatamodel.dto.JoinInfoDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupDTO;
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
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderCloseCheckRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderCloseCheckResponseDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RepairOrderUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiResultCSVGenerateRequestDTO;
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
import com.tiptech.tipqadatamodel.dto.SnLogEventDTO;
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
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.WarehouseItemRelationDTO;
import com.tiptech.tipqadatamodel.dto.WarehouseMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WhyPopUpDTO;
import com.tiptech.tipqadatamodel.dto.WorkCenterUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkCenterUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderRepairNumListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRepairNumListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.assetInventoryDTO;
import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import com.tiptech.tipqadatamodel.enums.TableRelationInfo;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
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
import com.tiptech.tipqaservices.dto.CreateLogEventStateDTO;
import com.tiptech.tipqaservices.dto.CustomElementSaveRequestDto;
import com.tiptech.tipqaservices.dto.CustomElementSaveResponseDTO;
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
import com.tiptech.tipqaservices.dto.FailureModeListRequestDTO;
import com.tiptech.tipqaservices.dto.FailureModeListResponseDTO;
import com.tiptech.tipqaservices.dto.FailureModeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FailureModeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FindingCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FindingCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GSkillLevelOverrideListRequestDTO;
import com.tiptech.tipqaservices.dto.GSkillLevelOverrideListResponseDTO;
import com.tiptech.tipqaservices.dto.GTransactLogResponseDTO;
import com.tiptech.tipqaservices.dto.GTransactLogResponseListDTO;
import com.tiptech.tipqaservices.dto.GetEventPartNumberRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetEventPartNumberRelListResponseDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelListResponseDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelPartsRequestDTO;
import com.tiptech.tipqaservices.dto.GetEventSegmentRelPartsResponseDTO;
import com.tiptech.tipqaservices.dto.GetGAutoLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.GetPersonnelTitleDTO;
import com.tiptech.tipqaservices.dto.GtCalCSVGenerateRequestDTO;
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
import com.tiptech.tipqaservices.dto.GtMasterHistResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterHistResponseListDTO;
import com.tiptech.tipqaservices.dto.GtMasterPropertyRecordResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterResponseListDTO;
import com.tiptech.tipqaservices.dto.GtMasterUsageResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterUsageResponseListDTO;
import com.tiptech.tipqaservices.dto.GtPreventMaintenanceResponseDTO;
import com.tiptech.tipqaservices.dto.GtPreventMaintenanceResponseListDTO;
import com.tiptech.tipqaservices.dto.GtProcessAllowedListDTO;
import com.tiptech.tipqaservices.dto.GtProcessResponseListDTO;
import com.tiptech.tipqaservices.dto.GtProgramToLoginResponseDTO;
import com.tiptech.tipqaservices.dto.GtProgramToLoginResponseListDTO;
import com.tiptech.tipqaservices.dto.GtPwadminRequestDTO;
import com.tiptech.tipqaservices.dto.GtPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.GtRepairCdResponseDTO;
import com.tiptech.tipqaservices.dto.GtRepairCdResponseListDTO;
import com.tiptech.tipqaservices.dto.GtRepairResponseDTO;
import com.tiptech.tipqaservices.dto.GtStdUsedResponeDTO;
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
import com.tiptech.tipqaservices.dto.GtTstStationResponseDTO;
import com.tiptech.tipqaservices.dto.GtTstStationResponseListDTO;
import com.tiptech.tipqaservices.dto.GtTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GtVendUseResponseDTO;
import com.tiptech.tipqaservices.dto.GtVendUseResponseListDTO;
import com.tiptech.tipqaservices.dto.IPInspectResultCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventListRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventListResponseDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryDataRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryListRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryListResponseDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.LogEventUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteListRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturerSiteUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.MassReassCommNcCaReesponseDTO;
import com.tiptech.tipqaservices.dto.MassReassignCommNcCaRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.NcDfctCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.OperationStatusListRequestDTO;
import com.tiptech.tipqaservices.dto.OperationStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.PartCriticalityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.PartCriticalityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.PreventionControlListRequestDTO;
import com.tiptech.tipqaservices.dto.PreventionControlListResponseDTO;
import com.tiptech.tipqaservices.dto.PreventionControlUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.PreventionControlUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.SampleAdjustListReponseDTO;
import com.tiptech.tipqaservices.dto.SampleAdjustRequestDTO;
import com.tiptech.tipqaservices.dto.SampleAdjustSetupReponseDTO;
import com.tiptech.tipqaservices.dto.SaveCountryCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCountryCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGSkillLevelOverrideRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLabelDataProcessDTO;
import com.tiptech.tipqaservices.dto.SaveLabelDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLabelDataResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateTitleOccupationRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateEventPartNumberRelRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateEventSegmentRelRequestDTO;
import com.tiptech.tipqaservices.dto.SnCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.SnLogEventWithSegmentsDTO;
import com.tiptech.tipqaservices.dto.SourceCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.SourceCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.SourceCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SourceCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.TitleOccupationQueryRequestDTO;
import com.tiptech.tipqaservices.dto.TitleOccupationQueryResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableIndenturedViewResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import org.apache.commons.collections4.map.MultiKeyMap;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.ImmutablePair;
import org.apache.commons.lang3.tuple.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.RequestBody;

import javax.sql.rowset.serial.SerialClob;
import java.io.File;
import java.io.FileFilter;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.nio.file.StandardCopyOption.REPLACE_EXISTING;
import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
@Service(value = "CommonCodeMaintService")
public class CommonCodeMaintService {

    final static Logger logger = LogManager.getLogger(CommonCodeMaintService.class);

    private static final long DAY_IN_MS = 86400000L; // 1000 * 60 * 60 * 24

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ChCostWorkTypeDAO chCostWorkTypeDAO;

    @Autowired
    private ChEnvironmentDAO chEnvironmentDAO;

    @Autowired
    private ChEventLocationDao chEventLocationDAO;

    @Autowired
    private ChManufacturerSiteDao chManufacturerSiteDAO;

    @Autowired
    private ChSourceDAO chSourceDAO;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private CmChangeDispositionDAO cmChangeDispositionDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private CountryCodeDAO countryCodeDAO;

    @Autowired
    private CustomerTypeDAO customerTypeDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private DefectCodesDAO defectCodesDAO;

    @Autowired
    private DefectLocationDAO defectLocationDAO;

    @Autowired
    private DepartmentDAO departmentDAO;

    @Autowired
    private DesignAuthorityDAO designAuthorityDAO;

    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private GActionCodeDAO gActionCodeDAO;

    @Autowired
    private GageAndToolService gageAndToolService;

    @Autowired
    private GAqlSampleDAO gAqlSampleDAO;

    @Autowired
    private GAutoLevelDAO gAutoLevelDAO;

    @Autowired
    private GBinLocationCodesDAO gBinLocationCodesDAO;

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private GClassCodeDAO gClassCodeDAO;

    @Autowired
    private GClauseCodeDAO gClauseCodeDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private GComplaintCodeDAO gComplaintCodeDAO;

    @Autowired
    private CmChangeClassificationDAO cmChangeClassificationDAO;

    @Autowired
    private CmChangePriorityDAO cmChangePriorityDAO;

    @Autowired
    private GFindingCodeDAO gFindingCodeDAO;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    private GLocationCodeDAO gLocationCodeDAO;

    @Autowired
    private GManufacturerDAO gManufacturerDAO;

    @Autowired
    private GOperationStatusDAO gOperationStatusDAO;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private GSampleLettersDAO gSampleLettersDAO;

    @Autowired
    private GSampleLevelsDAO gSampleLevelsDAO;

    @Autowired
    private GSamplePlanDAO gSamplePlanDAO;

    @Autowired
    private GStandardTextDAO gStandardTextDAO;

    @Autowired
    private GtCalCriteriaSpecificCalibrationDAO gtCalCriteriaSpecificDAO;

    @Autowired
    private GtCalCriteriahstDAO gtCalCriteriahstDAO;

    @Autowired
    private GtCategoryDAO gtCategoryDAO;

    @Autowired
    private GtCommCodeDAO gtCommCodeDAO;

    @Autowired
    private GtCommCritDAO gtCommCritDAO;

    @Autowired
    private GtCommCritHistDAO gtCommCritHistDAO;

    @Autowired
    private GtCommToCritDAO gtCommToCritDAO;

    @Autowired
    private GtCustTransDAO gtCustTransDAO;

    @Autowired
    private GtFedSupplyClassDAO gtFedSupplyClassDAO;

    @Autowired
    private GtFedSupplyCodeDAO gtFedSupplyCodeDAO;

    @Autowired
    private GtIndustrialSecClassDAO gtIndustrialSecClassDAO;

    @Autowired
    private GtIntervalDAO gtIntervalDAO;

    @Autowired
    private GtInventoryDAO gtInventoryDAO;

    @Autowired
    private GtLocationDAO gtLocationDAO;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private GtMasterHistDAO gtMasterHistDAO;

    @Autowired
    private ComplaintHandlingService complaintHandlingService;

    @Autowired
    private GtMasterUsageDAO gtMasterUsageDAO;

    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;

    @Autowired
    private GtProcessDAO gtProcessDAO;

    @Autowired
    private GtProgramToLoginDAO gtProgramToLoginDAO;

    @Autowired
    private GtRepairCdDAO gtRepairCdDAO;

    @Autowired
    private GtRepairDAO gtRepairDAO;

    @Autowired
    private GtStatusDAO gtStatusDAO;

    @Autowired
    private GtStdUsedDAO gtStdUsedDAO;

    @Autowired
    private GtStockRoomDAO gtStockRoomDAO;

    @Autowired
    private GtToolClassDAO gtToolClassDAO;

    @Autowired
    private GtToolCriticalityDAO gtToolCriticalityDAO;

    @Autowired
    private GtToolFamilyDAO gtToolFamilyDAO;

    @Autowired
    private GtToolLimitationsDAO gtToolLimitationsDAO;

    @Autowired
    private GtToolUseDAO gtToolUseDAO;

    @Autowired
    private GtTstStationDAO gtTstStationDAO;

    @Autowired
    private GtTypeDOA gtTypeDAO;

    @Autowired
    private GtTypeHistDAO gtTypeHistDAO;

    @Autowired
    private GtVendUseDAO gtVendUseDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;

    @Autowired
    private PartCriticalityDAO partCriticalityDAO;

    @Autowired
    private GProcessCodesDAO processDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDao;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private StandardClosureDAO standardClosureDAO;

    @Autowired
    private StandardDispDAO standardDispDAO;

    @Autowired
    private SubscriptionDAO subscriptionDAO;

    @Autowired
    private TablesNameDAO tablesNameDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private GRepairOrdersDAO gRepairOrdersDAO;

    @Autowired
    private GTransactLogDAO gtransactLogDAO;

    @Autowired
    private WorkOrderCompleteService workOrderCompleteService;

    @Autowired
    private GtToolCriteriaDAO gtToolCriteriaDAO;

    @Autowired
    private GtCalRecordDAO gtCalRecordDAO;

    @Autowired
    AttachmentsService attachmentService;

    @Autowired
    private GPlanningApprovalTypeDAO planningApprovalTypeDAO;

    @Autowired
    private GPlanApprTypeApprGrpDAO approvalGroupDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GtResultToolUsageDAO gtResultToolUsageDAO;

    @Autowired
    private GDllCodesDAO gDllCodesDAO;

    @Autowired
    private GDllFormsDAO gDllFormsDAO;

    @Autowired
    private CorrectiveActionService correctiveActionService;

    @Autowired
    private SupplierProcessCapabilityDAO processCapabilityDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private SfeWorkOrderPriorityDAO sfeWorkOrderPriorityDAO;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private GModelNumberDAO gModelNumberDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GCategoryDAO gCategoryDAO;

    @Autowired
    private GApprRejectDAO gApprRejectDAO;

    @Autowired
    private FmeDetectionControlDAO fmeDetectionControlDAO;

    @Autowired
    private FmePreventionControlDAO fmePreventionControlDAO;

    @Autowired
    private FmeFailureModeDAO fmeFailureModeDAO;

    @Autowired
    private CaTypeDAO caTypeDao;

    @Autowired
    private UtilService utilService;

    @Autowired
    private SnEventDAO snEventDAO;

    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private FleetManagementConditionalProcessingService fleetManagementConditionalProcessingService;

    @Autowired
    private GtAssetToStockRoomRelDAO gtAssetToStockRoomRelDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Autowired
    private AssetManagementService assetManagementService;

    @Transactional
    public GtPwadminResponseDTO getGtPwadmin(GtPwadminRequestDTO req) throws Exception {
        GtPwadminResponseDTO response = new GtPwadminResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        GtPwadmin pw = securityDao.getGtPwadmin(session, req.getBusinessUnit(), req.getGtype(), req.getStockRoom(), userInfo.getSecurityGroups());
        response.setGtPwadmin(pw);
        return response;
    }

    public BinLocationListResponseDTO getBinLocationList(BinLocationListRequestDTO request) throws Exception {
        BinLocationListResponseDTO response = new BinLocationListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setBinRecordList(gBinLocationCodesDAO.getBinLocationCodes(request.getBinLocationCode(), request.getBinLocationCodeDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public BinLocationUpdateResponseDTO updateSaveBinLocation(BinLocationUpdateRequestDTO request) throws Exception {
        BinLocationUpdateResponseDTO response = new BinLocationUpdateResponseDTO();

        if (request.getIsNew() || request.getReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GBinLocationCodes.class,
                    "binLocationCode",
                    request.getBinRecord().getBinLocationCode(),
                    request.getBusinessUnit(),
                    request.getIsNew(),
                    request.getReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        GBinLocationCodes requestBinCode = request.getBinRecord();
        requestBinCode.setDateRevised(dateUtils.getCurrentUTCDate());
        requestBinCode.setRevisedBy(userInfo.getLoginId());
        gBinLocationCodesDAO.updateSaveBinLocation(requestBinCode, request.getIsNew());
        response.setBinRecord(gBinLocationCodesDAO.getBinLocation(request.getBinRecord().getBinLocationCode(), request.getBusinessUnit()));

        return response;
    }

    public DetectionControlListResponseDTO getDetectionControlList(DetectionControlListRequestDTO request) throws Exception {
        DetectionControlListResponseDTO response = new DetectionControlListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setDetectionControlList(fmeDetectionControlDAO.getDetectionControl(request.getDetectionControl(), request.getrStatus(), businessUnits));
        return response;
    }

    public DetectionControlUpdateResponseDTO updateSaveDetectionControl(DetectionControlUpdateRequestDTO request) throws Exception {
        DetectionControlUpdateResponseDTO response = new DetectionControlUpdateResponseDTO();

        boolean newCode = request.getIsNew();
        if (!request.getIsNew()) {
            FmeDetectionControl detectionControl = fmeDetectionControlDAO.getDetectionControl(request.getDetectionControl().getFmeDetectionControlPk());
            if (detectionControl == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            } else {
                if (!detectionControl.getDetectionControl().equals(request.getDetectionControl().getDetectionControl())) {
                    newCode = true;
                }
            }
        }

        if (newCode || request.isReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(FmeDetectionControl.class,
                    "detectionControl", request.getDetectionControl().getDetectionControl(),
                    request.getBusinessUnit(), newCode, request.isReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        FmeDetectionControl requestDetectionControl = request.getDetectionControl();
        requestDetectionControl.setDateRevised(dateUtils.getCurrentUTCDate());
        requestDetectionControl.setRevisedBy(userInfo.getLoginId());
        fmeDetectionControlDAO.updateSaveDetectionControl(requestDetectionControl, request.getIsNew());
        response.setDetectionControl(codeMaintenanceUtilDAO.querySingleCode(FmeDetectionControl.class,
                "detectionControl", request.getDetectionControl().getDetectionControl(), request.getBusinessUnit()));

        return response;
    }

    public PreventionControlListResponseDTO getPreventionControlList(PreventionControlListRequestDTO request) throws Exception {
        PreventionControlListResponseDTO response = new PreventionControlListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setPreventionControlList(fmePreventionControlDAO.getPreventionControl(request.getPreventionControl(), request.getrStatus(), businessUnits));
        return response;
    }

    public PreventionControlUpdateResponseDTO updateSavePreventionControl(PreventionControlUpdateRequestDTO request) throws Exception {
        PreventionControlUpdateResponseDTO response = new PreventionControlUpdateResponseDTO();

        boolean newCode = request.getIsNew();
        if (!request.getIsNew()) {
            FmePreventionControl preventionControl = fmePreventionControlDAO.getPreventionControl(request.getPreventionControl().getFmePreventionControlPk());
            if (preventionControl == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            } else {
                if (!preventionControl.getPreventionControl().equals(request.getPreventionControl().getPreventionControl())) {
                    newCode = true;
                }
            }
        }

        if (newCode || request.isReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(FmePreventionControl.class,
                    "preventionControl", request.getPreventionControl().getPreventionControl(),
                    request.getBusinessUnit(), newCode, request.isReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        FmePreventionControl requestPreventionControl = request.getPreventionControl();
        requestPreventionControl.setDateRevised(dateUtils.getCurrentUTCDate());
        requestPreventionControl.setRevisedBy(userInfo.getLoginId());
        fmePreventionControlDAO.updateSavePreventionControl(requestPreventionControl, request.getIsNew());
        response.setPreventionControl(codeMaintenanceUtilDAO.querySingleCode(FmePreventionControl.class,
                "preventionControl", request.getPreventionControl().getPreventionControl(), request.getBusinessUnit()));

        return response;
    }

    public FailureModeListResponseDTO getFailureModeList(FailureModeListRequestDTO request) throws Exception {
        FailureModeListResponseDTO response = new FailureModeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setFailureModeList(fmeFailureModeDAO.getFailureMode(request.getFailureMode(), request.getrStatus(), businessUnits));
        return response;
    }

    public FailureModeUpdateResponseDTO updateSaveFailureMode(FailureModeUpdateRequestDTO request) throws Exception {
        FailureModeUpdateResponseDTO response = new FailureModeUpdateResponseDTO();

        boolean newCode = request.getIsNew();
        if (!request.getIsNew()) {
            FmeFailureMode failureMode = fmeFailureModeDAO.getFailureMode(request.getFailureMode().getFmeFailureModePk());
            if (failureMode == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            } else {
                if (!failureMode.getFailureMode().equals(request.getFailureMode().getFailureMode())) {
                    newCode = true;
                }
            }
        }

        if (newCode || request.isReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(FmeFailureMode.class,
                    "failureMode", request.getFailureMode().getFailureMode(),
                    request.getBusinessUnit(), newCode, request.isReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        FmeFailureMode requestFailureMode = request.getFailureMode();
        requestFailureMode.setDateRevised(dateUtils.getCurrentUTCDate());
        requestFailureMode.setRevisedBy(userInfo.getLoginId());
        fmeFailureModeDAO.updateSaveFailureMode(requestFailureMode, request.getIsNew());
        response.setFailureMode(codeMaintenanceUtilDAO.querySingleCode(FmeFailureMode.class,
                "failureMode", request.getFailureMode().getFailureMode(), request.getBusinessUnit()));

        return response;
    }

    public LogEventSummaryListResponseDTO getLogEventSummaryList(LogEventSummaryListRequestDTO request) {
        LogEventSummaryListResponseDTO response = new LogEventSummaryListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setSummaryList(snEventDAO.getLogEventSummaries(
                request.getPartNumber(),
                request.getSerialNumber(),
                request.getWorkOrder(),
                request.getEventType(),
                request.getSegment(),
                request.getSegmentResult(),
                request.getBusinessUnit(),
                businessUnits,
                request.getrStatus()));
        return response;
    }

    public LogEventSummaryDataResponseDTO getLogEventSummaryData(LogEventSummaryDataRequestDTO request) {
        LogEventSummaryDataResponseDTO response = new LogEventSummaryDataResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SnLogEventDTO> logEvents = snEventDAO.getLogEvents(
                request.getPartNumber(), request.getSerialNumber(), null, null, null,
                null, request.getBusinessUnit(), businessUnits, "A");
        List<ItemMasterRelSegmentDTO> relSegmentList = itemDAO.getRelatedSegmentList(request.getBusinessUnit(), request.getPartNumber(), "A");
        Map<Long, SnCustomData> customDataElementMap = new HashMap<>();
        Map<Long, GUiElements> gUiElementMap = new HashMap<>();
        for (SnLogEventDTO logEvent : logEvents) {
            List<SnCustomData> customDataElements =
                    customElementDAO.getSnCustomElementsDataAll(
                            logEvent.getSnLogEventPk(), 0, null, logEvent.getBusinessUnit(), "logEvents", "A");
            for (SnCustomData customDataElement : customDataElements) {
                if (!gUiElementMap.containsKey(customDataElement.getElementId())) {
                    GUiElements element = customElementDAO.getUiElementByElementId(customDataElement.getElementId());
                    if (!isNull(element)) {
                        gUiElementMap.put(customDataElement.getElementId(), element);
                    }
                }
                GUiElements element = gUiElementMap.get(customDataElement.getElementId());

                if (customDataElementMap.containsKey(customDataElement.getElementId())) {
                    SnCustomData preexistCustomDataElement = customDataElementMap.get(customDataElement.getElementId());
                    if ("F".equals(element.getSegmentStyle()) && "L".equals(element.getSegmentStyleFormData()) && "number".equals(element.getElementType())) {
                        if (!isNull(customDataElement.getNumberValue()) && !isNull(preexistCustomDataElement.getNumberValue())
                                && customDataElement.getNumberValue().compareTo(preexistCustomDataElement.getNumberValue()) < 0) {
                            copyProperties(customDataElement, preexistCustomDataElement);
                        } else if (isNull(preexistCustomDataElement.getNumberValue())) {
                            copyProperties(customDataElement, preexistCustomDataElement);
                        }
                    } else if ("F".equals(element.getSegmentStyle()) && "H".equals(element.getSegmentStyleFormData()) && "number".equals(element.getElementType())) {
                        if (!isNull(customDataElement.getNumberValue()) && !isNull(preexistCustomDataElement.getNumberValue())
                                && customDataElement.getNumberValue().compareTo(preexistCustomDataElement.getNumberValue()) > 0) {
                            copyProperties(customDataElement, preexistCustomDataElement);
                        } else if (isNull(preexistCustomDataElement.getNumberValue())) {
                            copyProperties(customDataElement, preexistCustomDataElement);
                        }
                    } else {
                        if (customDataElement.getSnCustomDataPk() > preexistCustomDataElement.getSnCustomDataPk()) {
                            copyProperties(customDataElement, preexistCustomDataElement);
                        }
                    }
                } else {
                    SnCustomData copiedCustomDataElement = new SnCustomData();
                    copyProperties(customDataElement, copiedCustomDataElement);
                    customDataElementMap.put(copiedCustomDataElement.getElementId(), copiedCustomDataElement);
                }
            }
        }
        response.setCustomDataSegments(new ArrayList<>(customDataElementMap.values()));
        response.setgUiElementsList(gUiElementMap.values().stream().map(item -> new GUiElementsDTO(item)).collect(Collectors.toList()));
        response.setRelSegmentList(relSegmentList);
        return response;
    }

    public LogEventListResponseDTO getLogEventList(LogEventListRequestDTO request) {
        LogEventListResponseDTO response = new LogEventListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setLogEventList(snEventDAO.getLogEvents(
                request.getPartNumber(),
                request.getSerialNumber(),
                request.getWorkOrder(),
                request.getEventType(),
                request.getSegment(),
                request.getSegmentResult(),
                request.getBusinessUnit(),
                businessUnits,
                request.getrStatus()));
        List<SnLogEventWithSegmentsDTO> logEventWithSegmentsList = new ArrayList<>();
        Map<Long, GUiElements> gUiElementMap = new HashMap<>();
        for (SnLogEventDTO logEvent : response.getLogEventList()) {
            List<SnCustomData> customDataElements =
                    customElementDAO.getSnCustomElementsDataAll(
                            logEvent.getSnLogEventPk(), 0, null, logEvent.getBusinessUnit(), "logEvents", "A");
            for (SnCustomData customDataElement : customDataElements) {
                if (!gUiElementMap.containsKey(customDataElement.getElementId())) {
                    GUiElements element = customElementDAO.getUiElementByElementId(customDataElement.getElementId());
                    if (!isNull(element)) {
                        gUiElementMap.put(customDataElement.getElementId(), element);
                    }
                }
            }
            SnLogEventWithSegmentsDTO logEventWithSegments = new SnLogEventWithSegmentsDTO();
            SnLogEventDTO copiedLogEvent = new SnLogEventDTO();
            copyProperties(logEvent, copiedLogEvent);
            logEventWithSegments.setLogEvent(copiedLogEvent);
            logEventWithSegments.setCustomDataSegments(customDataElements);
            logEventWithSegmentsList.add(logEventWithSegments);
        }
        response.setLogEventWithSegmentsList(logEventWithSegmentsList);
        response.setgUiElementsList(gUiElementMap.values().stream().map(item -> new GUiElementsDTO(item)).collect(Collectors.toList()));
        return response;
    }

    public EventListResponseDTO getEventList(EventListRequestDTO request) throws Exception {
        EventListResponseDTO response = new EventListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setEventList(snEventDAO.getEventList(request.getEventType(), request.getDescription(), request.getrStatus(), businessUnits));
        return response;
    }

    public EventResponseDTO getEvent(EventRequestDTO request) throws Exception {
        EventResponseDTO response = new EventResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        response.setEvent(snEventDAO.getEvent(request.getEventType(), request.getrStatus(), businessUnits));
        return response;
    }

    public EventAuditListResponseDTO getEventAudit(EventListRequestDTO request) throws Exception {
        EventAuditListResponseDTO response = new EventAuditListResponseDTO();
        response.setEventAuditList(snEventDAO.getEventAudit(request.getEventType(), request.getBusinessUnit()));
        return response;
    }

    public EventAuditAtRevisionResponseDTO getEventAuditAtRevision(EventAuditAtRevisionRequestDTO request) throws Exception {
        EventAuditAtRevisionResponseDTO response = new EventAuditAtRevisionResponseDTO();
        response.setEventAudit(snEventDAO.getEventAuditAtRevision(request.getEventType(), request.getBusinessUnit(), request.getRevision()));
        return response;
    }

    public BaseDTO createLogEvent(CreateLogEventRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        SnLogEvent createLogEvent = request.getLogEvent();
        createLogEvent.setUuid(UUID.randomUUID().toString());
        if (!isNullorEmpty(createLogEvent.getCommentsText())) {
            createLogEvent.setCommentsMtsn(memoService.saveMemoHtml("SN", createLogEvent.getBusinessUnit(), createLogEvent.getCommentsText(), 0L));
        }
        if (isNull(createLogEvent.getIntervalItemHours())) {
            createLogEvent.setIntervalItemHours(BigDecimal.ZERO);
        }
        if (isNullorEmpty(createLogEvent.getIncrIntervalItemUse())) {
            createLogEvent.setIncrIntervalItemUse("F");
        }
        if (isNullorEmpty(createLogEvent.getPartNumber()) || isNullorEmpty(createLogEvent.getSerialNumber())) {
            response.setMessage("PLEASE_FILL_IN_ALL_REQUIRED_FIELDS");
            return response;
        }
        List<String> singleBusinessUnit = new ArrayList<>();
        singleBusinessUnit.add(createLogEvent.getBusinessUnit());
        if (isNull(itemDAO.getItemMaster(createLogEvent.getPartNumber(), singleBusinessUnit))) {
            response.setMessage("INVALID_TC_PN");
            return response;
        }
        if (!isNullorEmpty(createLogEvent.getWorkOrder()) && isNull(workOrderDAO.getGWorkOrder(createLogEvent.getWorkOrder(), createLogEvent.getBusinessUnit()))) {
            response.setMessage("INVALID_WO_VALUE");
            return response;
        }
        List<String> businessUnits = businessUnitDAO.getBusinessUnitList(createLogEvent.getBusinessUnit());
        SnEvent event = snEventDAO.getEvent(createLogEvent.getEventType(), null, businessUnits);
        if (isNull(event)) {
            response.setMessage("EVENT_NOT_FOUND");
            return response;
        }
        List<SnUpperLevel> upperLevels = snUpperLevelDAO.getSnUpperLevelByTraceability(
                null, null, null, null, null, null,
                createLogEvent.getBusinessUnit(), createLogEvent.getPartNumber(), createLogEvent.getSerialNumber());
        List<CreateLogEventStateDTO> items = new ArrayList<>();
        if (upperLevels.size() > 0) {
            TraceableIndenturedViewRequestDTO viewRequest = new TraceableIndenturedViewRequestDTO();
            viewRequest.setUlsn(upperLevels.get(0).getUlsn());
            viewRequest.setBusinessUnit(upperLevels.get(0).getBusinessUnit());
            TraceableIndenturedViewResponseDTO viewResponse = traceableConfigurationListService.getTraceableIndenturedView(viewRequest, upperLevels.get(0));
            if (!isNull(viewResponse)) {
                items = viewResponse.getTraceableIndenturedTreeView().stream().map(node ->
                                new CreateLogEventStateDTO(node.getPartNumber(), node.getSerialNumber(), node.getBusinessUnit()))
                        .filter(item -> !isNullorEmpty(item.getPartNumber()) && !isNullorEmpty(item.getSerialNumber()) && !isNullorEmpty(item.getBusinessUnit()))
                        .collect(Collectors.toList());
            }
        }
        if (items.isEmpty()) {
            items.add(new CreateLogEventStateDTO(
                    createLogEvent.getPartNumber(), createLogEvent.getSerialNumber(), createLogEvent.getBusinessUnit()));
        }
        if (!"T".equals(event.getCascadeEvent())) {
            List<SnEventPartNumberRel> partNumberRelList =
                    snEventDAO.getActualEventPartNumberRelList(createLogEvent.getBusinessUnit(), createLogEvent.getEventType(),
                            "A", createLogEvent.getEventRevision());
            if (!partNumberRelList.isEmpty()) {
                List<CreateLogEventStateDTO> filteredItems = new ArrayList<>();
                for (CreateLogEventStateDTO item : items) {
                    for (SnEventPartNumberRel partNumberRel : partNumberRelList) {
                        if (item.getPartNumber().equals(partNumberRel.getPartNumber())
                                && item.getBusinessUnit().equals(partNumberRel.getOrigBusinessUnit())) {
                            filteredItems.add(item);
                            break;
                        }
                    }
                }
                items = filteredItems;
            }
        }
        if (items.isEmpty()) {
            response.setMessage("EVENT_PN_RESTRICTION");
            return response;
        }
        Map<Pair<String, String>, List<GUiElements>> relatedSegmentMap = new HashMap<>();
        Map<Pair<String, String>, String> intervalControlledMap = new HashMap<>();
        Map<Pair<String, String>, List<GItemMasterIntControl>> intervalControlMap = new HashMap<>();
        for (CreateLogEventStateDTO item : items) {
            Pair<String, String> key = new ImmutablePair<>(item.getPartNumber(), item.getBusinessUnit());
            if (!relatedSegmentMap.containsKey(key)) {
                List<GItemMasterRelSegment> relatedSegmentsForItemMaster = itemDAO.getActualRelatedSegmentList(item.getBusinessUnit(), item.getPartNumber(), "A");
                List<GUiElements> elements = new ArrayList<>();
                for (GItemMasterRelSegment relatedSegment : relatedSegmentsForItemMaster) {
                    GUiElements element = customElementDAO.getUiElementByElementId(relatedSegment.getElementId());
                    if (!isNull(element)) {
                        elements.add(element);
                    }
                }
                relatedSegmentMap.put(key, elements);
            }
            List<String> itemBusinessUnits = new ArrayList<>();
            itemBusinessUnits.add(item.getBusinessUnit());
            if (!intervalControlledMap.containsKey(key)) {
                GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(item.getPartNumber(), itemBusinessUnits);
                if (!isNull(gItemMasterExt)) {
                    intervalControlledMap.put(key, gItemMasterExt.getIntervalControlledItem());
                }
            }
            if (!intervalControlMap.containsKey(key)) {
                List<GItemMasterIntControl> intervalControl = itemDAO.getIntervalControl(item.getPartNumber(), item.getBusinessUnit());
                if (!isNull(intervalControl) && !intervalControl.isEmpty()) {
                    intervalControlMap.put(key, intervalControl);
                } else {
                    intervalControlMap.put(key, new ArrayList<>());
                }
            }
        }
        for (CreateLogEventStateDTO item : items) {
            Pair<String, String> key = new ImmutablePair<>(item.getPartNumber(), item.getBusinessUnit());
            List<GUiElements> relatedSegments = relatedSegmentMap.get(key);
            String intervalControlled = intervalControlledMap.get(key);
            List<GItemMasterIntControl> intervalControl = intervalControlMap.get(key);
            BaseDTO createResponse = actuallyCreateLogEvent(
                    request, item, event, createLogEvent, relatedSegments, intervalControlled, intervalControl);
            if (!isNullorEmpty(createResponse.getMessage())) {
                response.setMessage(createResponse.getMessage());
                return response;
            }
        }

        fleetManagementConditionalProcessingService.process();

        return response;
    }

    private BaseDTO actuallyCreateLogEvent(CreateLogEventRequestDTO request, CreateLogEventStateDTO item, SnEvent event,
                                           SnLogEvent createLogEvent, List<GUiElements> relatedSegments,
                                           String intervalControlled, List<GItemMasterIntControl> intervalControl) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(item.getBusinessUnit());
        List<SnLogEventDTO> oldLogEvents = snEventDAO.getLogEvents(item.getPartNumber(), item.getSerialNumber(), null, null, null, null, item.getBusinessUnit(), businessUnits, "A");
        if (!oldLogEvents.isEmpty()) {
            SnLogEvent oldLogEvent = new SnLogEvent();
            oldLogEvents.sort((a, b) -> a.getSnLogEventPk() > b.getSnLogEventPk() ? -1 : 1);
            copyProperties(oldLogEvents.get(0), oldLogEvent);
            item.setOldLogEvent(oldLogEvent);
        }
        LogEventSummaryUpdateRequestDTO summaryRequest = new LogEventSummaryUpdateRequestDTO();
        copyProperties(event, summaryRequest, new String[]{"businessUnit", "revision"});
        copyProperties(createLogEvent, summaryRequest, new String[]{"businessUnit"});
        summaryRequest.setPartNumber(item.getPartNumber());
        summaryRequest.setSerialNumber(item.getSerialNumber());
        summaryRequest.setBusinessUnit(item.getBusinessUnit());
        LogEventSummaryUpdateResponseDTO logEventSummaryResponse =
                updateSaveLogEventSummary(summaryRequest, intervalControlled, intervalControl);
        if (!isNull(logEventSummaryResponse) && !isNullorEmpty(logEventSummaryResponse.getMessage())) {
            response.setMessage(logEventSummaryResponse.getMessage());
            return response;
        }
        LogEventUpdateRequestDTO logEventRequest = new LogEventUpdateRequestDTO();
        SnLogEvent newLogEvent = new SnLogEvent();
        copyProperties(createLogEvent, newLogEvent, new String[]{"snLogEventPk", "partNumber", "serialNumber", "businessUnit"});
        newLogEvent.setSnLogEventPk(0);
        newLogEvent.setPartNumber(item.getPartNumber());
        newLogEvent.setSerialNumber(item.getSerialNumber());
        newLogEvent.setBusinessUnit(item.getBusinessUnit());
        logEventRequest.setLogEvent(newLogEvent);
        logEventRequest.setIsNew(true);
        LogEventUpdateResponseDTO logEventResponse = updateSaveLogEvent(logEventRequest);
        if (!isNull(logEventResponse)) {
            if (!isNullorEmpty(logEventResponse.getMessage())) {
                response.setMessage(logEventResponse.getMessage());
                return response;
            }
            SnLogEvent createdLogEvent = logEventResponse.getLogEvent();
            if (!isNull(createdLogEvent)) {
                item.setSnLogEventPk(createdLogEvent.getSnLogEventPk());
            }
        }
        if (!isNull(relatedSegments) && item.getSnLogEventPk() != 0) {
            List<GUiElements> formDataRelatedSegments = relatedSegments.stream()
                    .filter(relatedSegment -> "F".equals(relatedSegment.getSegmentStyle())).collect(Collectors.toList());
            List<GUiElements> incrementalRelatedSegments = relatedSegments.stream()
                    .filter(relatedSegment -> "I".equals(relatedSegment.getSegmentStyle()))
                    .filter(relatedSegment -> "number".equals(relatedSegment.getElementType()))
                    .collect(Collectors.toList());
            List<SnCustomElementDataDTO> newCustomElementsData = new ArrayList<>();
            for (GUiElements relatedSegment : formDataRelatedSegments) {
                for (SnCustomElementDataDTO customElementData : request.getCustomElementsData()) {
                    if (relatedSegment.getElementId() == customElementData.getElementId()) {
                        newCustomElementsData.add(customElementData);
                    }
                }
            }
            List<Long> incrementalElementsIds = incrementalRelatedSegments.stream()
                    .map(element -> element.getElementId()).collect(Collectors.toList());
            List<SnCustomData> incrementalData = new ArrayList<>();
            if (!isNull(item.getOldLogEvent()) && !incrementalElementsIds.isEmpty()) {
                incrementalData = customElementDAO.getSnCustomElementsData(
                        item.getOldLogEvent().getSnLogEventPk(), 0, incrementalElementsIds, item.getBusinessUnit(), "logEvents", "A");
            }
            for (GUiElements segment : incrementalRelatedSegments) {
                long elementId = segment.getElementId();
                boolean found = false;
                SnCustomData datum = null;
                for (SnCustomData currentDatum : incrementalData) {
                    if (currentDatum.getElementId() == elementId) {
                        datum = currentDatum;
                        found = true;
                        break;
                    }
                }
                if (!found) {
                    datum = new SnCustomData();
                    datum.setElementId(elementId);
                    datum.setBusinessUnit(item.getBusinessUnit());
                    datum.setTextValue("");
                    datum.setTextMtsn(0);
                    datum.setAttachmentGrp(0);
                    datum.setDateValue(null);
                    datum.setStartTime(null);
                    datum.setElapsedTime(null);
                    datum.setEndTime(null);
                    datum.setNumberValue(BigDecimal.ZERO);
                    datum.setGUiElementsFk(segment.getGUiElementsPk());
                    datum.setPieceSequence(null);
                }
                datum.setSnCustomDataPk(0);
                if ("T".equals(segment.getSegmentStyleHours())) {
                    if ("T".equals(event.getIncrHoursSegAdvInterval())) {
                        for (SnCustomElementDataDTO customElementData : request.getCustomElementsData()) {
                            if (datum.getElementId() == customElementData.getElementId() && !isNull(customElementData.getNumberValue())) {
                                datum.setNumberValue(datum.getNumberValue().add(customElementData.getNumberValue()));
                            }
                        }
                    }
                    if ("T".equals(event.getIncrHoursSegResetInterval())) {
                        datum.setNumberValue(BigDecimal.ZERO);
                    }
                }
                if ("T".equals(segment.getSegmentStyleUse())) {
                    if ("T".equals(event.getIncrUseSegAdvInterval())) {
                        for (SnCustomElementDataDTO customElementData : request.getCustomElementsData()) {
                            if (datum.getElementId() == customElementData.getElementId() && !isNull(customElementData.getNumberValue())) {
                                if (!"T".equals(segment.getSegmentStyleHours()) || !"T".equals(event.getIncrHoursSegAdvInterval())) {
                                    datum.setNumberValue(datum.getNumberValue().add(customElementData.getNumberValue()).add(BigDecimal.ONE));
                                } else {
                                    datum.setNumberValue(datum.getNumberValue().add(BigDecimal.ONE));
                                }
                            }
                        }
                    }
                    if ("T".equals(event.getIncrUseSegResetInterval())) {
                        datum.setNumberValue(BigDecimal.ZERO);
                    }
                }
                SnCustomElementDataDTO newCustomElementDatum = new SnCustomElementDataDTO();
                copyProperties(datum, newCustomElementDatum);
                newCustomElementsData.add(newCustomElementDatum);
            }
            CustomElementSaveRequestDto customElementSaveRequest = new CustomElementSaveRequestDto();
            customElementSaveRequest.setLoginId(userInfo.getLoginId());
            customElementSaveRequest.setModuleSn(item.getSnLogEventPk());
            customElementSaveRequest.setScreenName("logEvents");
            customElementSaveRequest.setModuleFk(event.getSnEventPk());
            customElementSaveRequest.setModuleRev(event.getRevision());
            customElementSaveRequest.setCustomDataEdited(true);
            customElementSaveRequest.setModuleType("SN");
            customElementSaveRequest.setCustomElementsData(newCustomElementsData);
            customElementSaveRequest.setBusinessUnit(item.getBusinessUnit());
            CustomElementSaveResponseDTO customElementSaveResponseDTO = customDataCaptureService.saveSnCustomData(customElementSaveRequest);
            if (!isNullorEmpty(customElementSaveResponseDTO.getMessage())) {
                response.setMessage(customElementSaveResponseDTO.getMessage());
                return response;
            }
        }
        return response;
    }

    public LogEventUpdateResponseDTO updateSaveLogEvent(LogEventUpdateRequestDTO request) throws Exception {
        LogEventUpdateResponseDTO response = new LogEventUpdateResponseDTO();
        SnLogEvent updateLogEvent = request.getLogEvent();
        if (!isNull(request.getIsNew()) && request.getIsNew()) {
            updateLogEvent.setSnLogEventPk(0);
        }
        updateLogEvent.setRevision(updateLogEvent.getRevision() + 1);
        updateLogEvent.setDateModified(dateUtils.getCurrentUTCDate());
        updateLogEvent.setWhoModified(userInfo.getLoginId());
        snEventDAO.updateSaveLogEvent(updateLogEvent, request.getIsNew());
        response.setLogEvent(updateLogEvent);
        return response;
    }

    private boolean hasHoursIntervalControl(List<GItemMasterIntControl> intervalControl) {
        for (GItemMasterIntControl item : intervalControl) {
            if ("Hours".equals(item.getControlType())) {
                return true;
            }
        }
        return false;
    }

    private boolean hasUseIntervalControl(List<GItemMasterIntControl> intervalControl) {
        for (GItemMasterIntControl item : intervalControl) {
            if ("Use".equals(item.getControlType())) {
                return true;
            }
        }
        return false;
    }

    public LogEventSummaryUpdateResponseDTO updateSaveLogEventSummary(
            LogEventSummaryUpdateRequestDTO request, String intervalControlled, List<GItemMasterIntControl> intervalControl) throws Exception {
        LogEventSummaryUpdateResponseDTO response = new LogEventSummaryUpdateResponseDTO();
        List<String> businessUnits = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        List<SnLogEventSummaryDTO> summaryList = snEventDAO.getLogEventSummaries(request.getPartNumber(), request.getSerialNumber(), null, null, null, null, request.getBusinessUnit(), businessUnits, null);
        SnLogEventSummary summary = new SnLogEventSummary();
        if (summaryList.size() > 0) {
            copyProperties(summaryList.get(0), summary);
        } else {
            summary.setSnLogEventSummaryPk(0);
            summary.setBusinessUnit(request.getBusinessUnit());
            summary.setPartNumber(request.getPartNumber());
            summary.setSerialNumber(request.getSerialNumber());
            summary.setCurrentIntervalHours(BigDecimal.ZERO);
            summary.setCurrentIntervalUse(BigDecimal.ZERO);
            summary.setTotalIntervalHours(BigDecimal.ZERO);
            summary.setTotalIntervalUse(BigDecimal.ZERO);
        }
        Date now = dateUtils.getCurrentUTCDate();
        summary.setDateModified(now);
        summary.setWhoModified(userInfo.getLoginId());
        summary.setRevision(summary.getRevision() + 1);
        if ("T".equals(intervalControlled)) {
            if (hasHoursIntervalControl(intervalControl)) {
                if (!"T".equals(request.getResetIntervalItems()) || !"T".equals(request.getResetIntItemHours())) {
                    summary.setCurrentIntervalHours(summary.getCurrentIntervalHours().add(request.getIntervalItemHours()));
                } else {
                    summary.setCurrentIntervalHours(BigDecimal.ZERO);
                }
                summary.setTotalIntervalHours(summary.getTotalIntervalHours().add(request.getIntervalItemHours()));
            }
            if (hasUseIntervalControl(intervalControl)) {
                if (!"T".equals(request.getResetIntervalItems()) || !"T".equals(request.getResetIntItemUse())) {
                    if ("T".equals(request.getIncrIntervalItemUse())) {
                        summary.setCurrentIntervalUse(summary.getCurrentIntervalUse().add(BigDecimal.ONE));
                    }
                } else {
                    summary.setCurrentIntervalUse(BigDecimal.ZERO);
                }
                if ("T".equals(request.getIncrIntervalItemUse())) {
                    summary.setTotalIntervalUse(summary.getTotalIntervalUse().add(BigDecimal.ONE));
                }
            }
        }
        snEventDAO.updateSaveLogEventSummary(summary, summary.getSnLogEventSummaryPk() == 0);
        response.setLogEventSummary(summary);
        return response;
    }

    public EventUpdateResponseDTO updateSaveEvent(EventUpdateRequestDTO request) throws Exception {
        EventUpdateResponseDTO response = new EventUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> oneBusinessUnit = new ArrayList<>();
        oneBusinessUnit.add(request.getEvent().getBusinessUnit());
        SnEvent event = snEventDAO.getEvent(request.getEvent().getEventType(), null, businessUnits);
        SnEvent updateEvent = request.getEvent();
        if (!isNull(event) && (request.getIsNew() || request.getEvent().getSnEventPk() != event.getSnEventPk())) {
            response.setMessage("DUPLICATE");
            return response;
        } else if (!request.getIsNew()) {
            updateEvent = snEventDAO.getEvent(request.getEvent().getEventType(), request.getrStatus(), oneBusinessUnit);
            if (isNull(updateEvent)) {
                response.setMessage("EVENT_NOT_FOUND");
                return response;
            }
            copyProperties(request.getEvent(), updateEvent, new String[]{"snEventPk", "whoModified", "dateModified", "revision"});
        }
        updateEvent.setRevision(updateEvent.getRevision() + 1);
        updateEvent.setDateModified(dateUtils.getCurrentUTCDate());
        updateEvent.setWhoModified(userInfo.getLoginId());
        snEventDAO.updateSaveEvent(updateEvent, request.getIsNew());
        response.setEvent(snEventDAO.getEvent(request.getEvent().getEventType(), request.getrStatus(), oneBusinessUnit));
        return response;
    }

    public CauseCodeListResponseDTO getCauseCodeList(CauseCodeListRequestDTO request) throws Exception {
        CauseCodeListResponseDTO response = new CauseCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setCauseRecordList(gCauseCodesDAO.getCmCauseCodeList(request.getCauseCodeQuery(), request.getrStatus(), businessUnits));
        return response;
    }

    public CauseCodeUpdateResponseDTO updateSaveCauseCode(CauseCodeUpdateRequestDTO request) throws Exception {
        CauseCodeUpdateResponseDTO response = new CauseCodeUpdateResponseDTO();

        if (request.getIsNew() == true || request.getReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GCauseCodes.class,
                    "causeCode",
                    request.getCauseRecord().getCauseCode(),
                    request.getBusinessUnit(),
                    request.getIsNew(),
                    request.getReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.getCauseRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getCauseRecord().setRevisedBy(userInfo.getLoginId());
        gCauseCodesDAO.updateSaveCauseCode(request.getCauseRecord(), request.getIsNew());
        response.setCauseRecord(gCauseCodesDAO.getGCauseCodesList(Arrays.asList(request.getCauseRecord().getCauseCode()), Arrays.asList(request.getBusinessUnit()), "").get(0));

        return response;
    }

    public ApprRejectListResponseDTO getApprRejectList(ApprRejectListRequestDTO request) throws Exception {
        ApprRejectListResponseDTO response = new ApprRejectListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setApprRejectList(gApprRejectDAO.getApprRejectList(request.getApprRejectQuery(), request.getrStatus(), businessUnits));
        return response;
    }

    public ApprRejectUpdateResponseDTO updateSaveApprReject(ApprRejectUpdateRequestDTO request) throws Exception {
        ApprRejectUpdateResponseDTO response = new ApprRejectUpdateResponseDTO();

        if (request.getIsNew() == true || request.getReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GApprReject.class,
                    "apprRejectReason",
                    request.getApprReject().getApprRejectReason(),
                    request.getBusinessUnit(),
                    request.getIsNew(),
                    request.getReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.getApprReject().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getApprReject().setRevisedBy(userInfo.getLoginId());
        gApprRejectDAO.updateSaveApprReject(request.getApprReject(), request.getIsNew());
        response.setApprReject(gApprRejectDAO.getApprReject(request.getApprReject().getApprRejectReason(), request.getBusinessUnit()));

        return response;
    }

    public CorrectiveActionCodeListResponseDTO getCorrectiveActionCodeList(CorrectiveActionCodeListRequestDTO request) {
        CorrectiveActionCodeListResponseDTO response = new CorrectiveActionCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setCorrectiveRecordList(correctiveActionDAO.getCorrectiveActionCodeList(request.getCorrectCode(), request.getCorrectLongDesc(), request.getNcTrace(), request.getCaTrace(), request.getChTrace(), request.getAppliesToFracas(), request.getAppliesToSpr(), request.getrStatus(), businessUnits));
        return response;
    }

    public CorrectiveActionCodeUpdateResponseDTO updateSaveCorrectiveActionCode(CorrectiveActionCodeUpdateRequestDTO request) throws Exception {
        CorrectiveActionCodeUpdateResponseDTO response = new CorrectiveActionCodeUpdateResponseDTO();

        if (request.isIsNew() == true || request.isReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GCaCode.class,
                    "correctCode",
                    request.getCorrectiveRecord().getCorrectCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.getCorrectiveRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getCorrectiveRecord().setRevisedBy(userInfo.getLoginId());
        correctiveActionDAO.updateSaveCorrectiveActionCode(request.getCorrectiveRecord(), request.isIsNew());
        response.setCorrectiveRecord(correctiveActionDAO.getCorrectiveActionCode(request.getCorrectiveRecord().getCorrectCode(), Arrays.asList(request.getBusinessUnit())));

        return response;
    }

    public DesignAuthorityListResponseDTO getDesignAuthorityList(DesignAuthorityListRequestDTO request) {
        DesignAuthorityListResponseDTO response = new DesignAuthorityListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setDesignAuthorityList(designAuthorityDAO.getDesignAuthorityList(request.getDesignAuthority(), request.getDescription(), request.getrStatus(), businessUnits));
        return response;
    }

    public DesignAuthorityUpdateResponseDTO updateSaveDesignAuthority(DesignAuthorityUpdateRequestDTO request) throws Exception {
        DesignAuthorityUpdateResponseDTO response = new DesignAuthorityUpdateResponseDTO();

        if (request.isIsNew() || request.isReacivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GDesignAuthority.class,
                    "designAuthority",
                    request.getDesignRecord().getDesignAuthority(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReacivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        if (request.getDesignRecord() != null) {
            request.getDesignRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getDesignRecord().setRevisedBy(userInfo.getLoginId());
        }
        designAuthorityDAO.updateSaveDesignAuthority(request.getDesignRecord(), request.isIsNew());
        response.setDesignRecord(designAuthorityDAO.getDesignAuthorityCode(request.getDesignRecord().getDesignAuthority(), request.getBusinessUnit()));

        return response;
    }

    public DefectCodeUpdateResponseDTO updateSaveDefectCode(DefectCodeUpdateRequestDTO request) throws Exception {
        DefectCodeUpdateResponseDTO response = new DefectCodeUpdateResponseDTO();

        if (!request.isIsNew() && !request.isReactivating() && !"A".equals(request.getDefectRecord().getRStatus()) && "0".equals(request.getDefectRecord().getDefectCode())) {
            response.setMessage("DELETING_DEFECT_CODE_ZERO_IS_NOT_ALLOWED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        } else if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GDefectCodes.class,
                    "defectCode",
                    request.getDefectRecord().getDefectCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.getDefectRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getDefectRecord().setRevisedBy(userInfo.getLoginId());
        defectCodesDAO.updateSaveDefectCode(request.getDefectRecord(), request.isIsNew());
        response.setDefectRecord(defectCodesDAO.getDefectCode(request.getDefectRecord().getDefectCode(), request.getBusinessUnit()));
        return response;
    }

    public DispositionCodeUpdateResponseDTO updateSaveDispositionCode(DispositionCodeUpdateRequestDTO request) throws Exception {
        DispositionCodeUpdateResponseDTO response = new DispositionCodeUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GDispCodes.class,
                    "disCode", request.getDispositionRecord().getDisCode(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getDispositionRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getDispositionRecord().setRevisedBy(userInfo.getLoginId());
        dispositionCodesDAO.updateSaveDispositionCode(request.getDispositionRecord(), request.isIsNew());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<GDispCodes> currentdispositionCode = dispositionCodesDAO.getDispositionCodeList(currentBusinessUnit, request.getDispositionRecord().getDisCode(),
                null, null, null, null, null, null,
                null, null, request.getDispositionRecord().getRStatus());
        response.setDispositionRecord(currentdispositionCode.get(0));
        return response;
    }

    public DefectLocationUpdateResponseDTO updateSaveDefectLocation(DefectLocationUpdateRequestDTO request) throws Exception {
        DefectLocationUpdateResponseDTO response = new DefectLocationUpdateResponseDTO();

        if (request.isIsNew() == true || request.isReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GDefectLocation.class,
                    "defectLocation",
                    request.getDefectRecord().getDefectLocation(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        if (request.getDefectRecord() != null) {
            request.getDefectRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getDefectRecord().setRevisedBy(userInfo.getLoginId());
        }
        defectLocationDAO.updateSaveDefectLocation(request.getDefectRecord(), request.isIsNew());
        response.setDefectRecord(defectLocationDAO.getDefectLocation(request.getBusinessUnit(), request.getDefectRecord().getDefectLocation()));

        return response;
    }

    public DefectLocationListResponseDTO getDefectLocationList(DefectLocationListRequestDTO request) {
        DefectLocationListResponseDTO response = new DefectLocationListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setDefectRecordList(defectLocationDAO.getDefectLocationList(businessUnits, request.getrStatus(), request.getDefectLocation()));
        return response;
    }

    public StandardClosureListResponseDTO getStandardClosureList(StandardClosureListRequestDTO request) throws Exception {
        StandardClosureListResponseDTO response = new StandardClosureListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setClosureRecordList(standardClosureDAO.getStandardClosureList(businessUnits, request.getrStatus(), request.getShortDesc()));
        return response;
    }

    public StandardClosureUpdateResponseDTO updateSaveStandardClosure(StandardClosureUpdateRequestDTO request) throws Exception {
        StandardClosureUpdateResponseDTO response = new StandardClosureUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GStandardClosure.class,
                    "shortDesc", request.getClosureRecord().getShortDesc(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        if (request.isTextUpdated() == true) {
            request.getClosureRecord().setStandCloseMtsn(memoService.saveMemoHtml("NC", request.getClosureRecord().getBusinessUnit(), request.getMemoText(), 0L));
        }
        request.getClosureRecord().setLoginid(userInfo.getLoginId());
        request.getClosureRecord().setNdate(dateUtils.getCurrentUTCDate());
        Long uniquesn = standardClosureDAO.updateSaveStandardClosure(request.getClosureRecord(), request.isIsNew());
        GStandardClosure gStandardClosure = codeMaintenanceUtilDAO.querySingleCode (GStandardClosure.class,"uniquesn", uniquesn , request.getClosureRecord().getBusinessUnit());
        response.setClosureRecord(gStandardClosure);
        return response;
    }

    public StandardDispositionListResponseDTO getStandardDispositionList(StandardDispositionListRequestDTO request) throws Exception {
        StandardDispositionListResponseDTO response = new StandardDispositionListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setDispositionRecordList(standardDispDAO.getStandardDispositionList(businessUnits, request.getrStatus(), request.getShortDesc()));
        return response;
    }

    public StandardDispositionUpdateResponseDTO updateSaveStandardDisposition(StandardDispositionUpdateRequestDTO request) throws Exception {
        StandardDispositionUpdateResponseDTO response = new StandardDispositionUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GStandardDisp.class,
                    "shortDesc", request.getDispositionRecord().getShortDesc(), request.getBusinessUnit(),
                    request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        if (request.isTextUpdated() == true) {
            request.getDispositionRecord().setStandDispMtsn(memoService.saveMemoHtml("NC", request.getDispositionRecord().getBusinessUnit(), request.getMemoText(), 0L));
        }
        request.getDispositionRecord().setLoginid(userInfo.getLoginId());
        request.getDispositionRecord().setNdate(dateUtils.getCurrentUTCDate());
        Long uniquesn = standardDispDAO.updateSaveStandardDisposition(request.getDispositionRecord(), request.isIsNew());
        GStandardDisp gStandardDisp = codeMaintenanceUtilDAO.querySingleCode(GStandardDisp.class, "uniquesn", uniquesn, request.getDispositionRecord().getBusinessUnit());
        response.setDispositionRecord(gStandardDisp);
        return response;
    }

    public TaskCodeListResponseDTO getTaskCodeList(TaskCodeListRequestDTO request) throws Exception {
        TaskCodeListResponseDTO response = new TaskCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setTaskRecordList(nonconformanceTaskDAO.getTaskCodeList(businessUnits, request.getrStatus(), request.getTaskCode(), request.getTaskDesc(), request.getSkillLevel()));
        return response;
    }

    public TaskCodeUpdateResponseDTO updateSaveTaskCode(TaskCodeUpdateRequestDTO request) throws Exception {
        TaskCodeUpdateResponseDTO response = new TaskCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithCompositeKeyField(
                    NcTaskCode.class,
                    "taskCode",
                    request.getTaskRecord().getTaskCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isIsReactivating(),
                    null, false);
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }

        }
        boolean canSave = true;
        if (!isNullorEmpty(request.getTaskRecord().getSkillLevel())) {
            GInspSkillLevel skill = gInspSkillLevelDAO.checkSkillLevel(request.getTaskRecord().getSkillLevel(), businessUnits);
            if (skill == null) {
                canSave = false;
                response.setMessage("ENTER_VALID_SKILL_LEVEL");
            }
        }
        if (canSave == true) {
            if (request.isTextUpdated() == true) {
                request.getTaskRecord().setTaskPlanMtsn(memoService.saveMemoHtml("NC", request.getTaskRecord().getBusinessUnit(), request.getMemoText(), 0L));
            }
            request.getTaskRecord().setRevisedBy(userInfo.getLoginId());
            request.getTaskRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            nonconformanceTaskDAO.updateSaveTaskCode(request.getTaskRecord(), request.isIsNew());
            NcTaskCode taskCode = codeMaintenanceUtilDAO.querySingleCode( NcTaskCode.class, "taskCode",request.getTaskRecord().getTaskCode(), request.getBusinessUnit() );
            response.setTaskRecord(taskCode);
        }
        return response;
    }

    public ComplaintCodeListResponseDTO getComplaintCodeList(ComplaintCodeListRequestDTO request) {
        ComplaintCodeListResponseDTO response = new ComplaintCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setComplaintRecordList(gComplaintCodeDAO.getComplaintCodes(request.getComplaintCode(), request.getComplaintDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public ComplaintCodeUpdateResponseDTO updateSaveComplaintCode(ComplaintCodeUpdateRequestDTO request) throws Exception {
        ComplaintCodeUpdateResponseDTO response = new ComplaintCodeUpdateResponseDTO();

        if (request.isIsNew() == true || request.isReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GComplaintCode.class,
                    "complaintCode",
                    request.getComplaintRecord().getComplaintCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        request.getComplaintRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getComplaintRecord().setRevisedBy(userInfo.getLoginId());
        gComplaintCodeDAO.updateSaveComplaintCode(request.getComplaintRecord(), request.isIsNew());
        response.setComplaintRecord(gComplaintCodeDAO.getGComplaintCodeList(Arrays.asList(request.getComplaintRecord().getComplaintCode()), Arrays.asList(request.getBusinessUnit()), "").get(0));

        return response;
    }

    public ChangeDispositionListResponseDTO getChangeDispositionList(ChangeDispositionListRequestDTO request) {
        ChangeDispositionListResponseDTO response = new ChangeDispositionListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setChangeDispositionRecordList(cmChangeDispositionDAO.getChangeDispositions(request.getChangeDisposition(), request.getChangeDispositionDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public ChangeDispositionUpdateResponseDTO updateSaveChangeDisposition(ChangeDispositionUpdateRequestDTO request) throws Exception {
        ChangeDispositionUpdateResponseDTO response = new ChangeDispositionUpdateResponseDTO();
        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(CmChangeDisposition.class,
                    "changeDisposition", request.getChangeDispositionRecord().getChangeDisposition(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getChangeDispositionRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getChangeDispositionRecord().setRevisedBy(utilService.getCurrentLoginId());
        if (request.isIsNew()) {
            request.getChangeDispositionRecord().setRStatus("A");
        }
        cmChangeDispositionDAO.updateSaveChangeDisposition(request.getChangeDispositionRecord(), request.isIsNew());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<CmChangeDisposition> changeDisposition = cmChangeDispositionDAO.getChangeDispositions(
                request.getChangeDispositionRecord().getChangeDisposition(),
                null,
                request.getChangeDispositionRecord().getRStatus(),
                currentBusinessUnit);
        response.setChangeDispositionRecord(changeDisposition.get(0));
        return response;
    }

    public ChangeClassificationListResponseDTO getChangeClassificationList(ChangeClassificationListRequestDTO request) {
        ChangeClassificationListResponseDTO response = new ChangeClassificationListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setChangeClassificationRecordList(cmChangeClassificationDAO.getChangeClassifications(request.getChangeClassification(), request.getChangeClassificationDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public ChangeClassificationUpdateResponseDTO updateSaveChangeClassification(ChangeClassificationUpdateRequestDTO request) throws Exception {
        ChangeClassificationUpdateResponseDTO response = new ChangeClassificationUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(CmChangeClassification.class,
                    "changeClassification", request.getChangeClassificationRecord().getChangeClassification(),
                    request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getChangeClassificationRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getChangeClassificationRecord().setRevisedBy(utilService.getCurrentLoginId());
        if (request.isIsNew()) {
            request.getChangeClassificationRecord().setRStatus("A");
        }
        cmChangeClassificationDAO.updateSaveChangeClassification(request.getChangeClassificationRecord(), request.isIsNew());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<CmChangeClassification> changeClassification = cmChangeClassificationDAO.getChangeClassifications(request.getChangeClassificationRecord().getChangeClassification(),
                null, request.getChangeClassificationRecord().getRStatus(), currentBusinessUnit);
        response.setChangeClassificationRecord(changeClassification.get(0));
        return response;
    }

    public ChangePriorityListResponseDTO getChangePriorityList(ChangePriorityListRequestDTO request) {
        ChangePriorityListResponseDTO response = new ChangePriorityListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setChangePriorityRecordList(cmChangePriorityDAO.getChangePrioritys(request.getChangePriority(), request.getChangePriorityDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public ChangePriorityUpdateResponseDTO updateSaveChangePriority(ChangePriorityUpdateRequestDTO request) throws Exception {
        ChangePriorityUpdateResponseDTO response = new ChangePriorityUpdateResponseDTO();
        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(CmChangePriority.class,
                    "changePriority",
                    request.getChangePriorityRecord().getChangePriority(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isIsReactivating());

            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getChangePriorityRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getChangePriorityRecord().setRevisedBy(utilService.getCurrentLoginId());
        if (request.isIsNew()) {
            request.getChangePriorityRecord().setRStatus("A");
        }
        cmChangePriorityDAO.updateSaveChangePriority(request.getChangePriorityRecord(), request.isIsNew());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<CmChangePriority> changePriority = cmChangePriorityDAO.getChangePrioritys(request.getChangePriorityRecord().getChangePriority(),
                null, request.getChangePriorityRecord().getRStatus(), currentBusinessUnit);
        response.setChangePriorityRecord(changePriority.get(0));
        return response;
    }

    public WorkCenterUpdateResponseDTO updateSaveWorkCenter(WorkCenterUpdateRequestDTO request) throws Exception {
        WorkCenterUpdateResponseDTO response = new WorkCenterUpdateResponseDTO();

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GWorkCenter.class,
                    "workCenter",
                    request.getWorkRecord().getWorkCenter(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        workCenterDAO.updateSaveWorkCenter(request.getWorkRecord(), request.isIsNew());
        response.setWorkRecord(workCenterDAO.getWorkCenterRecord(request.getWorkRecord().getWorkCenter(), request.getBusinessUnit()));
        return response;
    }

    public WorkOrderTypeListResponseDTO getWorkOrderTypeList(WorkOrderTypeListRequestDTO request) {
        WorkOrderTypeListResponseDTO response = new WorkOrderTypeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setWorkRecordList(workOrderDAO.getWorkOrderTypeList(request.getWorkOrderType(), request.getWorkOrderTypeDesc(), request.getAutoAssignSerialNumbers(), request.getSuppressAutoCreateTc(), request.getrStatus(), request.getUpdateUidOnReassign(), businessUnits));
        return response;
    }

    public WorkOrderTypeUpdateResponseDTO updateSaveWorkOrderType(WorkOrderTypeUpdateRequestDTO request) throws Exception {
        WorkOrderTypeUpdateResponseDTO response = new WorkOrderTypeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GWorkOrderType> workOrderTypeList = workOrderDAO.getWorkOrderTypeList(request.getWorkRecord().getWorkOrderType(), businessUnits);
        if (!workOrderTypeList.isEmpty() && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_WORK_ORDER_TYPE");
        } else {
            workOrderDAO.updateSaveWorkOrderType(request.getWorkRecord(), request.isIsNew());
            response.setWorkRecord(workOrderDAO.getWorkOrderType(request.getWorkRecord().getWorkOrderType(), Arrays.asList(request.getBusinessUnit())));
        }
        return response;
    }

    public FactoryCodeUpdateResponseDTO updateSaveFactoryCode(FactoryCodeUpdateRequestDTO request) throws Exception {
        FactoryCodeUpdateResponseDTO response = new FactoryCodeUpdateResponseDTO();

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GFactoryCode.class,
                    "factoryCode",
                    request.getFactoryRecord().getFactoryCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        if (request.getFactoryRecord() != null) {
            request.getFactoryRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getFactoryRecord().setRevisedBy(userInfo.getLoginId());
        }
        factoryDAO.updateSaveFactoryCode(request.getFactoryRecord(), request.isIsNew());
        response.setFactoryRecord(factoryDAO.getFactoryCode(request.getFactoryRecord().getFactoryCode(), request.getBusinessUnit()));

        return response;
    }

    public CommCodeUpdateResponseDTO updateSaveCommodityCode(CommCodeUpdateRequestDTO request) throws Exception {
        CommCodeUpdateResponseDTO response = new CommCodeUpdateResponseDTO();

        if (request.isIsNew() == true || request.isReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GCommCode.class,
                    "commRefNum",
                    request.getCommRecord().getCommRefNum(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.getCommRecord().setRevisedBy(userInfo.getLoginId());
        request.getCommRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        gCommCodeDAO.updateSaveCommodityCode(request.getCommRecord(), request.isIsNew());
        response.setCommRecord(gCommCodeDAO.getCommodityCode(request.getCommRecord().getCommRefNum(), request.getBusinessUnit()));

        return response;
    }

    @Transactional
    public PartGroupUpdateResponseDTO updateSavePartGroup(PartGroupUpdateRequestDTO request) throws Exception {
        PartGroupUpdateResponseDTO response = new PartGroupUpdateResponseDTO();
        if (!isNullorEmpty(request.getPartGroupRecord().getPartGroup()) && !request.getPartGroupRecord().getPartGroup().trim().isEmpty()) {
            if (request.isIsNew() || request.isReactivating()) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GPartGroup.class,
                        "partGroup",
                        request.getPartGroupRecord().getPartGroup(),
                        request.getBusinessUnit(),
                        request.isIsNew(),
                        request.isReactivating()
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
            GPartGroup updatedGPartGroup = codeMaintenanceUtilDAO.querySingleCode(
                    GPartGroup.class,
                    "partGroup",
                    request.getPartGroupRecord().getPartGroup(),
                    request.getBusinessUnit()
            );

            if (updatedGPartGroup == null) {
                updatedGPartGroup = new GPartGroup();
                updatedGPartGroup.setGPartGroupPk(request.getPartGroupRecord().getGPartGroupPk());
                updatedGPartGroup.setPartGroup(request.getPartGroupRecord().getPartGroup());
            }
            updatedGPartGroup.setPartGroupDesc(request.getPartGroupRecord().getPartGroupDesc());
            updatedGPartGroup.setRStatus(request.getPartGroupRecord().getRStatus());
            updatedGPartGroup.setBusinessUnit(request.getPartGroupRecord().getBusinessUnit());
            updatedGPartGroup.setRevisedBy(userInfo.getLoginId());
            updatedGPartGroup.setDateRevised(dateUtils.getCurrentUTCDate());
            gPartGroupDAO.updateSaveGPartGroup(updatedGPartGroup, request.isIsNew());
            response.setPartGroup(gPartGroupDAO.getPartGroupAsDTO(request.getPartGroupRecord().getPartGroup(), request.getBusinessUnit()));
        } else {
            response.setMessage("PLEASE_ENTER_A_VALID_PART_GROUP");
        }
        return response;
    }

    public CommCodeLoginIdRelationUpdateResponseDTO updateSaveCommodityCodeLoginIdRelation(@RequestBody CommCodeLoginIdRelationUpdateRequestDTO request) throws Exception {
        CommCodeLoginIdRelationUpdateResponseDTO response = new CommCodeLoginIdRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GCommCodeToLoginRel relation = null;
        if (request.isIsUpdate()) {
            relation = gCommCodeDAO.getGCommCodeToLoginRel(request.getGCommCodeToLoginRelPk());
        } else {
            relation = gCommCodeDAO.getGCommCodeToLoginRel(request.getCommRefNum(), request.getLoginId(), businessUnits);
        }
        if (relation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_LOGIN_ID_RELATION");
        } else if (request.isIsDelete()) {
            if (relation != null) {
                gCommCodeDAO.deleteGCommCodeToLoginRel(relation);
            }
            response.setRelation(null);
        } else {
            if (relation == null) {
                relation = new GCommCodeToLoginRel();
            }
            relation.setCommRefNum(request.getCommRefNum());
            relation.setLoginid(request.getLoginId());
            relation.setBusinessUnit(request.getBusinessUnit());
            gCommCodeDAO.updateSaveGCommCodeToLoginRel(relation, request.isIsNew());
            response.setRelation(gCommCodeDAO.getCommodityCodeLoginIdRelation(request.getCommRefNum(), request.getLoginId(), businessUnits));
        }
        return response;
    }

    public CommCodeClauseCodeRelationListResponseDTO listCommCodeClauseCodeRelations(CommCodeClauseCodeRelationListRequestDTO request) throws Exception {
        CommCodeClauseCodeRelationListResponseDTO response = new CommCodeClauseCodeRelationListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setRelationList(gCommCodeDAO.listCommCodeClauseCodeRelations(request.getCommRefNum(), businessUnits));
        return response;
    }

    public PartGroupClauseCodeRelationListResponseDTO listPartGroupClauseCodeRelations(PartGroupClauseCodeRelationListRequestDTO request) throws Exception {
        PartGroupClauseCodeRelationListResponseDTO response = new PartGroupClauseCodeRelationListResponseDTO();
        response.setRelationList(gPartGroupDAO.listPartGroupClauseCodeRelations(request.getPartGroup(), Arrays.asList(request.getBusinessUnit())));
        return response;
    }

    public CommCodeClauseCodeRelationUpdateResponseDTO updateSaveCommodityCodeClauseCodeRelation(@RequestBody CommCodeClauseCodeRelationUpdateRequestDTO request) throws Exception {
        CommCodeClauseCodeRelationUpdateResponseDTO response = new CommCodeClauseCodeRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GCommCodeToClauseRel relation = null;
        if (request.isIsUpdate()) {
            relation = gCommCodeDAO.getGCommCodeToClauseRel(request.getGCommCodeToClauseRelPk());
        } else {
            relation = gCommCodeDAO.getGCommCodeToClauseRel(request.getCommRefNum(), request.getClauseCode(), businessUnits);
        }
        if (relation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_CLAUSE_CODE_RELATION");
        } else if (request.isIsDelete()) {
            if (relation != null) {
                gCommCodeDAO.deleteGCommCodeToClauseRel(relation);
            }
        } else {
            if (relation == null) {
                relation = new GCommCodeToClauseRel();
            }
            relation.setCommRefNum(request.getCommRefNum());
            relation.setClauseCode(request.getClauseCode());
            relation.setBusinessUnit(request.getBusinessUnit());
            relation.setOrigBusinessUnit(request.getOrigBusinessUnit());
            gCommCodeDAO.updateSaveGCommCodeToClauseRel(relation, request.isIsNew());
            response.setRelation(gCommCodeDAO.getCommCodeClauseCodeRelation(request.getCommRefNum(), request.getClauseCode(), businessUnits));
        }
        return response;
    }

    public PartGroupClauseCodeRelationUpdateResponseDTO updateSavePartGroupClauseCodeRelation(@RequestBody PartGroupClauseCodeRelationUpdateRequestDTO request) throws Exception {
        PartGroupClauseCodeRelationUpdateResponseDTO response = new PartGroupClauseCodeRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GPartGroupToClauseRel relation = gPartGroupDAO.getGPartGroupToClauseRel(request.getPartGroup(), request.getClauseCode(), businessUnits);
        if (relation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_CLAUSE_CODE_RELATION");
        } else if (request.isIsDelete()) {
            if (relation != null) {
                gPartGroupDAO.deleteGPartGroupToClauseRel(relation);
            }
        } else {
            if (relation == null) {
                relation = new GPartGroupToClauseRel();
            }
            relation.setPartGroup(request.getPartGroup());
            relation.setClauseCode(request.getClauseCode());
            relation.setBusinessUnit(request.getBusinessUnit());
            relation.setOrigBusinessUnit(request.getOrigBusinessUnit());
            gPartGroupDAO.updateSaveGPartGroupToClauseRel(relation, request.isIsNew());
        }
        return response;
    }

    public CommCodeListResponseDTO listCommodityCodes(ListCommCodeRequestDTO req) {
        CommCodeListResponseDTO response = new CommCodeListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GCommCode> commodityCodes = gCommCodeDAO.listCommodityCodes(req, businessUnits);
        response.setCommCodeList(commodityCodes);
        return response;
    }

    public ClauseCodeListResponseDTO listClauseCodes(ClauseCodeListRequestDTO req) {
        ClauseCodeListResponseDTO response = new ClauseCodeListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GClauseCode> clauseCodes = gClauseCodeDAO.listClauseCodes(businessUnits, req);
        response.setClauseCodeList(clauseCodes);
        return response;
    }

    public ClauseCodeUpdateResponseDTO updateSaveClauseCode(ClauseCodeUpdateRequestDTO request) throws Exception {
        ClauseCodeUpdateResponseDTO response = new ClauseCodeUpdateResponseDTO();
        if (!isNullorEmpty(request.getClauseCode().getClauseCode()) && !request.getClauseCode().getClauseCode().trim().isEmpty()) {
            if (request.isIsNew()) {
                String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GClauseCode.class,
                        "clauseCode", request.getClauseCode().getClauseCode(),
                        request.getBusinessUnit(), true, false);
                if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                    response.setMessage(duplicateCodeFoundMessage);
                    return response;
                }
            }

            if (request.isTextUpdated()) {
                request.getClauseCode().setClauseMtsn(memoService.saveMemoHtml("RI", request.getClauseCode().getBusinessUnit(), request.getMemoText(), request.getClauseCode().getClauseMtsn()));
            }
            request.getClauseCode().setRevisedBy(userInfo.getLoginId());
            request.getClauseCode().setDateRevised(dateUtils.getCurrentUTCDate());
            gClauseCodeDAO.updateSaveClauseCode(request.getClauseCode(), request.isIsNew());
            response.setClauseCode(codeMaintenanceUtilDAO.querySingleCode(GClauseCode.class,
                    "clauseCode", request.getClauseCode().getClauseCode(), request.getBusinessUnit()));
        } else {
            response.setMessage("MISSING_CLAUSE_CODE");
        }
        return response;
    }

    public BaseDTO deleteOrReactivateClauseCode(ClauseCodeDeleteOrReactivateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        if (request.isReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GClauseCode.class,
                    "clauseCode", request.getClauseCode(),
                    request.getBusinessUnit(), false, true);
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        GClauseCode record = codeMaintenanceUtilDAO.querySingleCode(GClauseCode.class,
                "clauseCode", request.getClauseCode(), request.getBusinessUnit());
        if (!isNull(record)) {
            record.setRevisedBy(userInfo.getLoginId());
            record.setDateRevised(dateUtils.getCurrentUTCDate());
            if ("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            gClauseCodeDAO.saveOrUpdateClauseCode(record, false);
        } else {
            response.setMessage("CLAUSE_CODE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    public ActionCodeListResponseDTO listActionCodes(ActionCodeListRequestDTO req) {
        ActionCodeListResponseDTO response = new ActionCodeListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GActionCodes> actionCodes = gActionCodeDAO.listActionCodes(businessUnits, req);
        response.setActionCodeList(actionCodes);
        return response;
    }


    public ActionCodeUpdateResponseDTO updateSaveActionCode(ActionCodeUpdateRequestDTO request) throws Exception {
        ActionCodeUpdateResponseDTO response = new ActionCodeUpdateResponseDTO();
        ActionCodeListRequestDTO listRequest = new ActionCodeListRequestDTO();
        if (!isNullorEmpty(request.getActionCode().getActionCode()) && !request.getActionCode().getActionCode().trim().isEmpty()) {
            if (request.isIsNew() == true) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GActionCodes.class,
                        "actionCode",
                        request.getActionCode().getActionCode(),
                        request.getBusinessUnit(),
                        request.isIsNew(),
                        false
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
            request.getActionCode().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getActionCode().setRevisedBy(userInfo.getLoginId());
            gActionCodeDAO.updateSaveActionCode(request.getActionCode(), request.isIsNew());
            listRequest = new ActionCodeListRequestDTO();
            listRequest.setBusinessUnit(request.getActionCode().getBusinessUnit());
            listRequest.setActionCode(request.getActionCode().getActionCode());
            response.setActionCode(gActionCodeDAO.getActionCode(listRequest.getActionCode(), listRequest.getBusinessUnit()));
        } else {
            response.setMessage("MISSING_ACTION_CODE");
        }
        return response;
    }

    public BaseDTO deleteOrReactivateActionCode(ActionCodeDeleteOrReactivateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        request.setDateRevised(dateUtils.getCurrentUTCDate());
        request.setRevisedBy(userInfo.getLoginId());
        GActionCodes record = gActionCodeDAO.getActionCode(request.getActionCode(), request.getBusinessUnit());
        if (record != null) {
            if ("I".equals(record.getRStatus())) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GActionCodes.class,
                        "actionCode",
                        request.getActionCode(),
                        request.getBusinessUnit(),
                        false,
                        true
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if ("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setDateRevised(request.getDateRevised());
            record.setRevisedBy(request.getRevisedBy());
            gActionCodeDAO.updateSaveActionCode(record, false);
        } else {
            response.setMessage("ACTION_CODE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public FindingCodeListResponseDTO listFindingCodes(FindingCodeListRequestDTO req) {
        FindingCodeListResponseDTO response = new FindingCodeListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GFindingCodes> findingCodes = gFindingCodeDAO.listFindingCodes(businessUnits, req);
        response.setFindingCodeList(findingCodes);
        return response;
    }

    public FindingCodeUpdateResponseDTO updateSaveFindingCode(FindingCodeUpdateRequestDTO request) throws Exception {
        FindingCodeUpdateResponseDTO response = new FindingCodeUpdateResponseDTO();
        if (!isNullorEmpty(request.getFindingCode().getFindingCode()) && !request.getFindingCode().getFindingCode().trim().isEmpty()) {
            if (request.isIsNew()) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GFindingCodes.class,
                        "findingCode",
                        request.getFindingCode().getFindingCode(),
                        request.getBusinessUnit(),
                        request.isIsNew(),
                        false
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
            GFindingCodes findingCode = gFindingCodeDAO.getFindingCode(request.getBusinessUnit(), request.getFindingCode().getFindingCode());
            if (findingCode != null && !request.isIsNew()) {
                request.getFindingCode().setGFindingCodesPk(findingCode.getGFindingCodesPk());
            }
            request.getFindingCode().setRevisedBy(userInfo.getLoginId());
            request.getFindingCode().setDateRevised(dateUtils.getCurrentUTCDate());
            gFindingCodeDAO.updateSaveFindingCode(request.getFindingCode(), request.isIsNew());
            findingCode = gFindingCodeDAO.getFindingCode(request.getBusinessUnit(), request.getFindingCode().getFindingCode());
            if (findingCode != null) {
                response.setFindingCode(findingCode);
            }
        } else {
            response.setMessage("MISSING_FINDING_CODE");
        }
        return response;
    }

    public BaseDTO deleteOrReactivateFindingCode(FindingCodeDeleteOrReactivateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        GFindingCodes record = gFindingCodeDAO.getFindingCode(request.getBusinessUnit(), request.getFindingCode());
        if (record != null) {
            if ("I".equals(record.getRStatus())) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GFindingCodes.class,
                        "findingCode",
                        request.getFindingCode(),
                        request.getBusinessUnit(),
                        false,
                        true
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if ("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setDateRevised(dateUtils.getCurrentUTCDate());
            record.setRevisedBy(userInfo.getLoginId());
            gFindingCodeDAO.updateSaveFindingCode(record, false);
        } else {
            response.setMessage("FINDING_CODE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public PartCriticalityListResponseDTO listPartCriticalities(PartCriticalityListRequestDTO req) {
        PartCriticalityListResponseDTO response = new PartCriticalityListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GPartCriticality> findingCodes = partCriticalityDAO.listPartCriticalities(businessUnits, req);
        response.setPartCriticalityList(findingCodes);
        return response;
    }

    public PartCriticalityUpdateResponseDTO updateSavePartCriticality(PartCriticalityUpdateRequestDTO request) throws Exception {
        PartCriticalityUpdateResponseDTO response = new PartCriticalityUpdateResponseDTO();
        if (!isNullorEmpty(request.getPartCriticality().getPartCriticalityCode()) && !request.getPartCriticality().getPartCriticalityCode().trim().isEmpty()) {
            if (request.isIsNew() || request.isReactivating()) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GPartCriticality.class,
                        "partCriticalityCode",
                        request.getPartCriticality().getPartCriticalityCode(),
                        request.getBusinessUnit(),
                        request.isIsNew(),
                        request.isReactivating()
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            GPartCriticality partCriticality = partCriticalityDAO.getPartCriticality(request.getPartCriticality().getPartCriticalityCode(), request.getBusinessUnit());
            if (partCriticality != null && !request.isIsNew()) {
                request.getPartCriticality().setGPartCriticalityPk(partCriticality.getGPartCriticalityPk());
            }
            if (request.getPartCriticality() != null) {
                request.getPartCriticality().setDateRevised(dateUtils.getCurrentUTCDate());
                request.getPartCriticality().setRevisedBy(userInfo.getLoginId());
            }
            partCriticalityDAO.updateSavePartCriticality(request.getPartCriticality(), request.isIsNew());
            response.setPartCriticality(partCriticalityDAO.getPartCriticality(request.getPartCriticality().getPartCriticalityCode(), request.getBusinessUnit()));
        } else {
            response.setMessage("MISSING_PART_CRITICALITY_CODE");
        }
        return response;
    }

    public BaseDTO deleteOrReactivatePartCriticality(PartCriticalityDeleteOrReactivateRequestDTO request) throws SQLException {
        request.setLoginId(userInfo.getLoginId());
        request.setCurrentDate(dateUtils.getCurrentUTCDate());
        return partCriticalityDAO.deleteOrReactivatePartCriticality(request);
    }

    public PartGroupListResponseDTO listPartGroups(PartGroupListRequestDTO req) {
        PartGroupListResponseDTO response = new PartGroupListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<PartGroupDTO> partGroups = gPartGroupDAO.listPartGroups(req, businessUnits);
        response.setPartGroupList(partGroups);
        return response;
    }

    public ProgramCodeListResponseDTO getProgramCodeList(ProgramCodeListRequestDTO request) {
        ProgramCodeListResponseDTO response = new ProgramCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setProgramCodes(programDAO.getProgramCodeList(request.getProgramCode(), request.getProgramDesc(), request.getAppliesToFracas(), request.getUseAutogenTraceInRi(), request.getUseProgramMrbAppr(), request.getrStatus(), businessUnits, request.getLoginId()));
        return response;
    }

    public ProgramCodeUpdateResponseDTO updateSaveProgramCode(ProgramCodeUpdateRequestDTO request) throws Exception {
        ProgramCodeUpdateResponseDTO response = new ProgramCodeUpdateResponseDTO();

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GProgramCode.class,
                    "programCode",
                    request.getProgramRecord().getProgramCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        if (request.getProgramRecord() != null) {
            request.getProgramRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getProgramRecord().setRevisedBy(userInfo.getLoginId());
        }
        programDAO.updateSaveProgramCode(request.getProgramRecord(), request.isIsNew());
        response.setProgramRecord(programDAO.getProgramCode(request.getProgramRecord().getProgramCode(), request.getBusinessUnit()));
        return response;
    }

    public ProgramCodeResponseDTO getProgramCode(ProgramCodeRequestDTO request) throws Exception {
        ProgramCodeResponseDTO response = new ProgramCodeResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GProgramCode programCode = programDAO.getProgram(request.getProgramRecord().getProgramCode(), businessUnits);
        response.setProgramRecord(programCode);
        return response;
    }

    public ProcessCodeListResponseDTO getProcessCodeList(ProcessCodeListRequestDTO request) {
        ProcessCodeListResponseDTO response = new ProcessCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setProcessCodeList(processDAO.getProcessCodeList(request, businessUnits));
        return response;
    }

    public ProcessCodeUpdateResponseDTO updateSaveProcessCode(ProcessCodeUpdateRequestDTO request) throws Exception {
        ProcessCodeUpdateResponseDTO response = new ProcessCodeUpdateResponseDTO();

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GProcessCodes.class,
                    "processCode",
                    request.getProcessRecord().getProcessCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        if (request.getProcessRecord() != null) {
            request.getProcessRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getProcessRecord().setRevisedBy(userInfo.getLoginId());
        }
        processDAO.updateSaveProcessCode(request.getProcessRecord(), request.isIsNew());
        response.setProcessRecord(processDAO.getGProcessCode(request.getProcessRecord().getProcessCode(), request.getBusinessUnit()));
        return response;
    }

    public CodeMaintenanceDepartmentListResponseDTO getDepartmentList(CodeMaintenanceDepartmentListRequestDTO request) {
        CodeMaintenanceDepartmentListResponseDTO response = new CodeMaintenanceDepartmentListResponseDTO();
        List<String> businessUnitList = null;
        if (!StringHelper.isNullorEmpty(request.getBusinessUnit())) {
            if (request.isIncludeChild()) {
                businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
            } else {
                businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            }
        }
        List<GDepartments> departmentList = departmentDAO.getDepartmentList(businessUnitList, request);
        response.setDepartmentList(departmentList);

        return response;
    }

    public SaveCodeMaintenanceDepartmentListResponseDTO saveOrUpdateDepartmentRecord(SaveCodeMaintenanceDepartmentListRequestDTO request) throws Exception {
        SaveCodeMaintenanceDepartmentListResponseDTO response = new SaveCodeMaintenanceDepartmentListResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GDepartments.class, "deptNumber", request.getDepartmentRecord().getDeptNumber(),
                    request.getDepartmentRecord().getBusinessUnit(), request.isIsNew(), request.isReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        request.getDepartmentRecord().setRevisedBy(userInfo.getLoginId());
        request.getDepartmentRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        GDepartments departmentRecord = departmentDAO.saveOrUpdateDepartmentRecord(request.getDepartmentRecord(), request.isIsNew());
//            if(request.isIsNew()) {
//                departmentRecord.setGdepartmentsPk(departmentRecord.getGdepartmentsPk() );
//            }
        response.setDepartmentRecord(departmentRecord);
        return response;
    }

    public CodeMaintenanceSubscriptionIdentifierResponseDTO getSubscriptionIdents(CodeMaintenanceSubscriptionIdentifierRequestDTO request) {
        CodeMaintenanceSubscriptionIdentifierResponseDTO response = new CodeMaintenanceSubscriptionIdentifierResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GSubscriptionIdent> subscriptionIdentifierList = subscriptionDAO.getSubscriptionIdents(request.getSubscriptionIdent(), request.getSubscriptionDesc(), request.getrStatus(), businessUnitList);
        response.setSubscriptionIdentifierList(subscriptionIdentifierList);

        return response;
    }

    public SaveCodeMaintenanceSubscriptionIdentResponseDTO saveOrUpdateSubscriptionIdentRecord(SaveCodeMaintenanceSubscriptionIdentRequestDTO request) throws Exception {
        SaveCodeMaintenanceSubscriptionIdentResponseDTO response = new SaveCodeMaintenanceSubscriptionIdentResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GSubscriptionIdent.class,
                    "subscriptionIdent", request.getSubscriptionIdentifierRecord().getSubscriptionIdent(),
                    request.getSubscriptionIdentifierRecord().getBusinessUnit(), request.isIsNew(), request.isReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        request.getSubscriptionIdentifierRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getSubscriptionIdentifierRecord().setRevisedBy(userInfo.getLoginId());
        GSubscriptionIdent subscriptionIdentifierRecord = subscriptionDAO.saveOrUpdateSubscriptionIdentRecord(request.getSubscriptionIdentifierRecord(), request.isIsNew());
        if (request.isIsNew()) {
            subscriptionIdentifierRecord.setGSubscriptionIdentPk(subscriptionIdentifierRecord.getGSubscriptionIdentPk());
        }
        response.setSubscriptionIdentifierRecord(subscriptionIdentifierRecord);
        return response;
    }

    public CodeMaintenanceWorkShiftResponseDTO getWorkShifts(CodeMaintenanceWorkShiftRequestDTO request) {
        CodeMaintenanceWorkShiftResponseDTO response = new CodeMaintenanceWorkShiftResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<TmWorkShift> workShiftList = accessControlDAO.getTmWorkShifts(request.getWorkShift(), request.getWorkShiftDesc(), request.getrStatus(), businessUnitList);
        response.setWorkShiftList(workShiftList);

        return response;
    }

    public SaveCodeMaintenanceWorkShiftResponseDTO saveOrUpdateWorkShiftRecord(SaveCodeMaintenanceWorkShiftRequestDTO request) throws Exception {
        SaveCodeMaintenanceWorkShiftResponseDTO response = new SaveCodeMaintenanceWorkShiftResponseDTO();
        if (request.isIsNew() || request.isReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(TmWorkShift.class,
                    "workShift", request.getWorkShiftRecord().getWorkShift(),
                    request.getWorkShiftRecord().getBusinessUnit(), request.isIsNew(), request.isReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        request.getWorkShiftRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getWorkShiftRecord().setRevisedBy(userInfo.getLoginId());
        TmWorkShift workShiftRecord = accessControlDAO.saveOrUpdateWorkShiftRecord(request.getWorkShiftRecord(), request.isIsNew());
        response.setWorkShiftRecord(workShiftRecord);
        return response;
    }

    public TitleOccupationQueryResponseDTO getTitleOccupationQueryResult(TitleOccupationQueryRequestDTO request) {
        TitleOccupationQueryResponseDTO response = new TitleOccupationQueryResponseDTO();

        String personnelTitle = request.getPersonnelTitle();
        String personnelTitleDesc = request.getPersonnelTitleDesc();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = request.getIncludeChildBU()
                ? businessUnitService.getChildrenOrParentBusinessUnits(businessUnit)
                : businessUnitService.getBusinessUnitList(businessUnit);
        String rStatus = request.getrStatus();

        List<AcPersonnelTitle> personnelTitleList = accessControlDAO
                .getPersonnelTitles(personnelTitle, personnelTitleDesc, rStatus, businessUnitList);

        response.setPersonnelTitleList(personnelTitleList);

        return response;
    }

    public GetPersonnelTitleDTO saveOrUpdateTitleOccupationData(SaveOrUpdateTitleOccupationRequestDTO request) throws Exception {
        GetPersonnelTitleDTO response = new GetPersonnelTitleDTO();
        Long acPersonnelTitlePk = request.getAcPersonnelTitlePk();
        String personnelTitle = request.getPersonnelTitle();
        String personnelTitleDesc = request.getPersonnelTitleDesc();
        String rStatus = request.getrStatus();
        String businessUnit = userInfo.getBusinessUnit();

        if (acPersonnelTitlePk == 0 || request.getReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(AcPersonnelTitle.class,
                    "personnelTitle", personnelTitle,
                    businessUnit, acPersonnelTitlePk == 0, request.getReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        AcPersonnelTitle personalTitleRecord = accessControlDAO.saveOrUpdateTitleOccupationData(
                acPersonnelTitlePk, personnelTitle, personnelTitleDesc, rStatus, businessUnit, userInfo.getLoginId(), dateUtils.getCurrentUTCDate());
        response.setAcPersonnelTitle(personalTitleRecord);
        return response;
    }

    public CountryCodeQueryResponseDTO getCountryCodeQueryResult(CountryCodeQueryRequestDTO request) {
        CountryCodeQueryResponseDTO response = new CountryCodeQueryResponseDTO();
        response.setCountryCodeList(countryCodeDAO.getCountryCodeList(request.getCountryCode(), request.getCountryName(), request.getRStatus()));
        return response;
    }

    public SaveCountryCodeResponseDTO saveOrUpdateCountryCode(SaveCountryCodeRequestDTO request) throws SQLException {
        SaveCountryCodeResponseDTO response = new SaveCountryCodeResponseDTO();
        GCountryCode countryCode = countryCodeDAO.getCountryCode(request.getgCountryCode().getCountryCode());
        if (countryCode != null && request.getgCountryCode().getGCountryCodePk() == 0) {
            if (countryCode.getRStatus().equals("I")) {
                response.setMessage("DUPLICATE_INACTIVE_RECORD_EXIST");
            } else {
                response.setMessage("DUPLICATE_RECORD");
            }
        } else {
            GCountryCode gCountryCodeToSave = request.getgCountryCode();
            if (gCountryCodeToSave != null) {
                gCountryCodeToSave.setDateModified(dateUtils.getCurrentUTCDate());
                gCountryCodeToSave.setWhoModified(userInfo.getLoginId());
                response.setSuccess(countryCodeDAO.saveOrUpdateCountryCode(gCountryCodeToSave, gCountryCodeToSave.getGCountryCodePk() == 0));
                response.setgCountryCode(gCountryCodeToSave);
            }
        }
        return response;
    }

    public GetWarehouseListResponseDTO getWarehouseQueryResult(GetWarehouseListRequestDTO request) {
        GetWarehouseListResponseDTO response = new GetWarehouseListResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GWarehouse> warehouseList = warehouseDAO.getWarehouseList(businessUnitList, request.getWarehouse(), request.getLocation(), request.getCountry(), request.getReqBaanAutomation(), request.getAutoCompleteReceiver(), request.getrStatus());
        response.setWarehouseList(warehouseList);

        return response;
    }

    public SaveWarehouseRecordResponseDTO saveOrUpdateWarehouse(SaveWarehouseRecordRequestDTO request) throws Exception {
        SaveWarehouseRecordResponseDTO response = new SaveWarehouseRecordResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getWarehouseRecord().getBusinessUnit());
        List<GWarehouse> warehouesForWarehouse = warehouseDAO.getWarehouse(request.getWarehouseRecord().getWarehouse(), businessUnits);
        if (warehouesForWarehouse.size() != 0 && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_RECORD");
        } else {
            GWarehouse warehouseRecord = warehouseDAO.saveOrUpdateWarehouseRecord(request.getWarehouseRecord(), request.isIsNew());
            if (request.isIsNew()) {
                // Retrieve the record again to get the correct primary key
                warehouseRecord = warehouseDAO.getWarehouse(request.getWarehouseRecord().getWarehouse(), businessUnits).get(0);
            }
            response.setWarehouseRecord(warehouseRecord);
        }
        return response;
    }

    public GetWarehouseItemRelationListResponseDTO getWarehouseItemRelationDTOs(GetWarehouseItemRelationListRequestDTO request) {
        GetWarehouseItemRelationListResponseDTO response = new GetWarehouseItemRelationListResponseDTO();
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        List<WarehouseItemRelationDTO> warehouseItemRelationList = warehouseDAO.getWarehouseItemRelationDTOs(request.getWarehouse(), request.getBusinessUnit(), gSetup.getMaxRecordCount());
        response.setWarehouseItemRelationList(warehouseItemRelationList);
        return response;
    }

    public SuccessDTO updateWarehouseItemRelations(WarehouseMassUpdateRequestDTO request) throws SQLException {
        SuccessDTO response = new SuccessDTO();
        response.setSuccess(warehouseDAO.updateWarehouseItemRelations(request, userInfo.getLoginId(), dateUtils.getCurrentUTCDate()));
        return response;
    }

    public CommCodeLoginIdRelationListResponseDTO listCommodityCodeLoginIdRelations(CommCodeLoginIdRelationListRequestDTO req) throws Exception {
        CommCodeLoginIdRelationListResponseDTO commCodeLoginIdRelations = new CommCodeLoginIdRelationListResponseDTO();
        commCodeLoginIdRelations.setRelationList(
                gCommCodeDAO.getCommodityCodeToLoginIdRelationRecords(
                        req.getCommRefNum(),
                        businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit())));
        return commCodeLoginIdRelations;

    }

    public LocationCodeListResponseDTO getLocationCodeList(LocationCodeListRequestDTO req) {
        LocationCodeListResponseDTO response = new LocationCodeListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        response.setLocCodeList(gLocationCodeDAO.getLocationList(req, businessUnits));
        return response;
    }

    public SaveLocationCodeResponseDTO saveOrUpdateLocationCode(SaveLocationCodeRequestDTO req) throws Exception {
        SaveLocationCodeResponseDTO response = new SaveLocationCodeResponseDTO();

        if (req.isIsNew() || req.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GLocationCodes.class,
                    "locateCode",
                    req.getLocCode().getLocateCode(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    req.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        req.getLocCode().setDateRevised(dateUtils.getCurrentUTCDate());
        req.getLocCode().setRevisedBy(userInfo.getLoginId());
        gLocationCodeDAO.updateSaveLocationCode(req.getLocCode(), req.isIsNew());
        response.setLocCode(gLocationCodeDAO.getGLocationCode(req.getLocCode().getLocateCode(), req.getBusinessUnit()));

        return response;
    }

    public LocCodeBinRelResponseDTO locCodeBinRelUpdate(LocCodeBinRelSaveRequestDTO request) throws Exception {
        LocCodeBinRelResponseDTO response = new LocCodeBinRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getLocToBinLocRel().size(); i++) {
            if (!request.isIsDeleting()) {
                GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocationCode(request.getLocToBinLocRel().get(i).getBinLocationCode(), businessUnits);
                if (!isNull(binCode)) {
                    request.getLocToBinLocRel().get(i).setOrigBusinessUnit(binCode.getBusinessUnit());
                    gLocationCodeDAO.saveOrUpdate(request.getLocToBinLocRel().get(i));
                } else {
                    response.setMessage("ENTER_VALID_BIN_LOCATION");
                }
            } else {
                gLocationCodeDAO.deleteObject(request.getLocToBinLocRel().get(i));
            }
            if (isNullorEmpty(response.getMessage())) {
                LocCodeBinRelListRequestDTO listRequest = new LocCodeBinRelListRequestDTO();
                listRequest.setLocationCode(request.getLocationCode().getLocateCode());
                listRequest.setOrgBu(request.getLocationCode().getBusinessUnit());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.locCodeBinRelList(listRequest);
            }
        }
        return response;
    }

    public LocCodeBinRelResponseDTO locCodeBinRelList(LocCodeBinRelListRequestDTO request) {
        LocCodeBinRelResponseDTO response = new LocCodeBinRelResponseDTO();
        List<GLocToBinLocRel> relation = gLocationCodeDAO.getLocationCodeToBinRel(request.getLocationCode(), request.getBusinessUnit());
        for (GLocToBinLocRel temp : relation) {
            LocCodeBinRelDTO record = new LocCodeBinRelDTO();
            copyProperties(temp, record);
            GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocation(temp.getBinLocationCode(), temp.getOrigBusinessUnit());
            record.setDescription(binCode.getBinLocationCodeDesc());
            response.addLocToBinLocRel(record);
        }
        return response;
    }

    public AssetStatusResponseListDTO getAssetStatusQueryScreen(AssetStatusRequestDTO req) throws SQLException {
        AssetStatusResponseListDTO response = new AssetStatusResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtStatus> assetStatusQueryScreen = gtStatusDAO.getAssetStatusQueryScreen(businessUnits, req);

        List<AssetStatusResponseDTO> assetStatusQueryScreenList = new ArrayList<AssetStatusResponseDTO>();
        for (GtStatus as : assetStatusQueryScreen) {
            AssetStatusResponseDTO assetStatusResponseDTO = new AssetStatusResponseDTO();
            assetStatusResponseDTO.setGtStatusCode(as.getGtStatusCode());
            assetStatusResponseDTO.setStatusDesc(as.getStatusDesc());
            assetStatusResponseDTO.setPreventModUsage(as.getPreventModUsage());
            assetStatusResponseDTO.setPreventTransChkOut(as.getPreventTransChkOut());
            assetStatusResponseDTO.setRecalcCalDueChkOutEmp(as.getRecalcCalDueChkOutEmp());
            assetStatusResponseDTO.setRecalcCalDueChkOutSup(as.getRecalcCalDueChkOutSup());
            assetStatusResponseDTO.setRecalcCalDueTransOut(as.getRecalcCalDueTransOut());
            assetStatusResponseDTO.setPreventToolsFromReport(as.getPreventToolsFromReport());
            assetStatusResponseDTO.setStatus(as.getRStatus());
            assetStatusResponseDTO.setBusinessUnit(as.getBusinessUnit());
            assetStatusResponseDTO.setDateRevised(as.getDateRevised());
            assetStatusResponseDTO.setRevisedBy(as.getRevisedBy());
            assetStatusResponseDTO.setPreventCalib(as.getPreventCalib());

            assetStatusQueryScreenList.add(assetStatusResponseDTO);
        }

        response.setGtAssetStatusQueryScreen(assetStatusQueryScreenList);
        return response;
    }

    public AssetStatusResponseDTO saveOrUpdateAssetStatusQueryScreen(AssetStatusRequestDTO req) throws Exception {
        AssetStatusResponseDTO response = new AssetStatusResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtStatus.class,
                    "gtStatusCode",
                    req.getGtStatusCode(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtStatus gtStatus;
        if (req.isIsNew()) {
            gtStatus = new GtStatus();
            copyProperties(req, gtStatus);
            gtStatus.setRStatus("A");
            gtStatus.setDateRevised(dateUtils.getCurrentUTCDate());
            gtStatus.setRevisedBy(userInfo.getLoginId());
            gtStatusDAO.saveOrUpdateAssetStatus(gtStatus, req.isIsNew());

        } else {
            gtStatus = codeMaintenanceUtilDAO.querySingleCode(
                    GtStatus.class,
                    "gtStatusCode",
                    req.getGtStatusCode(),
                    req.getBusinessUnit()
            );
            gtStatus.setGtStatusCode(req.getGtStatusCode());
            gtStatus.setStatusDesc(req.getStatusDesc());
            gtStatus.setPreventModUsage(req.getPreventModUsage());
            gtStatus.setPreventTransChkOut(req.getPreventTransChkOut());
            gtStatus.setRecalcCalDueChkOutEmp(req.getRecalcCalDueChkOutEmp());
            gtStatus.setRecalcCalDueChkOutSup(req.getRecalcCalDueChkOutSup());
            gtStatus.setRecalcCalDueTransOut(req.getRecalcCalDueTransOut());
            gtStatus.setPreventToolsFromReport(req.getPreventToolsFromReport());
            gtStatus.setDateRevised(dateUtils.getCurrentUTCDate());
            gtStatus.setRevisedBy(userInfo.getLoginId());
            gtStatus.setPreventCalib(req.getPreventCalib());
            gtStatusDAO.saveOrUpdateAssetStatus(gtStatus, req.isIsNew());
        }
        response.setGtStatusCode(gtStatus.getGtStatusCode());
        response.setStatusDesc(gtStatus.getStatusDesc());
        response.setPreventModUsage(gtStatus.getPreventModUsage());
        response.setPreventTransChkOut(gtStatus.getPreventTransChkOut());
        response.setRecalcCalDueChkOutEmp(gtStatus.getRecalcCalDueChkOutEmp());
        response.setRecalcCalDueChkOutSup(gtStatus.getRecalcCalDueChkOutSup());
        response.setRecalcCalDueTransOut(gtStatus.getRecalcCalDueTransOut());
        response.setPreventToolsFromReport(gtStatus.getPreventToolsFromReport());
        response.setStatus(gtStatus.getRStatus());
        response.setBusinessUnit(gtStatus.getBusinessUnit());
        response.setDateRevised(gtStatus.getDateRevised());
        response.setPreventCalib(gtStatus.getPreventCalib());
        response.setRevisedBy(gtStatus.getRevisedBy());
        return response;
    }

    public AssetStatusResponseDTO deleteAssetStatusQueryScreen(AssetStatusRequestDTO req) throws Exception {
        AssetStatusResponseDTO response = new AssetStatusResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtStatus.class,
                    "gtStatusCode",
                    req.getGtStatusCode(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtStatus gtStatus = codeMaintenanceUtilDAO.querySingleCode(
                GtStatus.class,
                "gtStatusCode",
                req.getGtStatusCode(),
                req.getBusinessUnit()
        );

        if (gtStatus != null) {
            gtStatus.setDateRevised(dateUtils.getCurrentUTCDate());
            gtStatus.setRevisedBy(userInfo.getLoginId());
            gtStatus.setRStatus(req.getStatus());
            gtStatusDAO.saveOrUpdateAssetStatus(gtStatus, req.isIsNew());
        } else {
            // msg
        }
        return response;
    }

    public AssetLimitationResponseListDTO getAssetLimitation(AssetLimitationRequestDTO req) throws IllegalArgumentException, IllegalAccessException, NoSuchFieldException, Exception {

        AssetLimitationResponseListDTO response = new AssetLimitationResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtToolLimitations> assetLimitation = gtToolLimitationsDAO.getAssetLimitation(businessUnits, req);

        List<AssetLimitationResponseDTO> assetLimitationList = new ArrayList<AssetLimitationResponseDTO>();
        for (GtToolLimitations tl : assetLimitation) {
            AssetLimitationResponseDTO assetLimitationResponseDTO = new AssetLimitationResponseDTO();
            assetLimitationResponseDTO.setToolLimitationCode(tl.getToolLimitationCode());
            assetLimitationResponseDTO.setToolLimitationDesc(tl.getToolLimitationDesc());
            assetLimitationResponseDTO.setRstatus(tl.getRStatus());
            assetLimitationResponseDTO.setDateRevised(tl.getDateRevised());
            assetLimitationResponseDTO.setRevisedBy(tl.getRevisedBy());
            assetLimitationResponseDTO.setBusinessUnit(tl.getBusinessUnit());

            assetLimitationList.add(assetLimitationResponseDTO);
        }
        response.setGtToolLimitationsList(assetLimitationList);
        //AspectUtils.getFieldNamesAndValues(req, response);
        return response;
    }

    public AssetLimitationResponseDTO saveOrUpdateAssetLimitation(AssetLimitationRequestDTO req) throws Exception {
        AssetLimitationResponseDTO response = new AssetLimitationResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtToolLimitations.class,
                    "toolLimitationCode",
                    req.getToolLimitationCode(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        GtToolLimitations gtToolLimitations;

        if (req.isIsNew()) {
            gtToolLimitations = new GtToolLimitations(0, req.getToolLimitationCode(), req.getToolLimitationDesc(), req.getBusinessUnit(), req.getRstatus());
            gtToolLimitations.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolLimitations.setRevisedBy(userInfo.getLoginId());
            gtToolLimitationsDAO.saveOrUpdateAssetLimitation(gtToolLimitations, req.isIsNew());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } else {
            gtToolLimitations = gtToolLimitationsDAO.getAssetLimitation(req.getToolLimitationCode(), req.getBusinessUnit());
            gtToolLimitations.setToolLimitationDesc(req.getToolLimitationDesc());
            gtToolLimitations.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolLimitations.setRevisedBy(userInfo.getLoginId());
            gtToolLimitationsDAO.saveOrUpdateAssetLimitation(gtToolLimitations, req.isIsNew());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        response.setRstatus(gtToolLimitations.getRStatus());
        response.setBusinessUnit(gtToolLimitations.getBusinessUnit());
        response.setToolLimitationDesc(gtToolLimitations.getToolLimitationDesc());
        response.setToolLimitationCode(gtToolLimitations.getToolLimitationCode());
        response.setDateRevised(gtToolLimitations.getDateRevised());
        response.setRevisedBy(gtToolLimitations.getRevisedBy());
        //response.setToolLimitationDesc(getToolLimitationDesc.getToolLimitationDesc());
        return response;
    }

    public AssetLimitationResponseDTO deleteAssetLimitation(AssetLimitationRequestDTO req) throws Exception {
        AssetLimitationResponseDTO response = new AssetLimitationResponseDTO();

        if ("A".equals(req.getRstatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtToolLimitations.class,
                    "toolLimitationCode",
                    req.getToolLimitationCode(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        GtToolLimitations gtToolLimitations = gtToolLimitationsDAO.getAssetLimitation(req.getToolLimitationCode(), req.getBusinessUnit());

        if (gtToolLimitations != null) {
            gtToolLimitations.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolLimitations.setRevisedBy(userInfo.getLoginId());
            gtToolLimitations.setRStatus(req.getRstatus());
            gtToolLimitationsDAO.saveOrUpdateAssetLimitation(gtToolLimitations, req.isIsNew());
        } else {
            // msg
        }
        return response;
    }

    public GtToolCriticalityResponseListDTO getAssetCriticalityCode(GtToolCriticalityRequestDTO req) {
        GtToolCriticalityResponseListDTO response = new GtToolCriticalityResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtToolCriticality> toolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(businessUnits, req);
        List<GtToolCriticalityResponseDTO> toolCriticalityList = new ArrayList<GtToolCriticalityResponseDTO>();
        for (GtToolCriticality tc : toolCriticality) {
            GtToolCriticalityResponseDTO gtToolCriticalityResponseDTO = new GtToolCriticalityResponseDTO();
            gtToolCriticalityResponseDTO.setPriority(tc.getPriority());
            gtToolCriticalityResponseDTO.setToolCriticalityCode(tc.getToolCriticalityCode());
            gtToolCriticalityResponseDTO.setToolCriticalityDesc(tc.getToolCriticalityDesc());
            gtToolCriticalityResponseDTO.setIsDefault(tc.getIsDefault());
            gtToolCriticalityResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            gtToolCriticalityResponseDTO.setStatus(tc.getRStatus());
            gtToolCriticalityResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            gtToolCriticalityResponseDTO.setDateRevised(tc.getDateRevised());
            gtToolCriticalityResponseDTO.setRevisedBy(tc.getRevisedBy());
            toolCriticalityList.add(gtToolCriticalityResponseDTO);
        }
        response.setToolCriticalities(toolCriticalityList);
        return response;
    }

    public GtToolCriticalityResponseDTO saveOrUpdateAssetCriticalityCode(GtToolCriticalityRequestDTO req) throws Exception {
        GtToolCriticalityResponseDTO response = new GtToolCriticalityResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtToolCriticality.class,
                    "toolCriticalityCode",
                    req.getToolCriticalityCode(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        List<GtToolCriticality> toolCriticalityList = new ArrayList<>();
        GtToolCriticality gtToolCriticality;

        if ("T".equals(req.getIsDefault())) {
            GtToolCriticalityRequestDTO getToolsRequestDTO = new GtToolCriticalityRequestDTO();
            getToolsRequestDTO.setPriority(0L);
            getToolsRequestDTO.setStatus("A");
            getToolsRequestDTO.setIsDefault("T");
            List<GtToolCriticality> defaultToolCriticalities = gtToolCriticalityDAO.getAssetCriticalityCode(businessUnits, getToolsRequestDTO);

            defaultToolCriticalities.forEach((toolCriticality) -> {
                if (!toolCriticality.getToolCriticalityCode().equals(req.getToolCriticalityCode())) {
                    toolCriticality.setIsDefault("F");
                    toolCriticalityList.add(toolCriticality);
                }
            });
        }

        if (req.isIsNew()) {
            gtToolCriticality = new GtToolCriticality();

            gtToolCriticality.setToolCriticalityCode(req.getToolCriticalityCode());
            gtToolCriticality.setToolCriticalityDesc(req.getToolCriticalityDesc());
            gtToolCriticality.setPriority(req.getPriority());
            gtToolCriticality.setRStatus(req.getStatus());
            gtToolCriticality.setIsDefault(req.getIsDefault());
            gtToolCriticality.setBusinessUnit(req.getBusinessUnit());
            gtToolCriticality.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolCriticality.setRevisedBy(userInfo.getLoginId());
            //set    RStatus & businessUnit

        } else {
            gtToolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(req.getToolCriticalityCode(), req.getBusinessUnit());
            gtToolCriticality.setIsDefault(req.getIsDefault());
            gtToolCriticality.setPriority(req.getPriority());
            gtToolCriticality.setToolCriticalityDesc(req.getToolCriticalityDesc());
            gtToolCriticality.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolCriticality.setRevisedBy(userInfo.getLoginId());
        }

        toolCriticalityList.add(gtToolCriticality);
        gtToolCriticalityDAO.saveOrUpdateObjects(toolCriticalityList);

        response.setPriority(gtToolCriticality.getPriority());
        response.setToolCriticalityCode(gtToolCriticality.getToolCriticalityCode());
        response.setToolCriticalityDesc(gtToolCriticality.getToolCriticalityDesc());
        response.setIsDefault(gtToolCriticality.getIsDefault());
        response.setBusinessUnit(gtToolCriticality.getBusinessUnit());
        response.setDateRevised(gtToolCriticality.getDateRevised());
        response.setRevisedBy(gtToolCriticality.getRevisedBy());
        return response;
    }

    public GtToolCriticalityResponseDTO deleteAssetCriticalityCode(GtToolCriticalityRequestDTO req) throws Exception {
        GtToolCriticalityResponseDTO response = new GtToolCriticalityResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtToolCriticality.class,
                    "toolCriticalityCode",
                    req.getToolCriticalityCode(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        GtToolCriticality gtToolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(req.getToolCriticalityCode(), req.getBusinessUnit());
        if (gtToolCriticality != null) {
            gtToolCriticality.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolCriticality.setRevisedBy(userInfo.getLoginId());
            gtToolCriticality.setRStatus(req.getStatus());
            gtToolCriticality.setIsDefault(req.getIsDefault());
            gtToolCriticalityDAO.saveOrUpdateAssetCriticalityCode(gtToolCriticality, req.isIsNew());

        }
        return response;

    }

    public GtCategoryResponseListDTO getAssetCategory(GtCategoryRequestDTO req) {
        GtCategoryResponseListDTO response = new GtCategoryResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtCategory> category = gtCategoryDAO.getAssetCategory(businessUnits, req);
        List<GtCategoryResponseDTO> categoryList = new ArrayList<GtCategoryResponseDTO>();
        for (GtCategory tc : category) {
            GtCategoryResponseDTO gtCategoryResponseDTO = new GtCategoryResponseDTO();
            gtCategoryResponseDTO.setCategory(tc.getCategory());
            gtCategoryResponseDTO.setCategoryDesc(tc.getCategoryDesc());
            gtCategoryResponseDTO.setStatus(tc.getRStatus());
            gtCategoryResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            gtCategoryResponseDTO.setRevisedBy(tc.getRevisedBy());
            gtCategoryResponseDTO.setDateRevised(tc.getDateRevised());
            categoryList.add(gtCategoryResponseDTO);
        }
        response.setGtCategoryList(categoryList);
        return response;
    }

    public GtCategoryResponseDTO saveOrUpdateAssetCategory(GtCategoryRequestDTO req) throws Exception {
        GtCategoryResponseDTO response = new GtCategoryResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtCategory.class,
                    "category",
                    req.getCategory(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtCategory gtCategory;
        if (req.isIsNew()) {
            gtCategory = new GtCategory(0, req.getCategory().trim(), req.getCategoryDesc().trim(),
                    req.getStatus().trim(), req.getBusinessUnit().trim());
            gtCategory.setDateRevised(dateUtils.getCurrentUTCDate());
            gtCategory.setRevisedBy(userInfo.getLoginId());
            gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, req.isIsNew());
        } else {
            gtCategory = gtCategoryDAO.getCategory(req.getCategory(), req.getBusinessUnit());
            gtCategory.setCategoryDesc(req.getCategoryDesc());
            gtCategory.setDateRevised(dateUtils.getCurrentUTCDate());
            gtCategory.setRevisedBy(userInfo.getLoginId());
            gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, req.isIsNew());
        }
        response.setBusinessUnit(gtCategory.getBusinessUnit());
        response.setStatus(gtCategory.getRStatus());
        response.setCategory(gtCategory.getCategory());
        response.setCategoryDesc(gtCategory.getCategoryDesc());
        response.setRevisedBy(gtCategory.getRevisedBy());
        response.setDateRevised(gtCategory.getDateRevised());

        return response;
    }

    public GtCategoryResponseDTO deleteOrReActivateAssetCategory(GtCategoryRequestDTO req) throws Exception {
        GtCategoryResponseDTO response = new GtCategoryResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtCategory.class,
                    "category",
                    req.getCategory(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtCategory gtCategory = gtCategoryDAO.getCategory(req.getCategory(), req.getBusinessUnit());
        if (gtCategory != null) {
            gtCategory.setDateRevised(dateUtils.getCurrentUTCDate());
            gtCategory.setRevisedBy(userInfo.getLoginId());
            gtCategory.setRStatus(req.getStatus());
            gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, false);
        }
        return response;
    }

    public GtStockRoomResponseListDTO getStockRoom(GtStockRoomRequestDTO req) {
        GtStockRoomResponseListDTO response = new GtStockRoomResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtStockRoom> stockroom = gtStockRoomDAO.getStockRoom(businessUnits, req);
        List<GtStockRoomResponseDTO> stockroomList = new ArrayList<GtStockRoomResponseDTO>();
        for (GtStockRoom sr : stockroom) {
            GtStockRoomResponseDTO gtStockRoomResponseDTO = new GtStockRoomResponseDTO();
            gtStockRoomResponseDTO.setStockRoom(sr.getStockRoom());
            gtStockRoomResponseDTO.setStockRoomDesc(sr.getStockRoomDesc());
            gtStockRoomResponseDTO.setRStatus(sr.getRStatus());
            gtStockRoomResponseDTO.setBusinessUnit(sr.getBusinessUnit());
            GtStockRoomExt ext = gtStockRoomDAO.getStockRoomExt(sr.getStockRoom(), req.getBusinessUnit(), businessUnits);
            if (ext != null) {
                gtStockRoomResponseDTO.setDateRevised(ext.getDateRevised());
                gtStockRoomResponseDTO.setRevisedBy(ext.getRevisedBy());
            }
            stockroomList.add(gtStockRoomResponseDTO);
        }
        response.setGtStockRoomList(stockroomList);
        return response;
    }

    public GtStockRoomResponseDTO saveOrUpdateStockRoom(GtStockRoomRequestDTO req) throws Exception {
        GtStockRoomResponseDTO response = new GtStockRoomResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtStockRoom.class,
                    "stockRoom",
                    req.getStockRoom(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtStockRoomDTO dto = null;
        GtStockRoom gtStockRoom;
        if (req.isIsNew()) {
            gtStockRoom = new GtStockRoom(0, req.getStockRoom(), req.getStockRoomDesc(), req.getEmpNumScanOnly(),
                    req.getBusinessUnit(), req.getRStatus());
            dto = gtStockRoomDAO.saveOrUpdateStockRoom(gtStockRoom, userInfo.getLoginId());
        } else {
            gtStockRoom = codeMaintenanceUtilDAO.querySingleCode(
                    GtStockRoom.class,
                    "stockRoom",
                    req.getStockRoom(),
                    req.getBusinessUnit()
            );
            gtStockRoom.setStockRoomDesc(req.getStockRoomDesc());
            dto = gtStockRoomDAO.saveOrUpdateStockRoom(gtStockRoom, userInfo.getLoginId());
        }
        copyProperties(dto, response);
        response.setRStatus(dto.getRStatus());

        return response;
    }

    public GtStockRoomResponseDTO deleteStockRoom(GtStockRoomRequestDTO req) throws Exception {
        GtStockRoomResponseDTO response = new GtStockRoomResponseDTO();

        if ("A".equals(req.getRStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtStockRoom.class,
                    "stockRoom",
                    req.getStockRoom(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtStockRoom gtStockRoom = codeMaintenanceUtilDAO.querySingleCode(
                GtStockRoom.class,
                "stockRoom",
                req.getStockRoom(),
                req.getBusinessUnit()
        );

        /* if (gtStockRoom != null) {
         * gtStockRoomDAO.deleteStockRoom(gtStockRoom); } return response; */
        if (gtStockRoom != null) {
            gtStockRoom.setRStatus(req.getRStatus());
            gtStockRoomDAO.saveOrUpdateStockRoom(gtStockRoom, req.isIsNew());
            GtStockRoomExt ext = new GtStockRoomExt(gtStockRoom.getStockRoom(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), gtStockRoom.getBusinessUnit());
            gtStockRoomDAO.saveOrUpdate(ext);
        }
        return response;
    }

    public GtLocationResponseListDTO getStockRoomLocation(GtLocationRequestDTO req) {
        GtLocationResponseListDTO response = new GtLocationResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtLocation> location = gtLocationDAO.getStockRoomLocation(businessUnits, req);
        List<GtLocationResponseDTO> stockroomList = new ArrayList<GtLocationResponseDTO>();
        for (GtLocation sr : location) {
            GtLocationResponseDTO gtLocationResponseDTO = new GtLocationResponseDTO();
            gtLocationResponseDTO.setLocation(sr.getLocation());
            gtLocationResponseDTO.setLocationDesc(sr.getLocationDesc());
            gtLocationResponseDTO.setStockRoom(sr.getStockRoom());
            gtLocationResponseDTO.setGtype(sr.getGtype());
            gtLocationResponseDTO.setRStatus(sr.getRStatus());
            gtLocationResponseDTO.setPrimaryGtLocationContact(sr.getPrimaryGtLocationContact());
            gtLocationResponseDTO.setSecondaryGtLocationContact(sr.getSecondaryGtLocationContact());
            gtLocationResponseDTO.setAlternateGtLocationContact(sr.getAlternateGtLocationContact());
            gtLocationResponseDTO.setDateRevised(sr.getDateRevised());
            gtLocationResponseDTO.setRevisedBy(sr.getRevisedBy());
            gtLocationResponseDTO.setBusinessUnit(sr.getBusinessUnit());
            gtLocationResponseDTO.setGtLocationPk(sr.getGtLocationPk());
            stockroomList.add(gtLocationResponseDTO);
        }
        response.setGtLocationList(stockroomList);
        return response;
    }

    public GtLocationResponseDTO saveOrUpdateStockRoomLocation(GtLocationRequestDTO req) throws Exception {
        GtLocationResponseDTO response = new GtLocationResponseDTO();
        if (req.getGtLocationPk() > 0) {
            GtLocation gtLocation = gtLocationDAO.getStockRoomLocationWithPk(req.getGtLocationPk());
            if (!gtLocation.getGtype().equals(req.getGtype()) || !gtLocation.getStockRoom().equals(req.getStockRoom())) {
                req.setIsNew(true);
            }
        }

        if (req.isIsNew()) {
            Map<String, String> propertyMap = new HashMap<String, String>();
            propertyMap.put("location", req.getLocation());
            propertyMap.put("gtype", req.getGtype());
            propertyMap.put("stockRoom", req.getStockRoom());
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithMultipleProperty(
                    GtLocation.class,
                    propertyMap,
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );
            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtLocation gtLocation;
        if (req.isIsNew()) {
            gtLocation = new GtLocation();
            BeanUtils.copyProperties(req, gtLocation);
            gtLocation.setRStatus(req.getRStatus());
            gtLocation.setDateRevised(dateUtils.getCurrentUTCDate());
            gtLocation.setRevisedBy(userInfo.getLoginId());
            gtLocationDAO.saveOrUpdateStockRoomLocation(gtLocation, req.isIsNew());
        } else {
            gtLocation = gtLocationDAO.getStockRoomLocation(req.getGtLocationPk());
            String[] ignoreProps = {"gtLocationPk"};
            BeanUtils.copyProperties(req, gtLocation, ignoreProps);
            gtLocation.setRStatus(req.getRStatus());
            gtLocation.setDateRevised(dateUtils.getCurrentUTCDate());
            gtLocation.setRevisedBy(userInfo.getLoginId());
            gtLocationDAO.saveOrUpdateStockRoomLocation(gtLocation, req.isIsNew());
        }
        BeanUtils.copyProperties(gtLocation, response);
        response.setRStatus(gtLocation.getRStatus());

        return response;
    }

    public GtLocationResponseDTO deleteStockRoomLocation(GtLocationRequestDTO req) throws Exception {
        GtLocationResponseDTO response = new GtLocationResponseDTO();

        if ("A".equals(req.getRStatus())) {
            Map<String, String> propertyMap = new HashMap<String, String>();
            propertyMap.put("location", req.getLocation());
            propertyMap.put("gtype", req.getGtype());
            propertyMap.put("stockRoom", req.getStockRoom());

            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithMultipleProperty(
                    GtLocation.class,
                    propertyMap,
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtLocation gtLocation = gtLocationDAO.getStockRoomLocation(req.getGtLocationPk());
        if (gtLocation != null) {
            gtLocation.setDateRevised(dateUtils.getCurrentUTCDate());
            gtLocation.setRevisedBy(userInfo.getLoginId());
            gtLocation.setRStatus(req.getRStatus());
            gtLocationDAO.saveOrUpdateStockRoomLocation(gtLocation, req.isIsNew());
        }
        return response;
    }

    public GtToolClassResponseListDTO getAssetClassification(GtToolClassRequestDTO req) {
        GtToolClassResponseListDTO response = new GtToolClassResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtToolClass> toolClass = gtToolClassDAO.getAssetClassification(businessUnits, req);
        List<GtToolClassResponseDTO> toolClassList = new ArrayList<GtToolClassResponseDTO>();
        for (GtToolClass tc : toolClass) {
            GtToolClassResponseDTO gtToolClassResponseDTO = new GtToolClassResponseDTO();
            gtToolClassResponseDTO.setToolClass(tc.getToolClass());
            gtToolClassResponseDTO.setToolClassDesc(tc.getToolClassDesc());
            gtToolClassResponseDTO.setStatus(tc.getRStatus());
            gtToolClassResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            gtToolClassResponseDTO.setRevisedBy(tc.getRevisedBy());
            gtToolClassResponseDTO.setDateRevised(tc.getDateRevised());
            toolClassList.add(gtToolClassResponseDTO);
        }
        response.setGtToolClassList(toolClassList);
        return response;
    }

    public GtToolClassResponseDTO saveOrUpdateAssetClassification(GtToolClassRequestDTO req) throws Exception {
        GtToolClassResponseDTO response = new GtToolClassResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtToolClass.class,
                    "toolClass",
                    req.getToolClass(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtToolClass gtToolClass;
        if (req.isIsNew()) {
            gtToolClass = new GtToolClass(0, req.getToolClass(), req.getToolClassDesc(),
                    req.getBusinessUnit(), req.getStatus());
            gtToolClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolClass.setRevisedBy(userInfo.getLoginId());
            gtToolClassDAO.saveOrUpdateAssetClassification(gtToolClass, req.isIsNew());
        } else {
            gtToolClass = codeMaintenanceUtilDAO.querySingleCode(
                    GtToolClass.class,
                    "toolClass",
                    req.getToolClass(),
                    req.getBusinessUnit()
            );
            gtToolClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolClass.setRevisedBy(userInfo.getLoginId());
            gtToolClass.setToolClassDesc(req.getToolClassDesc());
            gtToolClassDAO.saveOrUpdateAssetClassification(gtToolClass, req.isIsNew());
        }
        response.setStatus(gtToolClass.getRStatus());
        response.setBusinessUnit(gtToolClass.getBusinessUnit());
        response.setToolClass(gtToolClass.getToolClass());
        response.setToolClassDesc(gtToolClass.getToolClassDesc());
        response.setRevisedBy(gtToolClass.getRevisedBy());
        response.setDateRevised(gtToolClass.getDateRevised());
        return response;
    }

    public GtToolClassResponseDTO deleteAssetClassification(GtToolClassRequestDTO req) throws Exception {
        GtToolClassResponseDTO response = new GtToolClassResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtToolClass.class,
                    "toolClass",
                    req.getToolClass(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtToolClass gtToolClass = codeMaintenanceUtilDAO.querySingleCode(
                GtToolClass.class,
                "toolClass",
                req.getToolClass(),
                req.getBusinessUnit()
        );

        if (gtToolClass != null) {
            gtToolClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtToolClass.setRevisedBy(userInfo.getLoginId());
            gtToolClass.setRStatus(req.getStatus());
            gtToolClassDAO.saveOrUpdateAssetClassification(gtToolClass, req.isIsNew());

        }
        // else{
        //response.setMessage("OPERATION_NOT_POSSIBLE");
        //}
        return response;
    }

    public GtRepairCdResponseListDTO getRepair(GtRepairCdRequestDTO req) {
        GtRepairCdResponseListDTO response = new GtRepairCdResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtRepairCd> repair = gtRepairCdDAO.getRepair(businessUnits, req);
        List<GtRepairCdResponseDTO> repairList = new ArrayList<GtRepairCdResponseDTO>();
        for (GtRepairCd tc : repair) {
            GtRepairCdResponseDTO gtRepairCdResponseDTO = new GtRepairCdResponseDTO();
            gtRepairCdResponseDTO.setRepairCode(tc.getRepairCode());
            gtRepairCdResponseDTO.setRepairDesc(tc.getRepairDesc());
            gtRepairCdResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            gtRepairCdResponseDTO.setStatus(tc.getRStatus());
            gtRepairCdResponseDTO.setDateRevised(tc.getDateRevised());
            gtRepairCdResponseDTO.setRevisedBy(tc.getRevisedBy());
            repairList.add(gtRepairCdResponseDTO);
        }
        response.setGtRepairCdList(repairList);
        return response;
    }

    public GtRepairCdResponseDTO saveOrUpdateRepair(GtRepairCdRequestDTO req) throws Exception {
        GtRepairCdResponseDTO response = new GtRepairCdResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtRepairCd.class,
                    "repairCode",
                    req.getRepairCode(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtRepairCd gtRepairCd;
        if (req.isIsNew()) {
            gtRepairCd = new GtRepairCd(0, req.getRepairCode(), req.getRepairDesc(),
                    req.getBusinessUnit(), req.getStatus());
            gtRepairCd.setDateRevised(dateUtils.getCurrentUTCDate());
            gtRepairCd.setRevisedBy(userInfo.getLoginId());
            gtRepairCdDAO.saveOrUpdateRepair(gtRepairCd, req.isIsNew());
        } else {
            gtRepairCd = codeMaintenanceUtilDAO.querySingleCode(
                    GtRepairCd.class,
                    "repairCode",
                    req.getRepairCode(),
                    req.getBusinessUnit()
            );
            gtRepairCd.setRepairDesc(req.getRepairDesc());
            gtRepairCd.setDateRevised(dateUtils.getCurrentUTCDate());
            gtRepairCd.setRevisedBy(userInfo.getLoginId());
            gtRepairCdDAO.saveOrUpdateRepair(gtRepairCd, req.isIsNew());
        }
        response.setRepairCode(gtRepairCd.getRepairCode());
        response.setRepairDesc(gtRepairCd.getRepairDesc());
        response.setDateRevised(gtRepairCd.getDateRevised());
        response.setRevisedBy(gtRepairCd.getRevisedBy());
        response.setBusinessUnit(gtRepairCd.getBusinessUnit());

        return response;
    }

    public GtRepairCdResponseDTO deleteRepair(GtRepairCdRequestDTO req) throws Exception {
        GtRepairCdResponseDTO response = new GtRepairCdResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtRepairCd.class,
                    "repairCode",
                    req.getRepairCode(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtRepairCd gtRepairCd = codeMaintenanceUtilDAO.querySingleCode(
                GtRepairCd.class,
                "repairCode",
                req.getRepairCode(),
                req.getBusinessUnit()
        );

        if (gtRepairCd != null) {
            gtRepairCd.setDateRevised(dateUtils.getCurrentUTCDate());
            gtRepairCd.setRevisedBy(userInfo.getLoginId());
            gtRepairCd.setRStatus(req.getStatus());
            gtRepairCdDAO.saveOrUpdateRepair(gtRepairCd, req.isIsNew());
        }

        return response;
    }

    public GtCommCodeReponseListDTO getProcedureCode(GtCommCodeRequestDTO req) {
        GtCommCodeReponseListDTO response = new GtCommCodeReponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        // Ensure only active procedure codes are returned by setting status to "A" if not specified
        if (StringHelper.isNullorEmpty(req.getStatus())) {
            req.setStatus("A");
        }
        List<GtCommCode> commcode = gtCommCodeDAO.getProcedureCode(businessUnits, req);
        List<GtCommCodeReponseDTO> commcodeList = new ArrayList<GtCommCodeReponseDTO>();
        for (GtCommCode cc : commcode) {
            GtCommCodeReponseDTO gtCommCodeReponseDTO = new GtCommCodeReponseDTO();

            gtCommCodeReponseDTO.setCommRefNum(cc.getCommRefNum());
            gtCommCodeReponseDTO.setCommDesc(cc.getCommDesc());
            gtCommCodeReponseDTO.setAppliesToCalibration(cc.getAppliesToCalibration());
            gtCommCodeReponseDTO.setAppliesToPm(cc.getAppliesToPm());
            gtCommCodeReponseDTO.setStatus(cc.getRStatus());
            gtCommCodeReponseDTO.setBusinessUnit(cc.getBusinessUnit());
            gtCommCodeReponseDTO.setRevisedBy(cc.getRevisedBy());
            gtCommCodeReponseDTO.setDateRevised(cc.getDateRevised());
            commcodeList.add(gtCommCodeReponseDTO);
        }
        response.setGtCommCodeList(commcodeList);
        return response;
    }

    public GtCommCodeReponseDTO saveOrUpdateProcedureCode(GtCommCodeRequestDTO req) throws Exception {
        GtCommCodeReponseDTO response = new GtCommCodeReponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtCommCode.class,
                    "commRefNum",
                    req.getCommRefNum(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtCommCode gtCommCode;
        if (req.isIsNew()) {
            gtCommCode = new GtCommCode(0, req.getCommRefNum(), req.getCommDesc(),
                    req.getBusinessUnit(), req.getAppliesToCalibration(),
                    req.getAppliesToPm(), req.getStatus());
            gtCommCode.setDateRevised(dateUtils.getCurrentUTCDate());
            gtCommCode.setRevisedBy(userInfo.getLoginId());
            gtCommCodeDAO.saveOrUpdateProcedureCode(gtCommCode, req.isIsNew());
        } else {
            gtCommCode = codeMaintenanceUtilDAO.querySingleCode(
                    GtCommCode.class,
                    "commRefNum",
                    req.getCommRefNum(),
                    req.getBusinessUnit()
            );
            gtCommCode.setCommDesc(req.getCommDesc());
            gtCommCode.setAppliesToCalibration(req.getAppliesToCalibration());
            gtCommCode.setAppliesToPm(req.getAppliesToPm());
            gtCommCode.setDateRevised(dateUtils.getCurrentUTCDate());
            gtCommCode.setRevisedBy(userInfo.getLoginId());
            gtCommCodeDAO.saveOrUpdateProcedureCode(gtCommCode, req.isIsNew());
        }
        response.setCommRefNum(gtCommCode.getCommRefNum());
        response.setCommDesc(gtCommCode.getCommDesc());
        response.setAppliesToCalibration(gtCommCode.getAppliesToCalibration());
        response.setAppliesToPm(gtCommCode.getAppliesToPm());
        response.setRevisedBy(gtCommCode.getRevisedBy());
        response.setDateRevised(gtCommCode.getDateRevised());
        response.setBusinessUnit(gtCommCode.getBusinessUnit());

        return response;
    }

    public GtCommCodeReponseDTO deleteProcedureCode(GtCommCodeRequestDTO req) throws Exception {
        GtCommCodeReponseDTO response = new GtCommCodeReponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtCommCode.class,
                    "commRefNum",
                    req.getCommRefNum(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtCommCode gtCommCode = codeMaintenanceUtilDAO.querySingleCode(
                GtCommCode.class,
                "commRefNum",
                req.getCommRefNum(),
                req.getBusinessUnit()
        );

        if (gtCommCode != null) {
            gtCommCode.setDateRevised(dateUtils.getCurrentUTCDate());
            gtCommCode.setRevisedBy(userInfo.getLoginId());
            gtCommCode.setRStatus(req.getStatus());
            gtCommCodeDAO.saveOrUpdateProcedureCode(gtCommCode, req.isIsNew());
        }
        return response;
    }

    public GtIntervalResponseListDTO getIntervalType(GtIntervalRequestDTO req) {
        GtIntervalResponseListDTO response = new GtIntervalResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtInterval> interval = gtIntervalDAO.getIntervalType(businessUnits, req);
        List<GtIntervalResponseDTO> intervalList = new ArrayList<GtIntervalResponseDTO>();
        for (GtInterval iv : interval) {
            GtIntervalResponseDTO gtIntervalResponseDTO = new GtIntervalResponseDTO();
            gtIntervalResponseDTO.setGtIntervalPk(iv.getGtIntervalPk());
            gtIntervalResponseDTO.setIntervalType(iv.getIntervalType());
            gtIntervalResponseDTO.setIntervalDesc(iv.getIntervalDesc());
            gtIntervalResponseDTO.setAlwInterQtyCheckInUpdate(iv.getAlwInterQtyCheckInUpdate());
            gtIntervalResponseDTO.setAlwInterQtyPmUpdate(iv.getAlwInterQtyPmUpdate());
            gtIntervalResponseDTO.setRstatus(iv.getRStatus());
            gtIntervalResponseDTO.setBusinessUnit(iv.getBusinessUnit());
            gtIntervalResponseDTO.setDateRevised(iv.getDateRevised());
            gtIntervalResponseDTO.setRevisedBy(iv.getRevisedBy());
            intervalList.add(gtIntervalResponseDTO);
        }
        response.setGtIntervalList(intervalList);
        return response;
    }

    public GtIntervalResponseDTO saveOrUpdateIntervalType(GtIntervalRequestDTO req) throws Exception {
        GtIntervalResponseDTO response = new GtIntervalResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtInterval.class,
                    "intervalType",
                    req.getIntervalType(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtInterval gtInterval;
        if (req.isIsNew()) {
            gtInterval = new GtInterval(0, req.getIntervalType(), req.getIntervalDesc(),
                    req.getAlwInterQtyCheckInUpdate(), req.getAlwInterQtyPmUpdate(),
                    req.getBusinessUnit(), req.getRstatus());
            if (isNullorEmpty(gtInterval.getAlwInterQtyCheckInUpdate())) {
                gtInterval.setAlwInterQtyCheckInUpdate("F");
            }
            if (isNullorEmpty(gtInterval.getAlwInterQtyPmUpdate())) {
                gtInterval.setAlwInterQtyPmUpdate("F");
            }
            gtInterval.setRevisedBy(userInfo.getLoginId());
            gtInterval.setDateRevised(dateUtils.getCurrentUTCDate());
            gtIntervalDAO.saveOrUpdateIntervalType(gtInterval, req.isIsNew());
        } else {
            gtInterval = codeMaintenanceUtilDAO.querySingleCode(
                    GtInterval.class,
                    "intervalType",
                    req.getIntervalType(),
                    req.getBusinessUnit()
            );
            gtInterval.setIntervalDesc(req.getIntervalDesc());
            gtInterval.setAlwInterQtyCheckInUpdate(req.getAlwInterQtyCheckInUpdate());
            gtInterval.setAlwInterQtyPmUpdate(req.getAlwInterQtyPmUpdate());
            gtInterval.setRevisedBy(userInfo.getLoginId());
            gtInterval.setDateRevised(dateUtils.getCurrentUTCDate());
            gtIntervalDAO.saveOrUpdateIntervalType(gtInterval, req.isIsNew());
        }
        response.setGtIntervalPk(gtInterval.getGtIntervalPk());
        response.setIntervalType(gtInterval.getIntervalType());
        response.setIntervalDesc(gtInterval.getIntervalDesc());
        response.setRevisedBy(gtInterval.getRevisedBy());
        response.setDateRevised(gtInterval.getDateRevised());
        response.setAlwInterQtyCheckInUpdate(gtInterval.getAlwInterQtyCheckInUpdate());
        response.setAlwInterQtyPmUpdate(gtInterval.getAlwInterQtyPmUpdate());
        response.setBusinessUnit(gtInterval.getBusinessUnit());

        return response;
    }

    public GtIntervalResponseDTO deleteIntervalType(GtIntervalRequestDTO req) throws Exception {
        GtIntervalResponseDTO response = new GtIntervalResponseDTO();

        if ("A".equals(req.getRstatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtInterval.class,
                    "intervalType",
                    req.getIntervalType(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtInterval gtInterval = codeMaintenanceUtilDAO.querySingleCode(
                GtInterval.class,
                "intervalType",
                req.getIntervalType(),
                req.getBusinessUnit()
        );

        if (gtInterval != null) {
            gtInterval.setRevisedBy(userInfo.getLoginId());
            gtInterval.setDateRevised(dateUtils.getCurrentUTCDate());
            gtInterval.setRStatus(req.getRstatus());
            gtIntervalDAO.saveOrUpdateIntervalType(gtInterval, false);
        }
        return response;
    }

    public GtFedSupplyClassResponseListDTO getFederalSupplyClassification(GtFedSupplyClassRequestDTO req) {
        GtFedSupplyClassResponseListDTO response = new GtFedSupplyClassResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtFedSupplyClass> fedsupplyclass = gtFedSupplyClassDAO.getFederalSupplyClassification(businessUnits, req);
        List<GtFedSupplyClassResponseDTO> fedsupplyclassList = new ArrayList<GtFedSupplyClassResponseDTO>();
        for (GtFedSupplyClass fc : fedsupplyclass) {
            GtFedSupplyClassResponseDTO gtFedSupplyClassResponseDTO = new GtFedSupplyClassResponseDTO();
            gtFedSupplyClassResponseDTO.setFedSupplyClass(fc.getFedSupplyClass());
            gtFedSupplyClassResponseDTO.setFedSupplyClassDesc(fc.getFedSupplyClassDesc());
            gtFedSupplyClassResponseDTO.setRstatus(fc.getRStatus());
            gtFedSupplyClassResponseDTO.setBusinessUnit(fc.getBusinessUnit());
            gtFedSupplyClassResponseDTO.setDateRevised(fc.getDateRevised());
            gtFedSupplyClassResponseDTO.setRevisedBy(fc.getRevisedBy());
            fedsupplyclassList.add(gtFedSupplyClassResponseDTO);
        }
        response.setGtFedSupplyClassList(fedsupplyclassList);
        return response;
    }

    public GtFedSupplyClassResponseDTO saveOrUpdateFederalSupplyClassification(GtFedSupplyClassRequestDTO req) throws Exception {
        GtFedSupplyClassResponseDTO response = new GtFedSupplyClassResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtFedSupplyClass.class,
                    "fedSupplyClass",
                    req.getFedSupplyClass(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtFedSupplyClass gtFedSupplyClass;
        if (req.isIsNew()) {
            gtFedSupplyClass = new GtFedSupplyClass(0, req.getFedSupplyClass(), req.getFedSupplyClassDesc(), req.getBusinessUnit(), req.getRstatus());
            gtFedSupplyClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtFedSupplyClass.setRevisedBy(userInfo.getLoginId());
            gtFedSupplyClassDAO.saveOrUpdateFederalSupplyClassification(gtFedSupplyClass, req.isIsNew());
        } else {
            gtFedSupplyClass = codeMaintenanceUtilDAO.querySingleCode(
                    GtFedSupplyClass.class,
                    "fedSupplyClass",
                    req.getFedSupplyClass(),
                    req.getBusinessUnit()
            );
            gtFedSupplyClass.setFedSupplyClassDesc(req.getFedSupplyClassDesc());
            gtFedSupplyClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtFedSupplyClass.setRevisedBy(userInfo.getLoginId());
            gtFedSupplyClass.setRStatus(req.getRstatus());
            gtFedSupplyClassDAO.saveOrUpdateFederalSupplyClassification(gtFedSupplyClass, req.isIsNew());
        }
        response.setFedSupplyClass(gtFedSupplyClass.getFedSupplyClass());
        response.setFedSupplyClassDesc(gtFedSupplyClass.getFedSupplyClassDesc());
        response.setBusinessUnit(gtFedSupplyClass.getBusinessUnit());
        response.setRstatus(gtFedSupplyClass.getRStatus());
        response.setRevisedBy(gtFedSupplyClass.getRevisedBy());
        response.setDateRevised(gtFedSupplyClass.getDateRevised());

        return response;
    }

    public GtFedSupplyClassResponseDTO deleteFederalSupplyClassification(GtFedSupplyClassRequestDTO req) throws Exception {
        GtFedSupplyClassResponseDTO response = new GtFedSupplyClassResponseDTO();

        if ("A".equals(req.getRstatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtFedSupplyClass.class,
                    "fedSupplyClass",
                    req.getFedSupplyClass(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtFedSupplyClass gtFedSupplyClass = codeMaintenanceUtilDAO.querySingleCode(
                GtFedSupplyClass.class,
                "fedSupplyClass",
                req.getFedSupplyClass(),
                req.getBusinessUnit()
        );

        if (gtFedSupplyClass != null) {
            gtFedSupplyClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtFedSupplyClass.setRevisedBy(userInfo.getLoginId());
            gtFedSupplyClass.setRStatus(req.getRstatus());
            gtFedSupplyClassDAO.saveOrUpdateFederalSupplyClassification(gtFedSupplyClass, req.isIsNew());
        }
        return response;
    }

    public GtFedSupplyCodeResponseListDTO getFederalSupplyCode(GtFedSupplyCodeRequestDTO req) {
        GtFedSupplyCodeResponseListDTO response = new GtFedSupplyCodeResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtFedSupplyCode> fedsupplycode = gtFedSupplyCodeDAO.getFederalSupplyCode(businessUnits, req);
        List<GtFedSupplyCodeResponseDTO> fedsupplycodeList = new ArrayList<GtFedSupplyCodeResponseDTO>();
        for (GtFedSupplyCode fcc : fedsupplycode) {
            GtFedSupplyCodeResponseDTO gtFedSupplyCodeResponseDTO = new GtFedSupplyCodeResponseDTO();
            gtFedSupplyCodeResponseDTO.setFedSupplyCode(fcc.getFedSupplyCode());
            gtFedSupplyCodeResponseDTO.setFedSupplyCodeDesc(fcc.getFedSupplyCodeDesc());
            gtFedSupplyCodeResponseDTO.setBusinessUnit(fcc.getBusinessUnit());
            gtFedSupplyCodeResponseDTO.setStatus(fcc.getRStatus());
            GtFedSupplyCodeExt ext = gtFedSupplyCodeDAO.getFederalSupplyCodeExt(fcc.getFedSupplyCode(), fcc.getBusinessUnit());
            if (ext != null) {
                gtFedSupplyCodeResponseDTO.setDateRevised(ext.getDateRevised());
                gtFedSupplyCodeResponseDTO.setRevisedBy(ext.getRevisedBy());
            }
            fedsupplycodeList.add(gtFedSupplyCodeResponseDTO);
        }
        response.setGtFedSupplyCodeList(fedsupplycodeList);
        return response;
    }

    public GtFedSupplyCodeResponseDTO saveOrUpdateFederalSupplyCode(GtFedSupplyCodeRequestDTO req) throws Exception {
        GtFedSupplyCodeResponseDTO response = new GtFedSupplyCodeResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtFedSupplyCode.class,
                    "fedSupplyCode",
                    req.getFedSupplyCode(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtFedSupplyCode gtFedSupplyCode;
        if (req.isIsNew()) {
            gtFedSupplyCode = new GtFedSupplyCode(0, req.getFedSupplyCode(), req.getFedSupplyCodeDesc(), req.getBusinessUnit(), req.getStatus());
            gtFedSupplyCodeDAO.saveOrUpdateFederalSupplyCode(gtFedSupplyCode, req.isIsNew());
        } else {
            gtFedSupplyCode = codeMaintenanceUtilDAO.querySingleCode(
                    GtFedSupplyCode.class,
                    "fedSupplyCode",
                    req.getFedSupplyCode(),
                    req.getBusinessUnit()
            );
            gtFedSupplyCode.setFedSupplyCodeDesc(req.getFedSupplyCodeDesc());
            gtFedSupplyCodeDAO.saveOrUpdateFederalSupplyCode(gtFedSupplyCode, req.isIsNew());
        }

        GtFedSupplyCodeExt ext = new GtFedSupplyCodeExt(req.getFedSupplyCode(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), req.getBusinessUnit());
        gtFedSupplyCodeDAO.saveOrUpdate(ext);
        response.setDateRevised(ext.getDateRevised());
        response.setRevisedBy(ext.getRevisedBy());
        response.setFedSupplyCode(gtFedSupplyCode.getFedSupplyCode());
        response.setFedSupplyCodeDesc(gtFedSupplyCode.getFedSupplyCodeDesc());
        response.setBusinessUnit(gtFedSupplyCode.getBusinessUnit());
        /* response.setRStatus(gtFedSupplyClass.getRStatus()); */
        return response;
    }

    public GtFedSupplyCodeResponseDTO deleteFederalSupplyCode(GtFedSupplyCodeRequestDTO req) throws Exception {
        GtFedSupplyCodeResponseDTO response = new GtFedSupplyCodeResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtFedSupplyCode.class,
                    "fedSupplyCode",
                    req.getFedSupplyCode(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtFedSupplyCode gtFedSupplyCode = codeMaintenanceUtilDAO.querySingleCode(
                GtFedSupplyCode.class,
                "fedSupplyCode",
                req.getFedSupplyCode(),
                req.getBusinessUnit()
        );

        if (gtFedSupplyCode != null) {
            gtFedSupplyCode.setRStatus(req.getStatus());
            gtFedSupplyCodeDAO.saveOrUpdateFederalSupplyCode(gtFedSupplyCode, req.isIsNew());
            GtFedSupplyCodeExt ext = new GtFedSupplyCodeExt(gtFedSupplyCode.getFedSupplyCode(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), gtFedSupplyCode.getBusinessUnit());
            gtFedSupplyCodeDAO.saveOrUpdate(ext);
        }
        return response;
    }

    public GtIndustrialSecClassResponseListDTO getIndustrialSecurityClassification(GtIndustrialSecClassRequestDTO req) {
        GtIndustrialSecClassResponseListDTO response = new GtIndustrialSecClassResponseListDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GtIndustrialSecClass> industrialsecclass = gtIndustrialSecClassDAO.getIndustrialSecurityClassification(businessUnits, req);
        List<GtIndustrialSecClassResponseDTO> industrialsecclassList = new ArrayList<GtIndustrialSecClassResponseDTO>();
        for (GtIndustrialSecClass isc : industrialsecclass) {
            GtIndustrialSecClassResponseDTO gtIndustrialSecClassResponseDTO = new GtIndustrialSecClassResponseDTO();

            gtIndustrialSecClassResponseDTO.setIndustrialSecClass(isc.getIndustrialSecClass());
            gtIndustrialSecClassResponseDTO.setIndustrialSecClassDesc(isc.getIndustrialSecClassDesc());
            gtIndustrialSecClassResponseDTO.setBusinessUnit(isc.getBusinessUnit());
            gtIndustrialSecClassResponseDTO.setStatus(isc.getRStatus());
            gtIndustrialSecClassResponseDTO.setDateRevised(isc.getDateRevised());
            gtIndustrialSecClassResponseDTO.setRevisedBy(isc.getRevisedBy());
            industrialsecclassList.add(gtIndustrialSecClassResponseDTO);
        }
        response.setGtIndustrialSecClassList(industrialsecclassList);
        return response;
    }

    public GtIndustrialSecClassResponseDTO saveOrUpdateIndustrialSecurityClassification(GtIndustrialSecClassRequestDTO req) throws Exception {
        GtIndustrialSecClassResponseDTO response = new GtIndustrialSecClassResponseDTO();

        if (req.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtIndustrialSecClass.class,
                    "industrialSecClass",
                    req.getIndustrialSecClass(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtIndustrialSecClass gtIndustrialSecClass;
        if (req.isIsNew()) {
            gtIndustrialSecClass = new GtIndustrialSecClass(0, req.getIndustrialSecClass(), req.getIndustrialSecClassDesc(), req.getBusinessUnit(), req.getStatus());
            gtIndustrialSecClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtIndustrialSecClass.setRevisedBy(userInfo.getLoginId());
            gtIndustrialSecClassDAO.saveOrUpdateIndustrialSecurityClassification(gtIndustrialSecClass, req.isIsNew());
        } else {
            gtIndustrialSecClass = codeMaintenanceUtilDAO.querySingleCode(
                    GtIndustrialSecClass.class,
                    "industrialSecClass",
                    req.getIndustrialSecClass(),
                    req.getBusinessUnit()
            );
            gtIndustrialSecClass.setIndustrialSecClassDesc(req.getIndustrialSecClassDesc());
            gtIndustrialSecClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtIndustrialSecClass.setRevisedBy(userInfo.getLoginId());
            gtIndustrialSecClassDAO.saveOrUpdateIndustrialSecurityClassification(gtIndustrialSecClass, req.isIsNew());
        }
        response.setIndustrialSecClass(gtIndustrialSecClass.getIndustrialSecClass());
        response.setIndustrialSecClassDesc(gtIndustrialSecClass.getIndustrialSecClassDesc());
        response.setBusinessUnit(gtIndustrialSecClass.getBusinessUnit());
        response.setStatus(gtIndustrialSecClass.getRStatus());
        response.setDateRevised(gtIndustrialSecClass.getDateRevised());
        response.setRevisedBy(gtIndustrialSecClass.getRevisedBy());

        return response;
    }

    public GtIndustrialSecClassResponseDTO deleteIndustrialSecurityClassification(GtIndustrialSecClassRequestDTO req) throws Exception {
        GtIndustrialSecClassResponseDTO response = new GtIndustrialSecClassResponseDTO();

        if ("A".equals(req.getStatus())) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtIndustrialSecClass.class,
                    "industrialSecClass",
                    req.getIndustrialSecClass(),
                    req.getBusinessUnit(),
                    false,
                    true
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GtIndustrialSecClass gtIndustrialSecClass = codeMaintenanceUtilDAO.querySingleCode(
                GtIndustrialSecClass.class,
                "industrialSecClass",
                req.getIndustrialSecClass(),
                req.getBusinessUnit()
        );

        if (gtIndustrialSecClass != null) {
            gtIndustrialSecClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gtIndustrialSecClass.setRevisedBy(userInfo.getLoginId());
            gtIndustrialSecClass.setRStatus(req.getStatus());
            gtIndustrialSecClassDAO.saveOrUpdateIndustrialSecurityClassification(gtIndustrialSecClass, req.isIsNew());

        }
        return response;
    }

    public GtCommCritResponseDTO getCommonCalibration(GtCommCritRequestDTO req) {
        GtCommCritResponseDTO response = new GtCommCritResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCommCrit> commcritList = gtCommCritDAO.getCommonCalibration(businessUnits, req);

        if(commcritList != null && !commcritList.isEmpty()) {
            response.setGtCommCritList(commcritList);
        }
        else if(!isNullorEmpty(req.getCritCode()) && "T".equals(req.getGetInactiveRecord())) {
            GtCommCritHist critHist = gtCommCritDAO.getCommonCalibrationHistWithMaxRev(businessUnits, req.getCritCode());
            if(critHist != null) {
                response.setGtCommCritHistList(List.of(critHist));
            }
        }

        return response;
    }

    public GtCommCritResponseDTO saveOrUpdateCommonCalibration(GtCommCritRequestDTO req) throws Exception {
        GtCommCritResponseDTO response = new GtCommCritResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtCommCrit gtCommCrit = null;
        gtCommCrit = gtCommCritDAO.getCommonCalibration(req.getCritCode(), businessUnits);
        GtCommCrit newGtCommCrit = new GtCommCrit();
        if (req.isIsNew() || req.getIsReactivating()) {
            if (!isNull(gtCommCrit)) {
                response.setMessage("DUPLICATE_COMM_CRIT_CODE");
                return response;
            }
        } else if (!isNull(gtCommCrit)) {
            BeanUtils.copyProperties(gtCommCrit, newGtCommCrit);
        } else {
            response.setMessage("CRITERIA_RECORD_NOT_FOUND");
            return response;
        }

        String[] excluded = {"gtCommCritPk", "businessUnit", "whoModified"};
        copyProperties(req, newGtCommCrit, excluded);
        if (req.isIsNew()) {
            newGtCommCrit.setBusinessUnit(req.getBusinessUnit());
        }
        if(req.getIsReactivating()) {
            GtCommCritHist hist = gtCommCritDAO.getCommonCalibrationHistWithMaxRev(businessUnits, req.getCritCode());
            newGtCommCrit.setBusinessUnit(req.getBusinessUnit());
            newGtCommCrit.setCritRev(hist.getCritRev() + 1);
        }
        else {
            newGtCommCrit.setCritRev(newGtCommCrit.getCritRev() + 1);
        }

        newGtCommCrit.setCritDate(dateUtils.getCurrentUTCDate());
        newGtCommCrit.setWhoModified(userInfo.getLoginId());

        if ("T".equals(req.getIsInstTextRevised())) {
            newGtCommCrit.setInstMtsn(memoService.saveMemo("GT", newGtCommCrit.getBusinessUnit(), req.getInstText(), newGtCommCrit.getInstMtsn()));
        }
        long memoHistMtsn = memoService.saveMemoHist("GT", req.getBusinessUnit(), req.getInstText());

        gtCommCritDAO.saveOrUpdateCommonCalibration(newGtCommCrit, req.isIsNew() || req.getIsReactivating(), req.getRequiredToolsList(), memoHistMtsn);

        gtCommCrit = gtCommCritDAO.getCommonCalibration(req.getCritCode(), businessUnits);
        response.setCommCrit(gtCommCrit);
        return response;
    }

    public GtCalCriteriaSpecificCalibrationResponseDTO getSpecificCalibration(GtCalCriteriaSpecificCalibrationRequestDTO req) {

        GtCalCriteriaSpecificCalibrationResponseDTO responseList = new GtCalCriteriaSpecificCalibrationResponseDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCalCriteria> gtCalCriteria = gtCalCriteriaSpecificDAO.getSpecificCalibration(businessUnits, req);
        List<GtCalCriteria> gtCalCriteriaList = new ArrayList<GtCalCriteria>();
        for (GtCalCriteria gtcal : gtCalCriteria) {
            GtCalCriteria response = new GtCalCriteria();
            copyProperties(gtcal, response);
            gtCalCriteriaList.add(response);

        }
        responseList.setGtCalCriteriaList(gtCalCriteriaList);
        return responseList;

    }

    public GtCalCriteriaSpecificCalibrationResponseDTO saveorUpdateSpecificCalibration(GtCalCriteriaSpecificCalibrationRequestDTO req) throws Exception {
        GtCalCriteriaSpecificCalibrationResponseDTO response = new GtCalCriteriaSpecificCalibrationResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtCalCriteria gtCalCriteria = null;
        if ("DFLT".equals(req.getCritCode())) {
            businessUnits.clear();
            businessUnits.add(req.getBusinessUnit());
        }
        gtCalCriteria = gtCalCriteriaSpecificDAO.getSpecificCalibrationByCritCode(businessUnits, req.getCritCode(), req.getToolNum());
        GtCalCriteria newgtCalCriteria = new GtCalCriteria();
        if (req.isIsNew()) {
            if (!isNull(gtCalCriteria)) {
                response.setMessage("DUPLICATE_COMM_CRIT_CODE");
                return response;
            }
            GtCalCriteriahst critHist = gtCalCriteriaSpecificDAO.getSpecCalibrationHist(businessUnits, req.getCritCode(), req.getToolNum());
            if (!isNull(critHist) && isNullorEmpty(req.getUseHist())) {
                response.setMessage("DEACTIVE_RI_SPEC_CRIT_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            } else if (!isNull(critHist) && !isNullorEmpty(req.getUseHist()) && ("T").equals(req.getUseHist())) {
                String[] excluded = {"gtCalCriteriaPk"};
                copyProperties(critHist, req, excluded);
            }
        } else if (!isNull(gtCalCriteria)) {
            BeanUtils.copyProperties(gtCalCriteria, newgtCalCriteria);
        } else {
            response.setMessage("CRITERIA_RECORD_NOT_FOUND");
            return response;
        }
        String[] excluded = {"gtCalCriteriaPk", "businessUnit", "whoModified"};
        copyProperties(req, newgtCalCriteria, excluded);
        if (req.isIsNew()) {
            newgtCalCriteria.setBusinessUnit(req.getBusinessUnit());
        }
        newgtCalCriteria.setCritRev(newgtCalCriteria.getCritRev() + 1);
        newgtCalCriteria.setCritDate(dateUtils.getCurrentUTCDate());
        newgtCalCriteria.setWhoModified(userInfo.getLoginId());
        if ("T".equals(req.getIsInstTextRevised())) {
            newgtCalCriteria.setInstMtsn(memoService.saveMemo("GT",
                    req.getBusinessUnit(), req.getInstText(),
                    newgtCalCriteria.getInstMtsn()));
        }
        long memoHistMtsn = memoService.saveMemoHist("GT", req.getBusinessUnit(), req.getInstText());
        gtCalCriteriaSpecificDAO.saveOrUpdate(newgtCalCriteria, req.isIsNew(), req.getRequiredToolsList(), memoHistMtsn);

        // Bug Fix 2581788: Return history record instead of current record to ensure INST_MTSN points to GT_MEMO_HIST
        // This matches the client's useHistory="T" parameter that queries GT_MEMO_HIST for instruction text
        GtCalCriteriahst gtCalCriteriaHst = gtCalCriteriaSpecificDAO.getSpecCalibrationHistHighestRevision(businessUnits, newgtCalCriteria.getCritSn());

        // Convert history record to GtCalCriteria for response
        gtCalCriteria = new GtCalCriteria();
        String[] excludedPropertiesForResponse = {"gtCalCriteriahstPk"};
        BeanUtils.copyProperties(gtCalCriteriaHst, gtCalCriteria, excludedPropertiesForResponse);

        response.setGtCalCriteria(gtCalCriteria);
        return response;
    }

    public GtToolFamilyResponseListDTO getGtToolFamily(GtToolFamilyRequestDTO req) {
        GtToolFamilyResponseListDTO response = new GtToolFamilyResponseListDTO();
        List<String> businessUnits;

        if ("F".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        }

        List<GtToolFamily> gtToolFamily = gtToolFamilyDAO.getGtToolFamily(businessUnits, req);
        List<GtToolFamilyResponseDTO> gtToolFamilytList = new ArrayList<GtToolFamilyResponseDTO>();
        for (GtToolFamily gtToolFam : gtToolFamily) {
            GtToolFamilyResponseDTO gtToolFamilyResponseDTO = new GtToolFamilyResponseDTO();

            gtToolFamilyResponseDTO.setToolFamily(gtToolFam.getToolFamily());
            gtToolFamilyResponseDTO.setRStatus(gtToolFam.getRStatus());
            gtToolFamilyResponseDTO.setBusinessUnit(gtToolFam.getBusinessUnit());
            gtToolFamilyResponseDTO.setToolFamilyDesc(gtToolFam.getToolFamilyDesc());
            gtToolFamilyResponseDTO.setRevision(gtToolFam.getRevision());
            gtToolFamilyResponseDTO.setGtGoodCal(gtToolFam.getGtGoodCal());
            gtToolFamilyResponseDTO.setGtBadCal(gtToolFam.getGtBadCal());
            gtToolFamilyResponseDTO.setPrcntGoodFreq(gtToolFam.getPrcntGoodFreq());
            gtToolFamilyResponseDTO.setPrcntBadFreq(gtToolFam.getPrcntBadFreq());
            gtToolFamilyResponseDTO.setMinFreq(gtToolFam.getMinFreq());
            gtToolFamilyResponseDTO.setMaxFreq(gtToolFam.getMaxFreq());
            gtToolFamilyResponseDTO.setDateModified(gtToolFam.getDateModified());
            gtToolFamilyResponseDTO.setWhoModified(gtToolFam.getWhoModified());
            gtToolFamilyResponseDTO.setActivateFreqAdj(gtToolFam.getActivateFreqAdj());
            gtToolFamilyResponseDTO.setReqCalAdjustment(gtToolFam.getReqCalAdjustment());
            gtToolFamilyResponseDTO.setGtCronRunDate(gtToolFam.getGtCronRunDate());

            gtToolFamilytList.add(gtToolFamilyResponseDTO);
        }
        response.setGtToolFamilyResponseList(gtToolFamilytList);
        return response;
    }

    public GtToolFamilyResponseDTO saveOrUpdateGtToolFamily(GtToolFamilyRequestDTO req) throws Exception {

        GtToolFamilyResponseDTO response = new GtToolFamilyResponseDTO();
        List<String> busineesUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GtToolFamily> gtToolFamilyList = gtToolFamilyDAO.getDuplicateGtToolFamilyList(req.getToolFamily(), busineesUnits);
        if (!gtToolFamilyList.isEmpty() && req.isIsNew()) {
            response.setMessage("DUPLICATE_ASSET_FAMILY");
        } else {
            GtToolFamily gtToolFamily;
            if (req.isIsNew()) {
                gtToolFamily = new GtToolFamily();
                copyProperties(req, gtToolFamily);
                gtToolFamily.setRStatus("A");
                gtToolFamily.setDateModified(dateUtils.getCurrentUTCDate());
                gtToolFamilyDAO.saveOrUpdateGtToolFamily(gtToolFamily, req.isIsNew());
            } else {
                gtToolFamily = gtToolFamilyDAO.getDuplicateGtToolFamily(req.getToolFamily(), req.getBusinessUnit());
                gtToolFamily.setActivateFreqAdj(req.getActivateFreqAdj());
                gtToolFamily.setRevision(req.getRevision());
                gtToolFamily.setGtBadCal(req.getGtBadCal());
                gtToolFamily.setGtGoodCal(req.getGtGoodCal());
                gtToolFamily.setMaxFreq(req.getMaxFreq());
                gtToolFamily.setMinFreq(req.getMinFreq());
                gtToolFamily.setPrcntBadFreq(req.getPrcntBadFreq());
                gtToolFamily.setPrcntGoodFreq(req.getPrcntGoodFreq());
                gtToolFamily.setToolFamilyDesc(req.getToolFamilyDesc());
                gtToolFamily.setReqCalAdjustment(req.getReqCalAdjustment());
                gtToolFamily.setDateModified(dateUtils.getCurrentUTCDate());
                gtToolFamilyDAO.saveOrUpdateGtToolFamily(gtToolFamily, req.isIsNew());
            }

            copyProperties(req, response);
            response.setDateModified(gtToolFamily.getDateModified());
        }

        return response;
    }

    public GtToolFamilyResponseDTO deleteGtToolFamily(GtToolFamilyRequestDTO req) throws Exception {
        GtToolFamilyResponseDTO response = new GtToolFamilyResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtToolFamily gtToolFamily = null;

        if (req.getRStatus().equals("I")) {
            gtToolFamily = gtToolFamilyDAO.getGtToolFamily(req.getToolFamily(), "I", businessUnits);
            gtToolFamily.setRStatus("A");

        } else if (req.getRStatus().equals("A")) {
            long associationCount = gtMasterDAO.getGtMasterAssociatedWithToolFamily(req.getToolFamily());
            if (associationCount > 0) {
                response.setMessage("CANNOT_DELETE_ASSET_FAMILY");
                return response;
            } else {
                gtToolFamily = gtToolFamilyDAO.getGtToolFamily(req.getToolFamily(), "A", businessUnits);
                gtToolFamily.setRStatus("I");
            }
        }
        if (gtToolFamily != null) {
            gtToolFamilyDAO.saveOrUpdateGtToolFamily(gtToolFamily, req.isIsNew());
        }
        return response;
    }

    public GtCommToCritResponseListDTO getCommonRelation(GtCommToCritRequestDTO req) {

        GtCommToCritResponseListDTO response = new GtCommToCritResponseListDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCommToCrit> gtCommToCrit = gtCommToCritDAO.getCommonRelation(businessUnits, req);
        List<GtCommToCritResponseDTO> commToCritList = new ArrayList<GtCommToCritResponseDTO>();

        for (GtCommToCrit toCrit : gtCommToCrit) {

            GtCommToCritResponseDTO gtCommToCritResponseDTO = new GtCommToCritResponseDTO();
            GtCommCrit comCrit = gtCommCritDAO.getCommonCalibration(toCrit.getCritCode(), businessUnits);
            gtCommToCritResponseDTO.setCritCode(toCrit.getCritCode());
            gtCommToCritResponseDTO.setCritCodeOrder(toCrit.getCritCodeOrder());
            gtCommToCritResponseDTO.setGtCommToCritPk(toCrit.getGtCommToCritPk());
            if (comCrit != null) {
                gtCommToCritResponseDTO.setCritCodeDesc(comCrit.getCritDesc());
                gtCommToCritResponseDTO.setOrigBusinessUnit(comCrit.getBusinessUnit());
            }
            gtCommToCritResponseDTO.setCommRefNum(toCrit.getCommRefNum());
            gtCommToCritResponseDTO.setBusinessUnit(toCrit.getBusinessUnit());

            commToCritList.add(gtCommToCritResponseDTO);
        }

        response.setGtCommToCritList(commToCritList);
        return response;
    }

    public GtCommToCritResponseListDTO saveAndUpdateProceduretoCommonRelation(GtCommToCritRequestListDTO req) throws Exception {
        GtCommToCritResponseListDTO response = new GtCommToCritResponseListDTO();
//        GtCommToCritResponseDTO responseDTO = new GtCommToCritResponseDTO();
//        List<GtCommToCritResponseDTO> commToCritList = new ArrayList<GtCommToCritResponseDTO>();
        GtCommToCrit gtCommToCrit = null;
        String commRefNum = req.getCommRefNum();
        for (GtCommToCritRequestDTO gtCommToCritRequest : req.getGtCommtoCritRequest()) {
//            List<GtCommToCritResponseDTO> gProjectList = new ArrayList<GtCommToCritResponseDTO>();
            List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(gtCommToCritRequest.getBusinessUnit());

            GtCommCrit comCrit = gtCommCritDAO.getCommonCalibration(gtCommToCritRequest.getCritCode(), businessUnits);
            if (comCrit == null) {
                response.setMessage("ENTER_A_VALID_CRITERIA_CODE");
                return response;
            }
            gtCommToCritRequest.setCritCodeDesc(comCrit.getCritDesc());
            gtCommToCritRequest.setOrigBusinessUnit(comCrit.getBusinessUnit());
            if (gtCommToCritRequest.isIsNew()) {
                gtCommToCrit = new GtCommToCrit(0, commRefNum, gtCommToCritRequest.getCritCode(), gtCommToCritRequest.getCritCodeOrder(),
                        gtCommToCritRequest.getBusinessUnit(), gtCommToCritRequest.getOrigBusinessUnit());
                gtCommToCritDAO.saveOrUpdateCommonRelation(gtCommToCrit, gtCommToCritRequest.isIsNew());
            } else if (gtCommToCritRequest.isIsDeleting()) {
                gtCommToCrit = new GtCommToCrit(gtCommToCritRequest.getGtCommToCritPk(), commRefNum, gtCommToCritRequest.getCritCode(),
                        gtCommToCritRequest.getCritCodeOrder(), gtCommToCritRequest.getBusinessUnit(), gtCommToCritRequest.getOrigBusinessUnit());
                gtCommCritDAO.deleteObject(gtCommToCrit);
            } else {
                // PropertyHelper.copyProperties(gtCommToCritRequest, gtCommToCrit);
//                    gtCommToCrit.setCommRefNum(commRefNum);
//                    gtCommToCrit.setCritCode(gtCommToCritRequest.getCritCode());
//                    gtCommToCrit.setCritCodeOrder(gtCommToCritRequest.getCritCodeOrder());
//                    gtCommToCrit.setBusinessUnit(gtCommToCritRequest.getBusinessUnit());
                gtCommToCrit = new GtCommToCrit(gtCommToCritRequest.getGtCommToCritPk(), commRefNum, gtCommToCritRequest.getCritCode(),
                        gtCommToCritRequest.getCritCodeOrder(), gtCommToCritRequest.getBusinessUnit(), gtCommToCritRequest.getOrigBusinessUnit());
                gtCommToCritDAO.saveOrUpdateCommonRelation(gtCommToCrit, gtCommToCritRequest.isIsNew());
            }
            copyProperties(req, response);
            /* responseDTO.setCommRefNum(commRefNum);
             * responseDTO.setCritCode(gtCommToCrit.getCritCode());
             * responseDTO.setBusinessUnit(gtCommToCrit.getBusinessUnit());
             *
             * gProjectList.add(responseDTO);
             * response.setGtCommToCritList(gProjectList); */
        }

        return response;
    }

    public GtCalCriteriahstResponseListDTO getGtCalCriteriahst(GtCalCriteriahstRequestDTO req) {

        GtCalCriteriahstResponseListDTO responseList = new GtCalCriteriahstResponseListDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCalCriteriahst> gtCalCriteriahst = gtCalCriteriahstDAO.getGtCalCriteriahst(businessUnits, req);
        List<GtCalCriteriahstResponseDTO> gtCalCriteriaHstList = new ArrayList<GtCalCriteriahstResponseDTO>();
        for (GtCalCriteriahst gtcal : gtCalCriteriahst) {
            GtCalCriteriahstResponseDTO response = new GtCalCriteriahstResponseDTO();
            copyProperties(gtcal, response);
            gtCalCriteriaHstList.add(response);

        }
        responseList.setGtCalCriteriahst(gtCalCriteriaHstList);
        return responseList;

    }

    public GtCalCriteriahstResponseDTO saveorUpdateGtCalCriteriahst(GtCalCriteriahstRequestDTO req) throws Exception {
        GtCalCriteriahstResponseDTO responseDTO = new GtCalCriteriahstResponseDTO();
        GtCalCriteriahst gtCalCriteriahst = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtCalCriteriahst = gtCalCriteriahstDAO.getGtCalCriteriahst(businessUnits, req.getCritCode());
        if (gtCalCriteriahst != null && req.isIsNew()) {
            responseDTO.setMessage("DUPLICATE_GT_CAL_CRITERIA");
        } else {
            if (req.isIsNew()) {

                gtCalCriteriahst = new GtCalCriteriahst(0, req.getCritSn(), req.getToolNum(), req.getCritCode(), req.getCritRev(), req.getCritDesc(), req.getMeasurementReq(), req.getAlwNumValues(), req.getCritDate(), req.getWhoModified(), req.getSpecMin(), req.getSpecMax(), req.getTarget(), req.getNewArticle(), req.getCalArticle(), req.getInstMtsn(),
                        req.getCritCodeOrder(), req.getSkillLevel(), req.getClassification(), req.getAttachmentGrp(), req.getBusinessUnit(), req.getPassFailRequired(), req.getUnits2(), req.getAppliesToPmNewArticle(), req.getAppliesToPmMonthly(),
                        req.getAppliesToPmQuarterly(), req.getAppliesToPmSemiAnnual(), req.getAppliesToPmAnnual(), req.getAttachmentGrp(), req.getAppliesToPmWeekly(), req.getNegativeTolerance(), req.getBilateralTolerance(), req.getPositiveTolerance(), req.getMeasurementType(), req.getToleranceType(), req.getPreloadQtyType(), req.getNumberRowsPerPiece(), req.getAttachmentGrpViewable(), req.getGdtPrimary(), req.getGdtDescription(), req.getToolNumbersRequired(), req.getMinimumNumberToolsRequired(), req.getComponentPartNumber(), req.getAllowAttributeSpecs(), req.getAppliesToPmUses(), req.getAppliesToPmIntervals(), 0L, 0L);

                gtCalCriteriahstDAO.saveOrUpdate(gtCalCriteriahst, req.isIsNew());
            } else {
                copyProperties(req, gtCalCriteriahst);

                gtCalCriteriahstDAO.saveOrUpdate(gtCalCriteriahst, req.isIsNew());
            }
            copyProperties(gtCalCriteriahst, responseDTO);

        }
        return responseDTO;

    }

    public GtTypeResponseDTO getGtType(GtTypeRequestDTO req) {
        GtTypeResponseDTO response = new GtTypeResponseDTO();
        List<String> businessUnits;

        if ("F".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        }

        if (req.isCurrentBUOnly()) {
            businessUnits = Arrays.asList(req.getBusinessUnit());
        }
        List<GtType> gtType = gtTypeDAO.getGtType(businessUnits, req);
        List<GtType> gtTypeList = new ArrayList<GtType>();

        for (GtType gtTy : gtType) {
            GtType newgtType = new GtType();

            copyProperties(gtTy, newgtType);
            gtTypeList.add(newgtType);

        }

        for (GtType gtTypes : gtTypeList) {
            if (gtTypes.getGtTypeExt() == null) {
                GtTypeExt gtTypeExt = new GtTypeExt();
                gtTypeExt.setNotiTempltEscalation("Default GT Escalation Template");
                gtTypeExt.setNotiTempltWarnUser("Default GT Notification Template");
                gtTypes.setGtTypeExt(gtTypeExt);
            } else {
                gtTypes.getGtTypeExt().setGtType(null);
            }
        }

        response.setGtTypeList(gtTypeList);

        return response;
    }

    public GtTypeResponseDTO getGtTypeHist(GtTypeRequestDTO req) {
        GtTypeResponseDTO response = new GtTypeResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GtTypeHist> gtTypeHist = gtTypeHistDAO.getGtTypeHist(businessUnits, req);
        List<GtTypeHist> gtTypeHistList = new ArrayList<GtTypeHist>();

        for (GtTypeHist typeHist : gtTypeHist) {
            GtTypeHist newgtTypeHist = new GtTypeHist();

            copyProperties(typeHist, newgtTypeHist);
            gtTypeHistList.add(newgtTypeHist);

        }

        for (GtTypeHist gtTypesHist : gtTypeHistList) {
            if (gtTypesHist.getGtTypeExt() == null) {
                GtTypeExtHist gtTypeExtHist = new GtTypeExtHist();
                gtTypeExtHist.setNotiTempltEscalation("Default GT Escalation Template");
                gtTypeExtHist.setNotiTempltWarnUser("Default GT Notification Template");
                gtTypesHist.setGtTypeExt(gtTypeExtHist);
            } else {
                gtTypesHist.getGtTypeExt().setGtTypeHist(null);
            }
        }

        response.setGtTypeHistList(gtTypeHistList);

        return response;
    }

    public GtTypeResponseDTO saveOrUpdateGtType(GtTypeRequestDTO req) throws Exception {
        GtTypeResponseDTO response = new GtTypeResponseDTO();
        GtType gtType = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtType = gtTypeDAO.getGtType(req.getGtype(), req.getBusinessUnit(), businessUnits);
        if (!isNull(gtType) && req.isIsNew()) {
            response.setMessage("DUPLICATE_GT_TYPE");
            return response;
        }
        GtType newgtType = new GtType();
        if (req.isIsNew()) {
            if (req.isUseHistory() == null) {
                List<GtTypeHist> history = gtTypeDAO.getGtTypeHistList(req.getGtype(), businessUnits);
                if (history != null && history.size() > 0 && isNull(gtType)) {
                    response.setMessage("DUPLICATE_GT_TYPE_USE_HISTORY");
                    return response;
                }
                BeanUtils.copyProperties(req, newgtType);
            } else {
                List<GtTypeHist> history = gtTypeDAO.getGtTypeHistList(req.getGtype(), businessUnits);
                if (history != null && history.size() > 0 && isNull(gtType)) {
                    //copyProperties(history.get(0), gtType);
                    String[] excluded = {"gtTypePk"};
                    gtType = new GtType();
                    GtTypeHist gtTypeHist = history.get(0);
                    gtType.setGtTypeExt(new GtTypeExt());
                    BeanUtils.copyProperties(gtTypeHist, gtType, excluded);
                    BeanUtils.copyProperties(gtTypeHist.getGtTypeExt(), gtType.getGtTypeExt(), excluded);
                }
                if (!req.isUseHistory()) {
                    BeanUtils.copyProperties(req, newgtType);
                    newgtType.setTypeRev(gtType.getTypeRev() + 1);
                } else {
                    BeanUtils.copyProperties(gtType, newgtType);
                    newgtType.setTypeRev(newgtType.getTypeRev() + 1);
                }
            }
        } else if (!isNull(gtType)) {
            BeanUtils.copyProperties(req, newgtType);
            newgtType.setTypeRev(newgtType.getTypeRev() + 1);
        } else {
            response.setMessage("GT_TYPE_NOT_FOUND");
            return response;
        }
//        if(!req.isUseHistory()) {
//            String[] excluded = {"gtTypePk", "businessUnit", "typeRev", "whoModified"};
//            PropertyHelper.copyProperties(req, newgtType, excluded);
//        }

        newgtType.setRevDate(dateUtils.getCurrentUTCDate());
        newgtType.setWhoModified(userInfo.getLoginId());
        if (req.isCommentsTextEdited() && (req.isUseHistory() == null || !req.isUseHistory())) {
            newgtType.setCommentsMtsn(memoService.saveMemo("GT",
                    newgtType.getBusinessUnit(), req.getCommentsText(),
                    newgtType.getCommentsMtsn()));
        }
        if (req.isCertReportTextEdited() && (req.isUseHistory() == null || !req.isUseHistory())) {
            newgtType.setCertReportMtsn(memoService.saveMemo("GT",
                    newgtType.getBusinessUnit(), req.getCertReportText(),
                    newgtType.getCertReportMtsn()));
        }
        if (isNullorEmpty(newgtType.getPromptPasswd())) {
            newgtType.setPromptPasswd("F");
        }
        if(isNullorEmpty(newgtType.getLockWarehouse())){
            newgtType.setLockWarehouse("F");
        }
        if(isNullorEmpty(newgtType.getWarehouseValidate())){
            newgtType.setWarehouseValidate("O");
        }
        newgtType.getGtTypeExt().setGtType(newgtType);
        newgtType.getGtTypeExt().setBusinessUnit(newgtType.getBusinessUnit());
        newgtType.getGtTypeExt().setGtype(newgtType.getGtype());
        newgtType.getGtTypeExt().setTypeRev(newgtType.getTypeRev());
        gtTypeDAO.saveOrUpdateGtType(newgtType, req.isIsNew());
        gtType = gtTypeDAO.getGtType(req.getGtype(), req.getBusinessUnit(), businessUnits);
        response.setGtType(gtType);
        return response;
    }

    public BaseDTO deleteGtTypeRecord(GtTypeRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GtMaster> gtMaster = gtMasterDAO.getGtMasterByGType(request.getGtype(), request.getBusinessUnit());
        if (gtMaster.isEmpty()){
            GtType gtType = gtTypeDAO.getGtType(request.getGtype(), request.getBusinessUnit(), businessUnits);
            gtTypeDAO.deleteObjects(Arrays.asList(gtType.getGtTypeExt(), gtType));
            deleteGtTypeRelations(request.getGtype(), request.getBusinessUnit());
        } else {
            response.setMessage("CANNOT_DELETE_GT_TYPE");
        }
        return response;
    }

    public GtCommCritHistResponseListDTO getCommonCalibrationHist(GtCommCritHistRequestDTO req) {
        GtCommCritHistResponseListDTO response = new GtCommCritHistResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCommCritHist> commCritHist = gtCommCritHistDAO.getCommonCalibrationHist(businessUnits, req);
        List<GtCommCritHistResponseDTO> commcritHistList = new ArrayList<GtCommCritHistResponseDTO>();
        for (GtCommCritHist ccH : commCritHist) {
            GtCommCritHistResponseDTO gtCommCritHistResponseDTO = new GtCommCritHistResponseDTO();

            copyProperties(ccH, gtCommCritHistResponseDTO);

            commcritHistList.add(gtCommCritHistResponseDTO);
        }
        response.setGtCommCritHistResponseList(commcritHistList);
        return response;
    }

    public GtCommCritHistResponseDTO saveOrUpdateCommonCalibrationHist(GtCommCritHistRequestDTO req) throws Exception {
        GtCommCritHistResponseDTO response = new GtCommCritHistResponseDTO();
        GtCommCritHist gtCommCritHist = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtCommCritHist = gtCommCritHistDAO.getCommonCalibrationHist(req.getCritCode(), businessUnits);
        if (gtCommCritHist != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_COMM_CRIT_CODE");
        } else {
            if (req.isIsNew()) {
                gtCommCritHist = new GtCommCritHist(0, req.getCritSn(), req.getCritCode(), req.getCritRev(), req.getCritDesc(), req.getMeasurementReq(),
                        req.getAlwNumValues(), req.getCritDate(), req.getWhoModified(), req.getSpecMin(), req.getSpecMax(), req.getTarget(), req.getNewArticle(),
                        req.getCalArticle(), req.getInstMtsn(), req.getSkillLevel(), req.getClassification(), req.getAttachmentGrp(), req.getBusinessUnit(), req.getPassFailRequired(),
                        req.getUnits2(), req.getAppliesToPmNewArticle(), req.getAppliesToPmMonthly(), req.getAppliesToPmQuarterly(), req.getAppliesToPmSemiAnnual(), req.getAppliesToPmAnnual(),
                        req.getAttachmentGrpTemplate(), req.getAppliesToPmWeekly(), req.getNegativeTolerance(), req.getBilateralTolerance(), req.getPositiveTolerance(), req.getMeasurementType(),
                        req.getToleranceType(), req.getPreloadQtyType(), req.getNumberRowsPerPiece(), req.getAttachmentGrpViewable(), req.getGdtPrimary(), req.getGdtDescription(),
                        req.getToolNumbersRequired(), req.getMinimumNumberToolsRequired(), req.getAllowAttributeSpecs(), req.getAppliesToPmUses(), req.getAppliesToPmIntervals(), req.getGtCommCritPk(), 0L);
                gtCommCritHistDAO.saveOrUpdateCommonCalibration(gtCommCritHist, req.isIsNew());
            } else {
                gtCommCritHist.setCritDesc(req.getCritDesc());
                gtCommCritHist.setClassification(req.getClassification());
                gtCommCritHist.setCritCode(req.getCritCode());
                gtCommCritHist.setCritRev(req.getCritRev());

                gtCommCritHistDAO.saveOrUpdateCommonCalibration(gtCommCritHist, req.isIsNew());
            }
            response.setCritCode(gtCommCritHist.getCritCode());
            response.setCritDesc(gtCommCritHist.getCritDesc());
            response.setBusinessUnit(gtCommCritHist.getBusinessUnit());
            /* response.setBusinessUnit(gtFedSupplyClass.getBusinessUnit());
             * response.setRStatus(gtFedSupplyClass.getRStatus()); */

        }
        return response;
    }

    public GtProgramToLoginResponseListDTO getProgramToLogin(GtProgramToLoginRequestDTO req) {
        GtProgramToLoginResponseListDTO response = new GtProgramToLoginResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtProgramToLogin> programToLogin = gtProgramToLoginDAO.getProgramToLogin(businessUnits, req);
        List<GtProgramToLoginResponseDTO> programToLoginList = new ArrayList<GtProgramToLoginResponseDTO>();
        for (GtProgramToLogin pl : programToLogin) {
            GtProgramToLoginResponseDTO gtProgramToLoginResponseDTO = new GtProgramToLoginResponseDTO();

            AcIds acIdRec = businessUnitDAO.getAcIds(pl.getLoginid());
            if (acIdRec != null) {
                gtProgramToLoginResponseDTO.setFirstname(acIdRec.getFirstname());
                gtProgramToLoginResponseDTO.setLastname(acIdRec.getLastname());
                gtProgramToLoginResponseDTO.setProgramCode(pl.getProgramCode());
                gtProgramToLoginResponseDTO.setLoginid(pl.getLoginid());
                gtProgramToLoginResponseDTO.setBusinessUnit(pl.getBusinessUnit());
                gtProgramToLoginResponseDTO.setOrigBusinessUnit(pl.getOrigBusinessUnit());
                gtProgramToLoginResponseDTO.setGtProgramToLoginPk(pl.getGtProgramToLoginPk());
                programToLoginList.add(gtProgramToLoginResponseDTO);
            }
        }
        response.setGtProgramToLoginList(programToLoginList);
        return response;
    }

    public boolean deleteGtProgramToLoginRel(GtProgramToLoginRequestDTO request) throws Exception {
        boolean deleteResponse = false;
        GtProgramToLogin gtProgramToLogin = new GtProgramToLogin();
        gtProgramToLogin.setBusinessUnit(request.getBusinessUnit());
        gtProgramToLogin.setOrigBusinessUnit(request.getOrigBusinessUnit());
        gtProgramToLogin.setLoginid(request.getLoginid());
        gtProgramToLogin.setProgramCode(request.getProgramCode());
        gtProgramToLogin.setGtProgramToLoginPk(request.getGtProgramToLoginPk());
        deleteResponse = gtProgramToLoginDAO.deleteObject(gtProgramToLogin);
        return deleteResponse;
    }

    public GtProgramToLoginResponseListDTO saveOrUpdateProgramToLogin(GtProgramToLoginRequestListDTO req) throws Exception {
        GtProgramToLoginResponseListDTO response = null;
        GtProgramToLogin gtProgramToLogin = null;
        String programCode = req.getProgramCode();
        for (GtProgramToLoginRequestDTO gtProgramToLoginRequest : req.getGtProgramToLoginRequest()) {
            List<String> loginIdList = userDAO.getLoginIdList(null, Collections.singletonList(gtProgramToLoginRequest.getLoginid()), gtProgramToLoginRequest.getBusinessUnit());
            if (loginIdList.isEmpty()) {
                response = new GtProgramToLoginResponseListDTO();
                response.setMessage("INVALID_LOGINID");
                return response;
            }
            if (gtProgramToLoginRequest.isIsNew()) {
                gtProgramToLogin = new GtProgramToLogin(0, programCode, gtProgramToLoginRequest.getLoginid(), gtProgramToLoginRequest.getBusinessUnit(), gtProgramToLoginRequest.getOrigBusinessUnit());
                gtProgramToLoginDAO.saveOrUpdateProgramToLogin(gtProgramToLogin, gtProgramToLoginRequest.isIsNew());
            } else {
                gtProgramToLogin = new GtProgramToLogin(gtProgramToLoginRequest.getGtProgramToLoginPk(), programCode, gtProgramToLoginRequest.getLoginid(), gtProgramToLoginRequest.getBusinessUnit(), gtProgramToLoginRequest.getOrigBusinessUnit());
                gtProgramToLogin.setLoginid(gtProgramToLoginRequest.getLoginid());
                gtProgramToLoginDAO.saveOrUpdateProgramToLogin(gtProgramToLogin, gtProgramToLoginRequest.isIsNew());
            }
        }
        GtProgramToLoginRequestDTO req2 = new GtProgramToLoginRequestDTO();
        req2.setBusinessUnit(req.getBusinessUnit());
        req2.setProgramCode(req.getProgramCode());
        response = this.getProgramToLogin(req2);
        return response;

    }

    public GtMasterResponseListDTO getGtMaster(GtMasterRequestDTO req) {

        GtMasterResponseListDTO responseList = new GtMasterResponseListDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtMaster> gtMaster = gtMasterDAO.getGtMaster(businessUnits, req);
        List<GtMasterResponseDTO> gtMasterlist = new ArrayList<GtMasterResponseDTO>();
        for (GtMaster gtmast : gtMaster) {
            GtMasterResponseDTO response = new GtMasterResponseDTO();
            copyProperties(gtmast, response);
            gtMasterlist.add(response);

        }
        responseList.setGtMasterResponseList(gtMasterlist);
        return responseList;

    }

    public GtMasterResponseListDTO queryGtMaster(QueryRequestDTO req) throws Throwable {
        GtMasterResponseListDTO response = new GtMasterResponseListDTO();

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        List<String> buList = new ArrayList();
        buList.add(userInfo.getBusinessUnit());
        if (userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }
        List<String> securityGroups = userInfo.getSecurityGroups();

        String active = "A";
        if (StringUtils.isNotEmpty(req.getrStatus())) {
            active = req.getrStatus();
        }
        com.tiptech.tipqadatamodel.util.Pair<Long, List<GtMasterDTO>> resultPair = gtMasterDAO.queryGtMasterPagination(
                                                    buList,
                                                    qOptions,
                                                    req,
                                                    active,
                                                    req.getStockRoom(),
                                                    req.getToolType(),
                                                    securityGroups,
                                                    userInfo.getConsolidatedSecurityGroup().getAllowCombAccessToTooltypes(),
                                                    userInfo.getLoginId()
                                                    );

        List<GtMasterResponseDTO> reslist = new ArrayList<>();
        List<GtMasterDTO> tlist = resultPair.getRight();

        for (GtMasterDTO rec : tlist) {
            GtMasterResponseDTO dto = new GtMasterResponseDTO();
            copyProperties(rec, dto);
            reslist.add(dto);
        }
        response.setGtMasterResponseList(reslist);
        response.setTotalCount(resultPair.getLeft());

        return response;

    }


    public GtProcessResponseDTO gtProcessData(GtProcessRequestDTO req) throws Throwable {
        GtProcessResponseDTO response = new GtProcessResponseDTO();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> businessUnits = new ArrayList<>(1);
        businessUnits.add(req.getBusinessUnit());

        if (req.getGtsn() != null) {
            GtCalRecord gtCalRecord = gtCalRecordDAO.getGtCalRecord(req.getBusinessUnit(), req.getGtsn());
            response.setGtCalRecord(gtCalRecord);
        }
        //get existing tool criteria
        if (req.getGtsn() != null) {
            List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            response.setGtToolUsage(gtResultToolUsageDAO.getGtResultToolUsageList(req.getGtsn(), buList));
            List<gtToolCriteriaDTO> critList = transformToolCriteriaResults(businessUnits, req.getGtsn(), false);
            response.setToolCriteria(critList);

            if (critList != null && critList.size() > 0) {
                List<GtCritRequiredTools> uniqueCritList = new ArrayList();
                List<GtCritRequiredTools> critRequiredTools = new ArrayList();
                for (gtToolCriteriaDTO item : critList) {
                    if (uniqueCritList.stream().filter(item2 ->
                                    item.getCritCode().equals(item2.getCritCode())
                                            && item.getCritSn() == item2.getCritSn()
                                            && item.getCritRev() == item2.getCritRev()
                                            && item.getBusinessUnit().equals(item2.getBusinessUnit()))
                            .collect(Collectors.toList())
                            .size() < 1) {
                        uniqueCritList.add(new GtCritRequiredTools(item.getCritSn(), item.getCritRev(), item.getCritCode(), item.getBusinessUnit()));
                        List<GtCritRequiredTools> reqTools = gtCalRecordDAO.getGtCriteriaReqToolList(item.getCritSn(), item.getCritRev(), item.getCritCode(), item.getBusinessUnit());
                        if (reqTools != null && reqTools.size() > 0) {
                            critRequiredTools.addAll(reqTools);
                        }
                    }
                }
                response.setRequiredTools(critRequiredTools);
            }
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GOperationStatus> olist = gOperationStatusDAO.getOperationStatusList(businessUnitList, "GT");
        response.setOperationStatusList(olist);

        return response;
    }

    public List<gtToolCriteriaDTO> transformToolCriteriaResults(List<String> businessUnits, Long gtsn, boolean isGetToolData) throws Exception {
        if (isNull(gtsn)) {
            return new ArrayList<gtToolCriteriaDTO>();
        }
        List<gtToolCriteriaDTO> critList = gtToolCriteriaDAO.getGtToolCriteriaList(businessUnits, gtsn);
        if (isGetToolData && !isNull(gtsn) && (isNull(critList) || critList.isEmpty())) {
            gageAndToolService.addMeasurmentRowsCauseItDoesnotExist(gtsn, businessUnits);
            critList = gtToolCriteriaDAO.getGtToolCriteriaList(businessUnits, gtsn);
        }
        // check each to make sure it has num result
        for (int i = critList.size() - 1; i >= 0; i--) {
            gtToolCriteriaDTO cur = critList.get(i);
            if (cur.getNumResultSn() == 0) {
                // build num result for this one
                List<gtToolCriteriaDTO> tres = gageAndToolService.addMeasurementRows(cur, businessUnits);
                if (tres.size() == 1) {
                    critList.set(i, tres.get(0));
                } else if (tres.size() > 1) {
                    critList.set(i, tres.get(0));
                    for (int j = 1; j < tres.size(); j++) {
                        critList.add(i + j, tres.get(j));
                    }
                }
            }
        }

        for (gtToolCriteriaDTO crit : critList) {
            boolean useHistoryMtsn = true;
            //get Common or Specific Criteria
            if (("C").equals(crit.getCritType()) || ("I").equals(crit.getCritType())) {
                GtCommCritHist calHist = gtCommCritDAO.getCommonCriteriaHist(crit.getBusinessUnit(), crit.getCritRev(), crit.getCritSn());
                if (calHist == null) {
                    //If history doesn't have criteria then return the latest crit record from regular table
                    GtCommCrit commCrit = gtCommCritDAO.getCommonCalibration(crit.getCritCode(), businessUnits);
                    //if regular table don't have crit than skip the criteria
                    if (commCrit == null) {
                        continue;
                    }
                    calHist = new GtCommCritHist();
                    copyProperties(commCrit, calHist);
                    useHistoryMtsn = false;
                }
                crit.setCritDesc(calHist.getCritDesc());
                crit.setInstructionMtsn(calHist.getInstMtsn());
                if(!"R".equals(crit.getToleranceType())){
                    crit.setSpecMin(calHist.getSpecMin());
                    crit.setSpecMax(calHist.getSpecMax());
                    crit.setTarget(calHist.getTarget());
                }
                crit.setMeasurementReq(calHist.getMeasurementReq());
                crit.setToolNumbersRequired(calHist.getToolNumbersRequired());
                crit.setMinimumNumberToolsRequired(calHist.getMinimumNumberToolsRequired());
                crit.setUnits2(calHist.getUnits2());
                crit.setNumberRowsPerPiece(calHist.getNumberRowsPerPiece());
                crit.setPreloadQtyType(calHist.getPreloadQtyType());
                crit.setAttachmentGrpViewable(calHist.getAttachmentGrpViewable());
                crit.setPassFailRequired(calHist.getPassFailRequired());
                crit.setAttachmentGrpTemplate(calHist.getAttachmentGrpTemplate());
                crit.setMinimumDecimalPrecision(calHist.getMinimumDecimalPrecision());
                crit.setBilateralTolerance(calHist.getBilateralTolerance());
                crit.setPositiveTolerance(calHist.getPositiveTolerance());
                crit.setNegativeTolerance(calHist.getNegativeTolerance());
                crit.setGdtPrimary(calHist.getGdtPrimary());
                crit.setGdtDescription(calHist.getGdtDescription());
            } else if (("S").equals(crit.getCritType()) || ("D").equals(crit.getCritType())) {
                GtCalCriteriahst calHist = gtCalCriteriaSpecificDAO.getCommonCalibration(crit.getBusinessUnit(), crit.getCritRev(), crit.getCritSn());
                //If history doesn't have criteria then return the latest crit record from regular table
                if (calHist == null) {
                    GtCalCriteria specCrit = gtCalCriteriaSpecificDAO.getSpecificCalibrationByCritSn(businessUnits, crit.getCritSn());
                    //if regular table don't have crit than skip the criteria
                    if (specCrit == null) {
                        continue;
                    }
                    calHist = new GtCalCriteriahst();
                    copyProperties(specCrit, calHist);
                    useHistoryMtsn = false;
                }
                crit.setCritDesc(calHist.getCritDesc());
                crit.setInstructionMtsn(calHist.getInstMtsn());
                if (!"R".equals(crit.getToleranceType())) {
                    crit.setSpecMin(calHist.getSpecMin());
                    crit.setSpecMax(calHist.getSpecMax());
                    crit.setTarget(calHist.getTarget());
                }
                crit.setMeasurementReq(calHist.getMeasurementReq());
                crit.setComponentPartNumber(calHist.getComponentPartNumber());
                crit.setToolNumbersRequired(calHist.getToolNumbersRequired());
                crit.setMinimumNumberToolsRequired(calHist.getMinimumNumberToolsRequired());
                crit.setUnits2(calHist.getUnits2());
                crit.setNumberRowsPerPiece(calHist.getNumberRowsPerPiece());
                crit.setPreloadQtyType(calHist.getPreloadQtyType());
                crit.setAttachmentGrpViewable(calHist.getAttachmentGrpViewable());
                crit.setPassFailRequired(calHist.getPassFailRequired());
                crit.setAttachmentGrpTemplate(calHist.getAttachmentGrpTemplate());
                crit.setMinimumDecimalPrecision(calHist.getMinimumDecimalPrecision());
                crit.setBilateralTolerance(calHist.getBilateralTolerance());
                crit.setPositiveTolerance(calHist.getPositiveTolerance());
                crit.setNegativeTolerance(calHist.getNegativeTolerance());
                crit.setGdtPrimary(calHist.getGdtPrimary());
                crit.setGdtDescription(calHist.getGdtDescription());
            } else {
                //blank criteria
                //crit.setCritDesc("INFO");
                crit.setPreloadQtyType("1");
                crit.setInstructionMtsn(crit.getBlankInstMtsn());
                useHistoryMtsn = false;
            }

            // get Memo Text
            if (!isNull(crit.getCalResultMtsn()) && crit.getCalResultMtsn() != 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("GT");
                memoRequestDTO.setrStatus("A");

                memoRequestDTO.setMtsn(crit.getCalResultMtsn());
                crit.setResultText(memoService.getMemoText(memoRequestDTO, crit.getBusinessUnit(), false).getText());
            } else {
                crit.setResultText("");
            }

            // get Instruction Text
            if (!isNull(crit.getInstructionMtsn()) && crit.getInstructionMtsn() != 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("GT");
                memoRequestDTO.setrStatus("A");

                memoRequestDTO.setMtsn(crit.getInstructionMtsn());
                crit.setInstructionText(memoService.getMemoText(memoRequestDTO, crit.getBusinessUnit(), useHistoryMtsn).getText());
            } else {
                crit.setInstructionText("");
            }

            if (crit.getAttachmentGrpViewable() > 0) {
                AttachmentRequestDTO attachRequest = new AttachmentRequestDTO();
                attachRequest.setAtRev(0);
                attachRequest.setAtSn(0);
                attachRequest.setAttachmentGrp(crit.getAttachmentGrpViewable());
                attachRequest.setModuleType("GT");
                attachRequest.setBusinessUnit(crit.getBusinessUnit());
                attachRequest.setrStatus("A");
                AttachmentResponseDTO attachResponse = attachmentService.getAttachment(attachRequest);
                if (attachResponse != null) {
                    crit.setAttachment(attachResponse.getAttachment());
                }
            }

            //crit.setResultAttachmentGrp(processDMTemplatesAndGetResultAttachment(crit.getBusinessUnit(), crit));
        }
        return critList;
    }

//    private long processDMTemplatesAndGetResultAttachment (
//            String businessUnit, gtToolCriteriaDTO criteria ) throws Exception {
//        AttachmentCopyRequestDTO attachmentCopyRequestDTO = null;
//        AttachmentRequestDTO copyToRequestDTO = new AttachmentRequestDTO();
//        AttachmentRequestDTO copyFromRequestDTO = new AttachmentRequestDTO();
//        copyFromRequestDTO.setModuleType( "GT" );
//        copyFromRequestDTO.setrStatus( "A" );
//        List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);
//
//        if ( criteria != null && criteria.getAttachmentGrpTemplate() > 0 ) {
//            copyFromRequestDTO.setBusinessUnit( criteria.getBusinessUnit() );
//            copyFromRequestDTO.setAttachmentGrp( criteria.getAttachmentGrpTemplate() );
//
//            attachmentCopyRequestDTO = new AttachmentCopyRequestDTO();
//            attachmentCopyRequestDTO.setCopyFromAttachmentDTO( copyFromRequestDTO );
//
//            org.apache.commons.beanutils.BeanUtils.copyProperties( copyToRequestDTO, copyFromRequestDTO );
//            copyToRequestDTO.setBusinessUnit( businessUnit );
//            attachmentCopyRequestDTO.setCopyToAttachmentDTO( copyToRequestDTO );
//
//            long resultAttachmentGrp
//                    = attachmentService.copyDMTemplatesToModule(
//                    attachmentCopyRequestDTO,
//                    buList.get(1),
//                    userInfo.getLoginId() );
//
//            return resultAttachmentGrp;
//        } else {
//            return 0;
//        }
//    }

    private void critType(StringBuilder sql, QuerySpecificDTO curr) {
        List vals = curr.getValues();
        String temp = vals.get(0).toString();
        switch (temp) {
            case "C":
                sql.append("GT_CAL_RESULT.CRIT_TYPE IN ('C','I','X')");
                break;
            case "S":
                sql.append("GT_CAL_RESULT.CRIT_TYPE IN ('S', 'D')");
                break;
            default:
                logger.error("Unexpected value in critType handling request: " + temp);
                if ("AND".equals(curr.getRelation())) {
                    sql.append("(1 = 1)"); // don't cause AND to fail
                } else {
                    sql.append("(1 <> 1)"); // don't cause OR to succeed
                }
                break;
        }
    }

    private void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();
        for (QuerySpecificDTO entry : specs) {

            switch (entry.getName()) {
                case "SHAND_CRITERIA_TYPE":
                    qOptions.addJoin("JOIN GT_CAL_RESULT ",
                            "LEFT JOIN GT_CAL_RESULT ON GT_CAL_RESULT.GTSN = GT_CAL_RECORD.GTSN AND GT_CAL_RESULT.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT");
                    break;
                default:
                    break;
            }
        }
    }

    private void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        for (String crit : criteria) {
            critIdx++;
            if (!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if (!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch (crit) {
                case "SHAND_CRITERIA_TYPE":
                    sql.append("(");
                    critType(sql, curr);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if (specIdx > -1) {
            specialHandlingJoins(qOptions);
        }
    }

    public GtProcessResponseListDTO queryGtProcess(QueryRequestDTO req) throws Throwable {
        GtProcessResponseListDTO response = new GtProcessResponseListDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        List<GtAllowPairDTO> pairs = securityDao.getGtAllowedPairs(userInfo.getBusinessUnit(), userInfo.getSecurityGroups());

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        if (!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        StringBuilder sb = new StringBuilder(256);
        if ("C".equals(req.getRadioChoice())) {
            switch (req.getStatus()) {
                case "W":
                    sb.append("AND (GT_MASTER.CAL_STATUS <> 'S') \n");
//                    sb.append("AND (GT_MASTER.CAL_DUE_DATE IS NOT NULL) \n");
                    break;
                case "S":
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'C') \n");
                    sb.append("AND (GT_MASTER.CAL_STATUS = 'S') \n");
                    sb.append("AND (GT_CAL_RECORD.CAL_COMPLETE = 'F') \n");
//                    sb.append("AND (GT_CAL_RECORD.CAL_DUE_DATE IS NOT NULL) \n");
                    break;
                case "C":
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'C') \n");
                    sb.append("AND (GT_CAL_RECORD.CAL_COMPLETE = 'T') \n");
//                    sb.append("AND (GT_CAL_RECORD.CAL_DUE_DATE IS NOT NULL) \n");
                    break;
                default:
                    break;
            }
        }
        if ("P".equals(req.getRadioChoice())) {
            switch (req.getStatus()) {
                case "W":
                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_STATUS <> 'S') \n");
//                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_DUE_DATE IS NOT NULL) \n");
                    break;
                case "S":
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'P') \n");
                    sb.append("AND (GT_CAL_RECORD.PM_COMPLETE = 'F') \n");
                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_STATUS = 'S') \n");
//                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_COMPLETE = 'F') \n");
//                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_DUE_DATE IS NOT NULL) \n");
                    break;
                case "C":
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'P') \n");
                    sb.append("AND (GT_CAL_RECORD.PM_COMPLETE = 'T') \n");
//                    sb.append("AND (GT_PREVENT_MAINTENANCE_HIST.PM_DUE_DATE IS NOT NULL) \n");
                    String join = "INNER JOIN GT_PREVENT_MAINTENANCE_HIST ON (GT_PREVENT_MAINTENANCE_HIST.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM) \nAND (GT_PREVENT_MAINTENANCE_HIST.GTSN = GT_CAL_RECORD.GTSN) \nAND (GT_CAL_RECORD.BUSINESS_UNIT = GT_PREVENT_MAINTENANCE_HIST.BUSINESS_UNIT) ";
                    qOptions.addJoin("JOIN GT_PREVENT_MAINTENANCE_HIST ", join);
                    break;
                default:
                    break;
            }
            if (req.getStrList() != null && !req.getStrList().isEmpty()) {
                if ("C".equals(req.getStatus())) {
                    sb.append("AND (GT_PREVENT_MAINTENANCE_HIST.PM_TYPE IN ( ");
                } else {
                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_TYPE IN ( ");
                }
                sb.append(StringHelper.stringListToSQLString(req.getStrList()));
                sb.append(" ) ) \n");
                String join = "LEFT JOIN GT_PREVENT_MAINTENANCE_HIST ON (GT_PREVENT_MAINTENANCE_HIST.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM) \nAND (GT_PREVENT_MAINTENANCE_HIST.GTSN = GT_CAL_RECORD.GTSN) \nAND (GT_CAL_RECORD.BUSINESS_UNIT = GT_PREVENT_MAINTENANCE_HIST.BUSINESS_UNIT) ";
                qOptions.addJoin("JOIN GT_PREVENT_MAINTENANCE_HIST ", join);

            }
        }

        boolean stockRoomSpecified = false;
        boolean toolTypeSpecified = false;

        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.STOCK_ROOM")) {
                stockRoomSpecified = true;
                break;
            }
        }
        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.GTYPE")) {
                toolTypeSpecified = true;
                break;
            }
        }

        if (!isNullorEmpty(req.getStockRoom()) && (!stockRoomSpecified || !"T".equals(userInfo.getConsolidatedSecurityGroup().getAllowCombAccessToTooltypes()))) {
            sb.append("AND (GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(req.getStockRoom())).append(") \n");
        }
        if (!isNullorEmpty(req.getToolType()) && (!toolTypeSpecified || !"T".equals(userInfo.getConsolidatedSecurityGroup().getAllowCombAccessToTooltypes()))) {
            sb.append("AND (GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(req.getToolType())).append(") \n");
        }
        String temp = gageAndToolService.buildGtTypeRoomLimits(pairs);
        if (StringUtils.isNotEmpty(temp)) {
            sb.append(temp);
        }

        List<GtProcessItemDTO> tlist = gtProcessDAO.queryGtProcessList(buList, qOptions, sb.toString(), req.getStatus(),
                req.getRadioChoice(), req, maxplus, req.getrStatus());
        for (GtProcessItemDTO item : tlist) {
            item.setInspStatus(req.getStatus());
            if ("P".equals(req.getRadioChoice())) {
                item.setProcedureCodeToDisplay(item.getCrCommRefNum());
            } else {
                item.setProcedureCodeToDisplay(item.getCommRefNum());
            }
        }

        if (tlist != null && max > 0 && tlist.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            tlist.subList(max, tlist.size()).clear();
        }

        response.setRecords(tlist);

        return response;
    }

    public GtProcessResponseListDTO queryGtProcessList(QueryRequestDTO request) throws Throwable {
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        
        return queryGtProcessListPagination(qOptions, request.getRadioChoice(), request.getStatus(), 
            request.getStrList(), request.getScheduledAssetsOnly(), request.getStockRoom(), 
            request.getToolType(), request.getLoadOptions(), request.getExportingData(), request.getrStatus());
    }

    private GtProcessResponseListDTO queryGtProcessListPagination(QueryOptionsDTO qOptions, String radioChoice, 
            String status, List<String> strList, Boolean scheduledAssetsOnly, String stockRoom, String toolType,
            Map<String, String> loadOptions, Boolean exportingData, String rStatus) throws Throwable {
        
        GtProcessResponseListDTO response = new GtProcessResponseListDTO();
        
        if (loadOptions == null) {
            loadOptions = new HashMap<>();
        }
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        List<GtAllowPairDTO> pairs = securityDao.getGtAllowedPairs(userInfo.getBusinessUnit(), userInfo.getSecurityGroups());
        
        if (!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }
        
        // Build status options string using existing logic
        StringBuilder sb = new StringBuilder(256);
        if ("C".equals(radioChoice)) {
            switch (status) {
                case "W":
                    sb.append("AND (GT_MASTER.CAL_STATUS <> 'S') \n");
                    break;
                case "S":
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'C') \n");
                    sb.append("AND (GT_MASTER.CAL_STATUS = 'S') \n");
                    sb.append("AND (GT_CAL_RECORD.CAL_COMPLETE = 'F') \n");
                    break;
                case "C":
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'C') \n");
                    sb.append("AND (GT_CAL_RECORD.CAL_COMPLETE = 'T') \n");
                    break;
                default:
                    break;
            }
        }
        if ("P".equals(radioChoice)) {
            switch (status) {
                case "W":
                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_STATUS <> 'S') \n");
                    break;
                case "S":
                    // Fix for TFS-2439801: Match non-paginated query exactly - removed incorrect INNER JOIN
                    // Non-paginated PM Started query uses only these conditions without requiring HIST table join
                    // Date: 2025-01-30
                    sb.append("AND (GT_CAL_RECORD.CAL_TYPE = 'P') \n");
                    sb.append("AND (GT_CAL_RECORD.PM_COMPLETE = 'F') \n");
                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_STATUS = 'S') \n");
                    break;
                case "C":
                    sb.append("AND (GT_PREVENT_MAINTENANCE_HIST.PM_COMPLETE = 'T') \n");
                    String joinC = "INNER JOIN GT_PREVENT_MAINTENANCE_HIST ON (GT_PREVENT_MAINTENANCE_HIST.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM) \nAND (GT_PREVENT_MAINTENANCE_HIST.GTSN = GT_CAL_RECORD.GTSN) \nAND (GT_CAL_RECORD.BUSINESS_UNIT = GT_PREVENT_MAINTENANCE_HIST.BUSINESS_UNIT) ";
                    qOptions.addJoin("JOIN GT_PREVENT_MAINTENANCE_HIST ", joinC);
                    break;
                default:
                    break;
            }
            if (strList != null && !strList.isEmpty()) {
                if ("C".equals(status)) {
                    sb.append("AND (GT_PREVENT_MAINTENANCE_HIST.PM_TYPE IN ( ");
                } else {
                    sb.append("AND (GT_PREVENT_MAINTENANCE.PM_TYPE IN ( ");
                }
                sb.append(StringHelper.stringListToSQLString(strList));
                sb.append(" ) ) \n");
                String joinList = "LEFT JOIN GT_PREVENT_MAINTENANCE_HIST ON (GT_PREVENT_MAINTENANCE_HIST.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM) \nAND (GT_PREVENT_MAINTENANCE_HIST.GTSN = GT_CAL_RECORD.GTSN) \nAND (GT_CAL_RECORD.BUSINESS_UNIT = GT_PREVENT_MAINTENANCE_HIST.BUSINESS_UNIT) ";
                qOptions.addJoin("JOIN GT_PREVENT_MAINTENANCE_HIST ", joinList);
            }
        }

        // Handle stock room and tool type restrictions
        boolean stockRoomSpecified = false;
        boolean toolTypeSpecified = false;

        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.STOCK_ROOM")) {
                stockRoomSpecified = true;
                break;
            }
        }
        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.GTYPE")) {
                toolTypeSpecified = true;
                break;
            }
        }

        if (!isNullorEmpty(stockRoom) && (!stockRoomSpecified || !"T".equals(userInfo.getConsolidatedSecurityGroup().getAllowCombAccessToTooltypes()))) {
            sb.append("AND (GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(stockRoom)).append(") \n");
        }
        if (!isNullorEmpty(toolType) && (!toolTypeSpecified || !"T".equals(userInfo.getConsolidatedSecurityGroup().getAllowCombAccessToTooltypes()))) {
            sb.append("AND (GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(toolType)).append(") \n");
        }
        String temp = gageAndToolService.buildGtTypeRoomLimits(pairs);
        if (StringUtils.isNotEmpty(temp)) {
            sb.append(temp);
        }
        
        // Call DAO pagination method
        Map<Long, List<GtProcessItemDTO>> resultMap = gtProcessDAO.getGtProcessListForPagination(
            businessUnitList, qOptions, sb.toString(), status, radioChoice, 
            scheduledAssetsOnly, loadOptions, exportingData, rStatus);
        
        // Extract results and total count
        Long totalCount = resultMap.keySet().iterator().next();
        List<GtProcessItemDTO> gtProcessList = resultMap.get(totalCount);
        
        // Apply same post-processing as existing method
        for (GtProcessItemDTO item : gtProcessList) {
            item.setInspStatus(status);
            if ("P".equals(radioChoice)) {
                item.setProcedureCodeToDisplay(item.getCrCommRefNum());
            } else {
                item.setProcedureCodeToDisplay(item.getCommRefNum());
            }
        }
        
        response.setRecords(gtProcessList);
        response.setTotalCount(totalCount.intValue());
        
        return response;
    }

    public OperationStatusListResponseDTO getOperationStatusList(OperationStatusListRequestDTO req) {
        OperationStatusListResponseDTO response = new OperationStatusListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> opStatusList = gOperationStatusDAO.getOperationStatusCodeListForIp(businessUnits, req.getModule());
        if (!isNull(opStatusList)) {
            opStatusList.add("");
        }
        response.setStatusCodeList(opStatusList);
        return response;
    }

    public GtMasterHistResponseListDTO getGtMasterHist(GtMasterHistRequestDTO req) {

        GtMasterHistResponseListDTO responseList = new GtMasterHistResponseListDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtMasterHist> gtMasterHist = gtMasterHistDAO.getGtMasterHist(businessUnits, req);
        List<GtMasterHistResponseDTO> gtMasterHistlist = new ArrayList<GtMasterHistResponseDTO>();
        for (GtMasterHist gtmast : gtMasterHist) {
            GtMasterHistResponseDTO response = new GtMasterHistResponseDTO();
            copyProperties(gtmast, response);
            gtMasterHistlist.add(response);

        }
        responseList.setGtMasterHistList(gtMasterHistlist);
        return responseList;

    }

    public GtRepairResponseDTO getToolRepair(GtRepairRequestDTO req) {
        GtRepairResponseDTO response = new GtRepairResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        List<GtRepair> repair = gtRepairDAO.getToolRepairList(businessUnits, req, maxplus);
        List<GtRepair> repairList = new ArrayList<GtRepair>();
        for (GtRepair cc : repair) {
            GtRepair gtRepair = new GtRepair();
            copyProperties(cc, gtRepair);
            GtRepairExt ext = gtRepairDAO.getToolExt(gtRepair.getRepairSn(), businessUnits);
            if (ext != null) {
                gtRepair.setDateRevised(ext.getDateRevised());
                gtRepair.setRevisedBy(ext.getRevisedBy());
            }
            if (!isNull(cc.getNcsn()) && cc.getNcsn() > 0) {
                Nonconform ncRec = nonconformanceDAO.getNonconformance(cc.getNcsn(), cc.getBusinessUnit());
                if (ncRec != null) {
                    gtRepair.setNcsn(ncRec.getNcsn());
                    gtRepair.setNcNumber(ncRec.getNcnumber());
                    gtRepair.setNcStatus(ncRec.getNcStatus());
                }
            }
            cc.setIsCommentModified("F");
            repairList.add(gtRepair);
        }
        if (max > 0 && repairList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            repairList.subList(max, repairList.size()).clear();
        }
        response.setGtRepairList(repairList);
        return response;
    }

    public boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }

    private Map<String, String> validateToolRepair(String gType, String businessUnit, List<String> businessUnitList, String workOrder, String purchaseOrder, List<String> warningAccepted) {
        Map<String, String> fails = new HashMap();
        ResultAndMessage resultPair;
        ValidationType validation;
        GtType gtTypeMain = gtTypeDAO.getGtType(gType, businessUnit, businessUnitList);
        if (!isNull(warningAccepted) && warningAccepted.contains("workOrder") == false) {
            validation = ValidationType.fromString(gtTypeMain.getWoValidate());
            resultPair = validationService.validateWorkOrder(workOrder, businessUnit, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("workOrder", validation.getText());
            }
        }

        if (!isNull(warningAccepted) && warningAccepted.contains("poNumber") == false) {
            validation = ValidationType.fromString(gtTypeMain.getPoValidate());
            resultPair = validationService.validatePOWithoutPOLineAndReleaseNum(purchaseOrder, businessUnit, validation, false);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("poNumber", validation.getText());
            }
        }
        return fails;
    }

    public GtRepairResponseDTO saveOrUpdateToolRepair(GtRepairRequestDTO req) throws Exception {
        GtRepairResponseDTO response = new GtRepairResponseDTO();
        GtRepair gtRepair = null;
        GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum(), null);
        if (gtMaster == null) {
            response.setMessage("PLEASE_ENTER_A_VALID_ASSET_NUMBER");
            return response;
        }
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        if (!req.isIsDeletingOrReactivating()) {
            Map<String, String> fails = validateToolRepair(req.getGtype(), req.getBusinessUnit(), businessUnits, req.getWorkOrder(), req.getPurchaseOrder(), req.getWarningAccepted());
            if (!fails.isEmpty() && req.isContinueWithoutValidation() == false) {
                response.setFailsList(fails);
                return response;
            }
        }

        gtRepair = gtRepairDAO.getToolRepair(req.getRepairSn(), businessUnits);
        GtRepair newgtRepair = new GtRepair();
        if (gtRepair == null && !req.isIsNew()) {
            response.setMessage("TOOL_NUM_NOT_FOUND");
            return response;
        }
        String[] excluded = {"gtRepairPk", "businessUnit"};
        copyProperties(req, newgtRepair, excluded);
        if (req.isIsNew()) {
            newgtRepair.setBusinessUnit(req.getBusinessUnit());
        }
        //newgtRepair.setTypeRev(newgtRepair.getTypeRev()+ 1);
        if (isNullorEmpty(newgtRepair.getNcRequired())) {
            newgtRepair.setNcRequired("F");
        }
        if (isNullorEmpty(newgtRepair.getReplaceAction())) {
            newgtRepair.setReplaceAction("F");
        }
        if (isNullorEmpty(newgtRepair.getRStatus())) {
            newgtRepair.setRStatus("A");
        }
        if ("T".equals(req.getIsCommentModified())) {
            newgtRepair.setRepairMtsn(memoService.saveMemo("GT", req.getBusinessUnit(), req.getCommentText(), req.getRepairMtsn()));
        }
        if (!req.isIsNew() && gtRepair != null) {
            newgtRepair.setGtRepairPk(gtRepair.getGtRepairPk());
            newgtRepair.setBusinessUnit(gtRepair.getBusinessUnit());
        }
        //newgtCalCriteria.setCritDate(UtilDAO.getCurrentUTCDate());
        //newgtRepair.setWhoModified(userInfo.getLoginId());
        /* if(req.isCaTypeCommentsUpdated()) {
         * gtCalCriteria.setCommentsMtsn(memoService.saveMemo("CA",
         * newCaTypeRecord.getBusinessUnit(), req.getCaTypeCommentsText(),
         * newCaTypeRecord.getCommentsMtsn())); } */
        long sn = gtRepairDAO.saveOrUpdateToolRepair(newgtRepair, req.isIsNew());
        gtRepair = gtRepairDAO.getToolRepair(sn, businessUnits);
        GtRepairExt ext = new GtRepairExt(gtRepair.getRepairSn(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), gtRepair.getBusinessUnit());
        gtRepairDAO.saveOrUpdate(ext);
        gtRepair.setRevisedBy(ext.getRevisedBy());
        gtRepair.setDateRevised(ext.getDateRevised());
        if (!isNull(gtRepair.getNcsn()) && gtRepair.getNcsn() > 0) {
            Nonconform ncRec = nonconformanceDAO.getNonconformance(gtRepair.getNcsn(), gtRepair.getBusinessUnit());
            gtRepair.setNcsn(ncRec.getNcsn());
            gtRepair.setNcNumber(ncRec.getNcnumber());
            gtRepair.setNcStatus(ncRec.getNcStatus());
        }
        response.setGtrepair(gtRepair);
        return response;
    }

    public GtCustTransResponseListDTO getOutTransactions(GtCustTransRequestDTO req) {
        GtCustTransResponseListDTO response = new GtCustTransResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCustTrans> custtrans = gtCustTransDAO.getOutTransactions(businessUnits, req);
        List<GtCustTransResponseDTO> custtransList = new ArrayList<GtCustTransResponseDTO>();
        for (GtCustTrans ct : custtrans) {
            GtCustTransResponseDTO gtCustTransResponseDTO = new GtCustTransResponseDTO();

            copyProperties(ct, gtCustTransResponseDTO);

            custtransList.add(gtCustTransResponseDTO);
        }
        response.setGtCustTransList(custtransList);
        return response;
    }

    public GtCustTransResponseDTO saveOrUpdateOutTransactions(GtCustTransRequestDTO req) throws Exception {
        GtCustTransResponseDTO response = new GtCustTransResponseDTO();
        GtCustTrans gtCustTrans = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtCustTrans = gtCustTransDAO.getOutTransactions(req.getDeptNum(), businessUnits);
        if (gtCustTrans != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_GT_CUST_TRANS");
        } else {
            if (req.isIsNew()) {
                gtCustTrans = new GtCustTrans(0, req.getToolNum(), req.getGtype(), req.getToolNumStatus(), req.getCustomerNumber(), req.getOwningContract(), req.getContractAuthDoc(), req.getContractAuthDate(), req.getShipperNumber(),
                        req.getShipperDate(), req.getShipperAuthDoc(), req.getShipperAuthDate(), req.getShipperDd250(), req.getShipperDd1149(), req.getReceivingDocument(), req.getUidHdrsn(),
                        req.getPostUid(), req.getOutEmployee(), req.getInEmployee(), req.getOutDate(), req.getInDate(), req.getDueDate(), req.getCustUseInMtsn(),
                        req.getCustUseOutMtsn(), req.getOutQty(), req.getOutLocation(), req.getInLocation(), req.getOutStockRoom(), req.getInStockRoom(), req.getDeptNum(),
                        req.getCustUseSn(), req.getIssuedToLocation(), req.getCustUseGroup(), req.getBusinessUnit(), req.getParentToolNum(), req.getProgramCode(), req.getContractDate(), req.getSendProgramNotification());
                gtCustTransDAO.saveOrUpdateOutTransactions(gtCustTrans, req.isIsNew());
            } else {
                copyProperties(req, gtCustTrans);

                gtCustTransDAO.saveOrUpdateOutTransactions(gtCustTrans, req.isIsNew());
            }
            copyProperties(gtCustTrans, response);

        }

        return response;
    }

    public GtCustTransResposesListDTO getGtCustTransList(GtCustTransRequestDTO req) {
        GtCustTransResposesListDTO response = new GtCustTransResposesListDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCustTransResDTO> custtransList = gtCustTransDAO.getGtCustTransList(req, businessUnitList);
        response.setGtCustTransResposesList(custtransList);
        return response;
    }

    public GtMasterUsageResponseListDTO getGtMasterUsage(GtMasterUsageRequestDTO req) {
        GtMasterUsageResponseListDTO responselist = new GtMasterUsageResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        // Bug 2669523 retest: aggregate SFE_TOOL_USAGE + IP_RESULT_TOOL_USAGE +
        // GT_RESULT_TOOL_USAGE with GT_MASTER_USAGE so GT Master > Asset Usage
        // tab shows assets recorded via every path. Other callers of the DAO
        // (e.g. GtReportService) still use the original unaggregated method.
        List<GtMasterUsage> gtMasterUsagelist = gtMasterUsageDAO.getAggregatedAssetUsage(businessUnits, req);
        List<GtMasterUsageResponseDTO> responseList = new ArrayList<GtMasterUsageResponseDTO>();
        for (GtMasterUsage gtmasteruse : gtMasterUsagelist) {
            GtMasterUsageResponseDTO response = new GtMasterUsageResponseDTO();
            copyProperties(gtmasteruse, response);
            responseList.add(response);
        }
        responselist.setGtMasterUsageList(responseList);
        return responselist;
    }

    public GtMasterUsageResponseDTO saveOrUpdateGtMasterUsage(GtMasterUsageRequestDTO req) throws Exception {
        GtMasterUsageResponseDTO response = new GtMasterUsageResponseDTO();
        GtMasterUsage gtMasterUsage = null;
        GtMasterUsage newGtMasterUsage = new GtMasterUsage();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        gtMasterUsage = gtMasterUsageDAO.getGtMasterUsage(businessUnits, req.getToolNum());
        GtMaster gtMaster = null;
        gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if (gtMasterUsage != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_GTPREVENTIVE_CODE");
        } else {

            if (req.isIsNew()) {
                copyProperties(req, newGtMasterUsage);
                gtMasterUsageDAO.saveOrUpdate(newGtMasterUsage, req.isIsNew());
                copyProperties(newGtMasterUsage, response);

            } else {
                copyProperties(req, gtMasterUsage);
                gtMasterUsageDAO.saveOrUpdate(gtMasterUsage, req.isIsNew());
                copyProperties(gtMasterUsage, response);
            }

            gtMaster.setPartNumber(req.getPartNumber());
            gtMaster.setLocationCode(req.getLocateCode());
            gtMaster.setDeptNumber(req.getDeptNumber());
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);

        }

        return response;
    }

    public GtPreventMaintenanceResponseListDTO getGtPreventMaintenance(GtPreventMaintenanceRequestDTO req) {

        GtPreventMaintenanceResponseListDTO responseList = new GtPreventMaintenanceResponseListDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtPreventMaintenance> gtPreventMaintenance = gtPreventMaintenanceDAO.getGtPreventMaintenance(businessUnits, req);
        List<GtPreventMaintenanceResponseDTO> gtPreventMaintenancelist = new ArrayList<GtPreventMaintenanceResponseDTO>();
        for (GtPreventMaintenance gtmast : gtPreventMaintenance) {
            GtPreventMaintenanceResponseDTO response = new GtPreventMaintenanceResponseDTO();
            copyProperties(gtmast, response);
            gtPreventMaintenancelist.add(response);

        }
        responseList.setGtPreventMaintenanceList(gtPreventMaintenancelist);
        return responseList;

    }

    public GtPreventMaintenanceResponseListDTO saveOrUpdateGtPreventMaintenance(GtPreventMaintenanceRequestDTO req) throws Exception {
        GtPreventMaintenanceResponseListDTO response = new GtPreventMaintenanceResponseListDTO();
        GtPreventMaintenance newgtPreventMaintenance = gtPreventMaintenanceDAO.getGtPreventMaintenance(req.getBusinessUnit(), req.getToolNum(), req.getPmType(), req.getGtPmSn()); //new GtPreventMaintenance();
        if (newgtPreventMaintenance == null) {
            newgtPreventMaintenance = new GtPreventMaintenance();
            req.setIsNew(true);
        }
        GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if (req.isIsDeleted()) {
            gtPreventMaintenanceDAO.deleteGtPreventMaintenance(req.getBusinessUnit(), req.getToolNum(), req.getPmType(), req.getGtPmSn());
        } else { //Means new or Update to existing record
            copyProperties(req, newgtPreventMaintenance);
            List<String> outTransactions = Arrays.asList(new String[]{"OE", "OC", "OS"});
            if (outTransactions.contains(gtMaster.getGtStatusCode())) {
                updateEscalationFieldsOfPm(gtMaster, newgtPreventMaintenance);
            }
            gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(newgtPreventMaintenance, req.isIsNew());
        }

        if (!req.isIsDeleted()) {
//            gtMaster.setCommRefNum(req.getCommRefNum());
            gtMaster.setPmStatus(req.getPmStatus());
            gtMaster.setFrequency(req.getPmFrequency());
            gtMaster.setCalUses(req.getPmCalUses());
            gtMaster.setTotalNumUses(req.getPmTotalNumUses());
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
        }

        //PropertyHelper.copyProperties(req, response);
        GtPreventMaintenanceRequestDTO request = new GtPreventMaintenanceRequestDTO();
        request.setToolNum(req.getToolNum());
        request.setBusinessUnit(req.getBusinessUnit());
        GtPreventMaintenanceResponseListDTO gtPreventMaintenanceList = getGtPreventMaintenance(request);
        response.setGtPreventMaintenanceList(gtPreventMaintenanceList.getGtPreventMaintenanceList());

        return response;
    }

    public GtMasterResponseListDTO getGtListForEsc(GtListEscalationRequestDTO req) throws Exception {
        GtMasterResponseListDTO responseList = new GtMasterResponseListDTO();
        List<GtMaster> getGtListForEscList = gtMasterDAO.getGtListForEscalation(req);
        List<GtMasterResponseDTO> gtMasterlist = new ArrayList<GtMasterResponseDTO>();
        for (GtMaster gtmast : getGtListForEscList) {
            GtPreventMaintenanceRequestDTO pmReq = new GtPreventMaintenanceRequestDTO(gtmast.getToolNum(), gtmast.getBusinessUnit());
            GtPreventMaintenanceResponseListDTO preventMaintenanceResponse = getGtPreventMaintenance(pmReq);
            if (!preventMaintenanceResponse.getGtPreventMaintenanceList().isEmpty()) {
                List<GtMasterResponseDTO> responseDTOS = populateResponseWithPreventMaintenance(preventMaintenanceResponse, gtmast);
                gtMasterlist.addAll(responseDTOS);
            } else {
                GtMasterResponseDTO response = new GtMasterResponseDTO();
                copyProperties(gtmast, response);
                gtMasterlist.add(response);
            }
        }
        responseList.setGtMasterResponseList(gtMasterlist);
        return responseList;
    }

    public GtEscalationResponseDTO saveGtEscalationData(SaveGtEscalationDataRequestDTO req) throws Exception {
        GtEscalationResponseDTO response = new GtEscalationResponseDTO();
        List<GtPreventMaintenance> responseList = new ArrayList<>();
        List<GtPreventMaintenance> gtPreventMaintenances = req.getGtPreventMaintenances();
        List<GtPreventMaintenance> gtPreventMaintenancesFromDb = gtPreventMaintenanceDAO.getGtPreventMaintenance(req.getBusinessUnit(), req.getToolNum(), 0);
        GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());

        if (req.isEscalationModified()) {
            gtMaster.setEscCalibLoginid(req.getEscCalibLoginid());
            gtMaster.setEscCalibDate(req.getEscCalibDate());
            gtMaster.setEscTransLoginid(req.getEscTransLoginid());
            gtMaster.setEscTransDate(req.getEscTransDate());
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
        }

        response.setToolNum(req.getToolNum());
        response.setEscCalibLoginid(req.getEscCalibLoginid());
        response.setEscCalibDate(req.getEscCalibDate());
        response.setEscTransLoginid(req.getEscTransLoginid());
        response.setEscTransDate(req.getEscTransDate());

        for (GtPreventMaintenance gtPreventMaintenance : gtPreventMaintenancesFromDb) {
            for (int i = 0; i < gtPreventMaintenances.size(); i++) {
                boolean canSave = false;
                if (gtPreventMaintenances.get(i).getGtPmSn() == gtPreventMaintenance.getGtPmSn()) {
                    String[] excludedProperties = {"dateModified"};
                    canSave = (PropertyHelper.isModified(gtPreventMaintenances.get(i), gtPreventMaintenance, false, excludedProperties));
                    if (canSave) {
                        gtPreventMaintenance.setEscPmLoginid(gtPreventMaintenances.get(i).getEscPmLoginid());
                        gtPreventMaintenance.setEscPmDate(gtPreventMaintenances.get(i).getEscPmDate());
                        gtPreventMaintenance.setWhoModified(userInfo.getLoginId());
                        gtPreventMaintenance.setDateModified(dateUtils.getCurrentUTCDate());
                        gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(gtPreventMaintenance, false);
                    }
                    responseList.add(gtPreventMaintenance);
                    response.setGtPreventMaintenances(responseList);
                }
            }
        }
        return response;
    }

    public GtAssetinventoryResponseDTO getInventory(GtInventoryRequestDTO req) {
        GtAssetinventoryResponseDTO response = new GtAssetinventoryResponseDTO();
        List<String> businessUnit = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        List<assetInventoryDTO> inventory = gtInventoryDAO.getAssetInventoryList(businessUnit, req, maxplus);

        if (inventory != null && max > 0 && inventory.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            inventory.subList(max, inventory.size()).clear();
        }
        response.setInventoryList(inventory);
        return response;
    }

    public GtAssetinventoryResponseDTO saveOrUpdateInventory(GtAssetInventoryUpdateRequestDTO req) throws Exception {
        GtAssetinventoryResponseDTO response = new GtAssetinventoryResponseDTO();
        List<GtMaster> masterList = new ArrayList<>();
        for (assetInventoryDTO inv : req.getInventoryList()) {
            GtMaster gtMaster = gtMasterDAO.getGtMaster(inv.getBusinessUnit(), inv.getToolNum());
            if (gtMaster == null) {
                response.setMessage("Tool Does Not Exist");
                return response;
            }
            gtMaster.setInvDate(req.getInvDate());
            if (!isNullorEmpty(req.getInvRefDoc())) {
                gtMaster.setInvRefDoc(req.getInvRefDoc());
            }
            if (req.getInvRefDocDate() != null) {
                gtMaster.setInvRefDocDate(req.getInvRefDocDate());
            }
            gtMaster.setInvPostDate(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setLastActivityDate(dateUtils.getCurrentUTCDate());
            gtMaster.setInvLastAccounted(inv.getUpdatedRecord());
            gtMasterDAO.saveOrUpdate(gtMaster);
            GtMasterHist hist = new GtMasterHist();
            BeanUtils.copyProperties(gtMaster, hist);
            gtMasterDAO.saveOrUpdate(hist);
            masterList.add(gtMaster);
        }
        response.setGtMasterList(masterList);
        return response;
    }

    public void massUpdateGtMaster(GTMasterMassUpdateRequestDTO request) throws Exception {
        gtMasterDAO.massUpdateGtMaster(request, userInfo.getLoginId());
    }

    public GtToolUseResponseListDTO getInTransactions(GtToolUseRequestDTO req) {
        GtToolUseResponseListDTO response = new GtToolUseResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtToolUse> tooluse = gtToolUseDAO.getInTransactions(businessUnits, req);
        List<GtToolUseResponseDTO> tooluseList = new ArrayList<GtToolUseResponseDTO>();
        for (GtToolUse tu : tooluse) {
            GtToolUseResponseDTO gtToolUseResponseDTO = new GtToolUseResponseDTO();

            copyProperties(tu, gtToolUseResponseDTO);

            tooluseList.add(gtToolUseResponseDTO);
        }
        response.setGtToolUseList(tooluseList);
        return response;
    }

    public GtToolUseResponseDTO saveOrUpdateInTransactions(GtToolUseRequestDTO req) throws Exception {
        GtToolUseResponseDTO response = new GtToolUseResponseDTO();
        GtToolUse gtToolUse = new GtToolUse();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtToolUse = gtToolUseDAO.getInTransactions(req.getToolNum(), businessUnits);
        if (gtToolUse != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_GT_TOOL_USE");
        } else {
            copyProperties(req, gtToolUse);
            if (req.isIsNew()) {

                gtToolUseDAO.saveOrUpdateInTransactions(gtToolUse, req.isIsNew());
            } else {
                gtToolUseDAO.saveOrUpdateInTransactions(gtToolUse, req.isIsNew());
            }
        }
        copyProperties(gtToolUse, response);

        return response;

    }

    public GtMasterCalibrationResponseDTO getGtMasterCalibration(GtMasterCalibrationRequestDTO req) {
        GtMasterCalibrationResponseDTO response = new GtMasterCalibrationResponseDTO();

        // List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtMaster gtMaster = null;
        gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if (gtMaster == null) {
            response.setMessage("No RECORD FOUND WITH THIS TOOL NUM");

        } else {

            response.setBusinessUnit(gtMaster.getBusinessUnit());
            response.setCommRefNum(gtMaster.getCommRefNum());
            response.setCalIntOrExt(gtMaster.getCalIntOrExt());
            response.setFrequency(gtMaster.getFrequency());
            response.setFrequencyType(gtMaster.getFrequencyType());
            response.setOrigFrequency(gtMaster.getOrigFrequency());
            response.setLastCalDate(gtMaster.getLastCalDate());
            response.setCalDueDate(gtMaster.getCalDueDate());
            response.setCalUses(gtMaster.getCalUses());
            response.setTotalNumUses(gtMaster.getTotalNumUses());
            response.setCertificateNum(gtMaster.getCertificateNum());
            response.setFreqChangeDate(gtMaster.getFreqChangeDate());
            response.setUseAsFreqAdj(gtMaster.getUseAsFreqAdj());
            response.setVNumber(gtMaster.getVNumber());
            response.setSiteCode(gtMaster.getSiteCode());
            response.setCalibrationCost(gtMaster.getCalibrationCost());
            response.setToolFamily(gtMaster.getToolFamily());
            response.setPassFail(gtMaster.getPassFail());
        }
        return response;
    }

    public GtMasterCalibrationResponseDTO saveorupdateGtMasterCalibration(GtMasterCalibrationRequestDTO req) throws Exception {
        GtMasterCalibrationResponseDTO response = new GtMasterCalibrationResponseDTO();
        //List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtMaster gtMaster = null;
        gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if (gtMaster == null) {
            response.setMessage("No RECORD FOUND WITH THIS TOOL NUM");

        } else {
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMaster.setCalIntOrExt(req.getCalIntOrExt());
            gtMaster.setFrequency(req.getFrequency());
            gtMaster.setFrequencyType(req.getFrequencyType());
            gtMaster.setOrigFrequency(req.getOrigFrequency());
            gtMaster.setLastCalDate(req.getLastCalDate());
            gtMaster.setCalDueDate(req.getCalDueDate());
            gtMaster.setCalUses(req.getCalUses());
            gtMaster.setTotalNumUses(req.getTotalNumUses());
            gtMaster.setCertificateNum(req.getCertificateNum());
            gtMaster.setFreqChangeDate(req.getFreqChangeDate());
            gtMaster.setUseAsFreqAdj(req.getUseAsFreqAdj());
            gtMaster.setVNumber(req.getVNumber());
            gtMaster.setSiteCode(req.getSiteCode());
            gtMaster.setCalibrationCost(req.getCalibrationCost());
            gtMaster.setToolFamily(req.getToolFamily());
            gtMaster.setPassFail(req.getPassFail());
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);

            copyProperties(req, response);

        }

        return response;

    }

    public GtMasterPropertyRecordResponseDTO getGtMasterPropertyRecord(GtMasterPropertyRecordRequestDTO req) {
        GtMasterPropertyRecordResponseDTO response = new GtMasterPropertyRecordResponseDTO();

        //List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtMaster gtMaster = null;
        gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if (gtMaster == null) {
            response.setMessage("No RECORD FOUND WITH THIS TOOL NUM");

        } else {
            response.setOwningContract(gtMaster.getOwningContract());
            response.setContractAuthDoc(gtMaster.getContractAuthDoc());
            response.setContractAuthDate(gtMaster.getContractAuthDate());
            response.setContractPostDate(gtMaster.getContractPostDate());
            response.setOwningOrganization(gtMaster.getOwningOrganization());
            response.setOwningDepartment(gtMaster.getOwningDepartment());
            response.setUnitOfMeasure(gtMaster.getUnitOfMeasure());
            response.setWeight(gtMaster.getWeight());
            response.setToolClass(gtMaster.getToolClass());
            response.setNatoStockroomNumber(gtMaster.getNatoStockroomNumber());
            response.setLoantype(gtMaster.getLoantype());
            response.setIndustrialSecClass(gtMaster.getIndustrialSecClass());
            response.setCustodian(gtMaster.getCustodian());
            response.setInvDate(gtMaster.getInvDate());
            response.setInvRefDoc(gtMaster.getInvRefDoc());
            response.setInvRefDocDate(gtMaster.getInvRefDocDate());
            response.setInvPostDate(gtMaster.getInvPostDate());
            response.setToolQuantity(gtMaster.getToolQuantity());
            response.setCost(gtMaster.getCost());
            response.setExtendedCost(gtMaster.getExtendedCost());
            response.setFedSupplyCode(gtMaster.getFedSupplyCode());
            response.setFedSupplyClass(gtMaster.getFedSupplyClass());

        }

        return response;
    }

    public GtMasterPropertyRecordResponseDTO saveandupdateGtMasterPropertyRecord(GtMasterPropertyRecordRequestDTO req) throws Exception {
        GtMasterPropertyRecordResponseDTO response = new GtMasterPropertyRecordResponseDTO();

        //List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtMaster gtMaster = null;
        gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if (gtMaster == null) {
            response.setMessage("No RECORD FOUND WITH THIS TOOL NUM");

        } else {
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMaster.setOwningContract(req.getOwningContract());
            gtMaster.setContractAuthDoc(req.getContractAuthDoc());
            gtMaster.setContractAuthDate(req.getContractAuthDate());
            gtMaster.setContractPostDate(req.getContractPostDate());
            gtMaster.setOwningOrganization(req.getOwningOrganization());
            gtMaster.setOwningDepartment(req.getOwningDepartment());
            gtMaster.setUnitOfMeasure(req.getUnitOfMeasure());
            gtMaster.setWeight(req.getWeight());
            gtMaster.setToolClass(req.getToolClass());
            gtMaster.setNatoStockroomNumber(req.getNatoStockroomNumber());
            gtMaster.setLoantype(req.getLoantype());
            gtMaster.setIndustrialSecClass(req.getIndustrialSecClass());
            gtMaster.setCustodian(req.getCustodian());
            gtMaster.setInvDate(req.getInvDate());
            gtMaster.setInvRefDoc(req.getInvRefDoc());
            gtMaster.setInvRefDocDate(req.getInvRefDocDate());
            gtMaster.setInvPostDate(req.getInvPostDate());
            gtMaster.setToolQuantity(req.getToolQuantity());
            gtMaster.setCost(req.getCost());
            gtMaster.setExtendedCost(req.getExtendedCost());
            gtMaster.setFedSupplyCode(req.getFedSupplyCode());
            gtMaster.setFedSupplyClass(req.getFedSupplyClass());
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);

            copyProperties(req, response);
        }
        return response;

    }

    public GtTstStationResponseListDTO getGtTstStation(GtTstStationRequestDTO req) {
        GtTstStationResponseListDTO responseList = new GtTstStationResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtTstStation> gtTstStation = gtTstStationDAO.getGtTstStation(businessUnits, req);
        List<GtTstStationResponseDTO> gTstStationlist = new ArrayList<GtTstStationResponseDTO>();
        //GtMaster gtMaster = null;
        //gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        for (GtTstStation gtTstStn : gtTstStation) {
            GtTstStationResponseDTO response = new GtTstStationResponseDTO();
            // Need to get Tst Station List using a raw SQL query
            // because we are calling this getGtMaster method for each tst station record
            GtMaster subToolGtMaster = gtMasterDAO.getGtMaster(gtTstStn.getBusinessUnit(), gtTstStn.getSubToolNum());
            if (subToolGtMaster != null) {
                response.setGtTstStationPk(gtTstStn.getGtTstStationPk());
                response.setToolNum(gtTstStn.getToolNum());
                response.setSubToolNum(gtTstStn.getSubToolNum());
                response.setBusinessUnit(gtTstStn.getBusinessUnit());
                response.setLocation(subToolGtMaster.getLocation());
                response.setToolNumDesc(subToolGtMaster.getToolNumDesc());
                response.setGtStatusCode(subToolGtMaster.getGtStatusCode());
                response.setManufacturerSn(subToolGtMaster.getManufacturerSn());
                response.setPartNumber(subToolGtMaster.getPartNumber());
                response.setCalDueDate(subToolGtMaster.getCalDueDate());
                response.setGtype(subToolGtMaster.getGtype());
                response.setStockRoom(subToolGtMaster.getStockRoom());
                response.setLocationCode(subToolGtMaster.getLocationCode());
                response.setCustodian(subToolGtMaster.getCustodian());
                response.setOwningOrganization(subToolGtMaster.getOwningOrganization());
                response.setOwningDepartment(subToolGtMaster.getOwningDepartment());
                response.setLocationCmnts(subToolGtMaster.getLocationCmnts());
                response.setModelNum(subToolGtMaster.getModelNum());
                response.setRangeNum(subToolGtMaster.getRangeNum());
                response.setWhoModified(gtTstStn.getWhoModified());
                gTstStationlist.add(response);
            }
        }
        responseList.setGtTstStationList(gTstStationlist);
        return responseList;
    }

    boolean isValidSubToolNumber(GtTstStationRequestDTO req) {
        return !(gtTstStationDAO.alreadyExistInTstStation(req.getBusinessUnit(), req.getToolNum(), req.getSubToolNum()));
    }

    String getTstStationValidationMsg(List<String> notSavedSubToolList, Boolean singleSelecetion) {
        if (singleSelecetion) {
            return "TOOL_ASSET_IS_ALREADY_ASSOCIATED";
        } else {
            return PropertyUtil.getString("ATTEMPTED_TO_ADD_TOOL_NUMBERS_ALREADY_BEEN_INSERTED") +
                    " " + String.join(",", notSavedSubToolList);
        }
    }

    public GtTstStationResponseListDTO saveandupdateGtTstStation(GtTstStationRequestListDTO request) throws SQLException {
        GtTstStationResponseListDTO responseList = new GtTstStationResponseListDTO();
        String toolNum = request.getToolNum();
        List<String> notSavedSubToolList = new ArrayList<>();
        for (GtTstStationRequestDTO req : request.getGtTstStationRequestList()) {
            if (!toolNum.equals(req.getSubToolNum())) {
                req.setToolNum(toolNum);
                GtMaster gtMaster = new GtMaster();
                String whoModified = userInfo.getLoginId();
                Date dateModified = dateUtils.getCurrentUTCDate();
                gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getSubToolNum());

                GtTstStation gtTstStation = new GtTstStation();
                if (gtMaster.getLocation() != req.getLocation()) {
                    gtMaster.setLocation(req.getLocation());
                }
                // Tracks whether this iteration actually persisted a GT_TST_STATION change.
                // The GT_MASTER (sub asset) revision bump must only run when something changed,
                // otherwise we both bump the revision for no-ops and risk a redundant/failing
                // GT_MASTER update when the association already exists.
                boolean tstStationChanged = false;
                if (req.isIsDeleted()) {
                    gtTstStationDAO.deleteGtTstStation(req.getBusinessUnit(), req.getToolNum(), req.getSubToolNum());
                    gtMaster.setTestStationNum(null);
                    tstStationChanged = true;
                } else if (isValidSubToolNumber(req)) {
                    // alreadyExistInTstStation() (used by isValidSubToolNumber) only guards against
                    // the sub asset being attached to a DIFFERENT tool (NOT_IN toolNum). It cannot
                    // detect a same-tool re-add, so an existing (toolNum, subToolNum, businessUnit)
                    // would reach session.save() and crash on unique index GT_TST_STATION001.
                    // Catch the same-tool duplicate explicitly before inserting.
                    if (req.isIsNew()
                            && gtTstStationDAO.getGtTstStation(req.getBusinessUnit(), toolNum, req.getSubToolNum()) != null) {
                        notSavedSubToolList.add(req.getSubToolNum());
                    } else {
                        gtMaster.setTestStationNum(toolNum);
                        if (req.isIsNew()) {
                            gtTstStation = new GtTstStation(0, toolNum, req.getSubToolNum(), req.getBusinessUnit(), whoModified, dateModified, null);
                            gtTstStationDAO.saveOrUpdateGtTstStation(gtTstStation, req.isIsNew());
                        } else {
                            gtTstStation.setGtTstStationPk(req.getGtTstStationPk());
                            gtTstStation.setToolNum(toolNum);
                            gtTstStation.setSubToolNum(req.getSubToolNum());
                            gtTstStation.setBusinessUnit(req.getBusinessUnit());
                            gtTstStation.setWhoModified(whoModified);
                            gtTstStation.setDateModified(dateModified);
                            gtTstStationDAO.saveOrUpdateGtTstStation(gtTstStation, req.isIsNew());
                        }
                        tstStationChanged = true;
                    }
                } else {
                    notSavedSubToolList.add(req.getSubToolNum());
                }

                //update sub asset record only when the test station was actually changed
                if (tstStationChanged) {
                    gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
                    gtMaster.setWhoModified(whoModified);
                    gtMaster.setDateModified(dateModified);
                    gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
                }

                GtTstStationRequestDTO gtTstStationRequest = new GtTstStationRequestDTO();
                gtTstStationRequest.setToolNum(toolNum);
                gtTstStationRequest.setBusinessUnit(req.getBusinessUnit());
                GtTstStationResponseListDTO gtTstStationResponseList = getGtTstStation(gtTstStationRequest);
                responseList.setGtTstStationList(gtTstStationResponseList.getGtTstStationList());

            } else {
                responseList.setMessage("SUB_TOOL_NUM_SAME_AS_TOOLNUM_ERROR");
            }
        }
        if (request.getSingleSelection() != null && notSavedSubToolList.size() > 0) {
            responseList.setMessage(getTstStationValidationMsg(notSavedSubToolList, request.getSingleSelection()));
        }
        return responseList;
    }

    public GtStdUsedResponeListDTO getGtStdUsed(GtStdUsedRequestDTO req) {
        GtStdUsedResponeListDTO responseList = new GtStdUsedResponeListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtStdUsed> gtStdUsed = gtStdUsedDAO.getGtStdUsed(businessUnits, req.getToolNum());
        List<GtStdUsedResponeDTO> gtStdUsedList = new ArrayList<GtStdUsedResponeDTO>();
        GtMaster stdGtMaster = null;
        for (GtStdUsed gtstdused : gtStdUsed) {
            GtStdUsedResponeDTO response = new GtStdUsedResponeDTO();
            stdGtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), gtstdused.getStdToolNum());
            response.setGtStdUsedPk(gtstdused.getGtStdUsedPk());
            response.setToolNum(gtstdused.getToolNum());
            response.setStdToolNum(gtstdused.getStdToolNum());
            response.setAppliesToCalibration(gtstdused.getAppliesToCalibration());
            response.setAppliesToPm(gtstdused.getAppliesToPm());
            response.setBusinessUnit(gtstdused.getBusinessUnit());
            response.setToolNumDesc(stdGtMaster.getToolNumDesc());
            response.setGtype(stdGtMaster.getGtype());
            response.setStockRoom(stdGtMaster.getStockRoom());
            response.setLocation(stdGtMaster.getLocation());
            response.setCalDueDate(stdGtMaster.getCalDueDate());
            response.setGtStatusCode(stdGtMaster.getGtStatusCode());
            response.setManufacturerSn(stdGtMaster.getManufacturerSn());
            response.setPartNumber(stdGtMaster.getPartNumber());
            response.setLocationCode(stdGtMaster.getLocationCode());
            response.setCustodian(stdGtMaster.getCustodian());
            response.setOwningOrganization(stdGtMaster.getOwningOrganization());
            response.setOwningDepartment(stdGtMaster.getOwningDepartment());
            response.setOwningContract(stdGtMaster.getOwningContract());
            response.setLocationCmnts(stdGtMaster.getLocationCmnts());
            response.setModelNum(stdGtMaster.getModelNum());
            response.setRangeNum(stdGtMaster.getRangeNum());
            response.setCategory(stdGtMaster.getCategory());
            response.setCalUses(stdGtMaster.getCalUses());
            response.setCalIntOrExt(stdGtMaster.getCalIntOrExt());
            response.setRecalcCalStatusDate(stdGtMaster.getRecalcCalStatusDate());
            response.setLastCalBy(stdGtMaster.getLastCalBy());
            response.setFixedAssetNumber(stdGtMaster.getFixedAssetNumber());
            response.setCalStatus(stdGtMaster.getCalStatus());
            response.setUseAsTstStation(stdGtMaster.getUseAsTstStation());
            response.setToolFamily(stdGtMaster.getToolFamily());
            response.setSkillLevel(stdGtMaster.getSkillLevel());
            response.setStatusCodeDate(stdGtMaster.getStatusCodeDate());
            response.setLastCalBy(stdGtMaster.getLastCalBy());
            response.setPartRevision(stdGtMaster.getPartRevision());
            gtStdUsedList.add(response);

        }
        responseList.setGtStdUsedResponeList(gtStdUsedList);
        return responseList;

    }

    boolean isValidStdAssetNumber(GtStdUsedRequestDTO req, GtStdUsedResponeListDTO responseList) {
        if (req.isIsDeleted()) {
            return true;
        }
        FindFormAssetNumberRequestDTO request = new FindFormAssetNumberRequestDTO();
        request.setBusinessUnit(req.getBusinessUnit());
        request.setToolNum(req.getStdToolNum());
        List<GtMaster> response = gtMasterDAO.findAssetNumberList(request, "A", new ArrayList<>());
        if (response.size() == 0) {
            responseList.setMessage("INVALID_ASSET_NUMBER");
            return false;
        }

        if (!("T".equals(response.get(0).getCalStandard()))) {
            responseList.setMessage("ENTER_STANDARD_ASSET_NUMBER");
            return false;
        }

        if (!response.get(0).getGtype().equals(req.getGtype()) || !response.get(0).getStockRoom().equals(req.getStockRoom())) {
            responseList.setMessage("PLEASE_ENTER_A_VALID_STANDARD_ASSET_NUMBER_FROM_THE_CURRENTLY_SELECTED_STOCK_ROOM_ASSET_TYPE_COMBINATION");
            return false;
        }
        return true;
    }

    public GtAssetToStockRoomResponseDTO saveUpdateDeleteAssetToStockRoomRel(GtAssetToStockRoomSaveUpdateDeleteRequestDTO request) {
        GtAssetToStockRoomResponseDTO response = new GtAssetToStockRoomResponseDTO();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        List<GtAssetToStockRoomDTO> assetToStockRoomLocationList = request.getAssetToStockRoomLocationList();
        for (GtAssetToStockRoomDTO gtAssetToStockRoom : assetToStockRoomLocationList) {
            GtAssetToStockRoomRel gtAssetToStockRoomRel = gtAssetToStockRoomRelDAO.getGtAssetToStockRoomRel(
                    request.getToolNum(),
                    gtAssetToStockRoom.getStockRoom(),
                    gtAssetToStockRoom.getGtype(),
                    gtAssetToStockRoom.getLocation(),
                    businessUnitList
            );
            if (!request.isDeleting() && gtAssetToStockRoomRel != null) {
                response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
                return response;
            } else if (request.isDeleting() && gtAssetToStockRoomRel == null) {
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            }
            if (request.isDeleting()) {
                gtAssetToStockRoomRelDAO.deleteObject(gtAssetToStockRoomRel);
            } else {
                gtAssetToStockRoomRel = new GtAssetToStockRoomRel();
                copyProperties(gtAssetToStockRoom, gtAssetToStockRoomRel);
                gtAssetToStockRoomRel.setToolNum(request.getToolNum());
                gtAssetToStockRoomRelDAO.saveUpdateGtAssetToStockRoomRel(gtAssetToStockRoomRel);
            }
        }
        return response;
    }

    public GtAssetToStockRoomSaveUpdateDeleteRequestDTO getGtAssetToStockRoomRelationList(GtAssetToStockRoomDTO request) {
        GtAssetToStockRoomSaveUpdateDeleteRequestDTO response = new GtAssetToStockRoomSaveUpdateDeleteRequestDTO();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        response.setAssetToStockRoomLocationList(gtAssetToStockRoomRelDAO.getGtAssetToStockRoomRelationList(
                request.getToolNum(),
                request.getStockRoom(),
                request.getGtype(),
                businessUnitList
        ));
        return response;
    }

    public GtStdUsedResponeListDTO saveAndUpdareGtStdUsed(GtStdUsedRequestListDTO request) throws SQLException {
        GtStdUsedResponeListDTO responseList = new GtStdUsedResponeListDTO();
        String toolNum = request.getToolNum();
        GtMaster gtMaster = null;
        gtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), toolNum);
        String whoModified = userInfo.getLoginId();
        for (GtStdUsedRequestDTO req : request.getGtStdUsedRequestList()) {
            GtStdUsed gtStdUsed = null;
            req.setStockRoom(gtMaster.getStockRoom());
            req.setGtype(gtMaster.getGtype());
            gtMaster.setToolNumDesc(req.getToolNumDesc());
            gtMaster.setGtype(req.getGtype());
            gtMaster.setStockRoom(req.getStockRoom());
            gtMaster.setLocation(req.getLocation());
            gtMaster.setCalDueDate(req.getCalDueDate());
            gtMaster.setGtStatusCode(req.getGtStatusCode());
            gtMaster.setManufacturerSn(req.getManufacturerSn());
            gtMaster.setPartNumber(req.getPartNumber());
            gtMaster.setLocationCode(req.getLocationCode());
            gtMaster.setCustodian(req.getCustodian());
            gtMaster.setOwningOrganization(req.getOwningOrganization());
            gtMaster.setOwningDepartment(req.getOwningDepartment());
            gtMaster.setOwningContract(req.getOwningContract());
            gtMaster.setLocationCmnts(req.getLocationCmnts());
            gtMaster.setModelNum(req.getModelNum());
            gtMaster.setRangeNum(req.getRangeNum());
            gtMaster.setCategory(req.getCategory());
            gtMaster.setCalUses(req.getCalUses());
            gtMaster.setCalIntOrExt(req.getCalIntOrExt());
            gtMaster.setRecalcCalStatusDate(req.getRecalcCalStatusDate());
            gtMaster.setLastCalBy(req.getLastCalBy());
            gtMaster.setFixedAssetNumber(req.getFixedAssetNumber());
            gtMaster.setCalStatus(req.getCalStatus());
            gtMaster.setUseAsTstStation(req.getUseAsTstStation());
            gtMaster.setToolFamily(req.getToolFamily());
            gtMaster.setSkillLevel(req.getSkillLevel());
            gtMaster.setStatusCodeDate(req.getStatusCodeDate());
            gtMaster.setLastCalBy(req.getLastCalBy());
            gtMaster.setPartRevision(req.getPartRevision());

            if (isValidStdAssetNumber(req, responseList)) {
                if (req.isIsNew()) {
                    gtStdUsed = new GtStdUsed(0, toolNum, req.getStdToolNum(), req.getAppliesToCalibration(), req.getAppliesToPm(), null, whoModified, null, req.getBusinessUnit());
                    gtStdUsedDAO.saveOrUpdate(gtStdUsed, req.isIsNew());
                    //    gtMasterDAO.saveOrUpdate(gtMaster, req.isIsNew());
                } else if (req.isIsDeleted()) {
                    gtStdUsedDAO.deleteGtStdUsed(req.getBusinessUnit(), req.getToolNum(), req.getStdToolNum());
                } else {
                    gtStdUsed = gtStdUsedDAO.getGtStdUsed(req.getGtStdUsedPk());
//                gtStdUsed.setToolNum(toolNum);
                    gtStdUsed.setStdToolNum(req.getStdToolNum());
                    gtStdUsed.setAppliesToCalibration(req.getAppliesToCalibration());
                    gtStdUsed.setAppliesToPm(req.getAppliesToPm());
                    gtStdUsed.setBusinessUnit(req.getBusinessUnit());
                    gtStdUsed.setDateModified(dateUtils.getCurrentUTCDate());
                    gtStdUsed.setWhoModified(whoModified);
                    gtStdUsedDAO.saveOrUpdate(gtStdUsed, req.isIsNew());
                    //  gtMasterDAO.saveOrUpdate(gtMaster, false);
                }
            }
            GtStdUsedRequestDTO gtStdUsedRequestDTO = new GtStdUsedRequestDTO();
            gtStdUsedRequestDTO.setToolNum(toolNum);
            gtStdUsedRequestDTO.setBusinessUnit(req.getBusinessUnit());
            GtStdUsedResponeListDTO gtStdUsedResponeListDTO = getGtStdUsed(gtStdUsedRequestDTO);
            responseList.setGtStdUsedResponeList(gtStdUsedResponeListDTO.getGtStdUsedResponeList());
        }
        return responseList;

    }

    public GtCommCritResponseDTO deleteGtCommCrit(GtCommCritRequestDTO req) {
        GtCommCritResponseDTO response = new GtCommCritResponseDTO();
        List<String> businessUnit = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtCommCrit gtCommCrit = null;
        gtCommCrit = gtCommCritDAO.getCommonCalibration(req.getCritCode(), businessUnit);
        if (gtCommCrit == null) {
            response.setMessage("NO RECORD FOUND WITH THIS CRITCODE");
        }
        //Check Relations Not allowed to delete if active relation exists.
        List<GtCommToCrit> commToCritList = gtCommToCritDAO.getCommonRelation(businessUnit, new GtCommToCritRequestDTO(req.getCritCode()));
        if (commToCritList != null && commToCritList.size() > 0) {
            response.setMessage("ACTIVE_RELATION_CRITERIA_DELETE_WARNING");
            return response;
        }
        gtCommCritDAO.deleteCommonCalibration(gtCommCrit);
        copyProperties(req, response);
        return response;
    }

    public GtCalCriteriaSpecificCalibrationResponseDTO deleteGtSpecificCriteria(GtCalCriteriaSpecificCalibrationRequestDTO req) {
        GtCalCriteriaSpecificCalibrationResponseDTO response = new GtCalCriteriaSpecificCalibrationResponseDTO();
        List<String> businessUnit = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        if(req.isActive()) {
            GtCalCriteriahst gtCalCriteriahst = gtCalCriteriaSpecificDAO.getSpecCalibrationHistHighestRevision(businessUnit, req.getCritSn());
            String[] excludedProperties = {"gtCalCriteriahstPk", "gtCalCriteriaPk"};
            GtCalCriteria gtCalCriteria = new GtCalCriteria();
            copyProperties(gtCalCriteriahst, gtCalCriteria, excludedProperties);
            gtCalCriteria.setCritRev(gtCalCriteria.getCritRev() + 1);
            // A previously-inactivated ("old") criteria may still have a live GT_CAL_CRITERIA row.
            // Update that row instead of inserting a new one, otherwise the unique index on
            // (CRIT_SN, BUSINESS_UNIT) is violated. Newly created criteria are deleted on
            // inactivation and so have no live row, leaving them on the insert path. (Bug 2643607)
            GtCalCriteria existingCriteria = gtCalCriteriaSpecificDAO.getSpecificCalibrationByCritSn(businessUnit, req.getCritSn());
            boolean isNewRecord = isNull(existingCriteria);
            if (!isNewRecord) {
                gtCalCriteria.setGtCalCriteriaPk(existingCriteria.getGtCalCriteriaPk());
            }
            gtCalCriteriaSpecificDAO.saveOrUpdate(gtCalCriteria, isNewRecord, null,
                    !isNull(gtCalCriteria.getInstMtsn()) ? gtCalCriteria.getInstMtsn() : 0L);
        } else {
            GtCalCriteria gtCalCriteria = null;
            gtCalCriteria = gtCalCriteriaSpecificDAO.getSpecificCalibrationByCritSn(businessUnit, req.getCritSn());
            if (gtCalCriteria == null) {
                response.setMessage("NO RECORD FOUND WITH THIS CRITCODE");
            }
            gtCalCriteriaSpecificDAO.deleteGtSpecCriteria(gtCalCriteria);
        }
        copyProperties(req, response);
        return response;
    }

    public GtVendUseResponseListDTO getVendUse(GtVendUseRequestDTO req) {
        GtVendUseResponseListDTO response = new GtVendUseResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtVendUse> venduse = gtVendUseDAO.getVendUse(businessUnits, req);
        List<GtVendUseResponseDTO> venduseList = new ArrayList<GtVendUseResponseDTO>();
        for (GtVendUse vu : venduse) {
            GtVendUseResponseDTO gtVendUseResponseDTO = new GtVendUseResponseDTO();
            copyProperties(vu, gtVendUseResponseDTO);

            venduseList.add(gtVendUseResponseDTO);
        }
        response.setGtVendUseList(venduseList);
        return response;
    }

    public GtVendUseResponseDTO saveOrUpdateVendUse(GtVendUseRequestDTO req) throws Exception {
        GtVendUseResponseDTO response = new GtVendUseResponseDTO();
        GtVendUse gtVendUse = new GtVendUse();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtVendUse = gtVendUseDAO.getVendUse(req.getToolNum(), businessUnits);
        GtVendUse newGtVendUse = new GtVendUse();
        if (gtVendUse != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_GT_VEND_USE");
        } else {

            if (req.isIsNew()) {
                copyProperties(req, newGtVendUse);
                gtVendUseDAO.saveOrUpdateVendUse(newGtVendUse, req.isIsNew());
            } else {
                copyProperties(req, gtVendUse);
                gtVendUseDAO.saveOrUpdateVendUse(gtVendUse, req.isIsNew());
            }
        }
        copyProperties(gtVendUse, response);

        return response;

    }

    public GtCommToCritResponseDTO deleteGtCommToCrit(GtCommToCritRequestDTO req) {
        GtCommToCritResponseDTO response = new GtCommToCritResponseDTO();
        List<String> businessUnit = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtCommToCrit gtCommToCrit = null;
        gtCommToCrit = gtCommToCritDAO.getCommonRelation(req.getCritCode(), req.getCommRefNum(), businessUnit);
        if (gtCommToCrit == null) {
            response.setMessage("NO RECORD FOUND WITH THIS CRITCODE");
        }
        gtCommToCritDAO.deleteCommonCalibration(gtCommToCrit);
        copyProperties(req, response);
        return response;

    }

    public CriteriaStatusListResponseDTO getCriteriaStatusList(CriteriaStatusListRequestDTO request) throws Exception {
        CriteriaStatusListResponseDTO response = new CriteriaStatusListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setCriteriaStatusList(gOperationStatusDAO.getCriteriaStatusList(request.getCriteriaStatus(), request.getrStatus(), businessUnits));
        return response;
    }

    @Transactional
    public CriteriaStatusUpdateResponseDTO updateSaveCriteriaStatus(CriteriaStatusUpdateRequestDTO request) throws Exception {
        CriteriaStatusUpdateResponseDTO response = new CriteriaStatusUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        if (request.isIsNew() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GOperationStatus.class,
                    "statusCode",
                    request.getCriteriaStatus().getStatusCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GOperationStatus operationStatus = new GOperationStatus();
        if (request.isIsNew()) {
            operationStatus.setRevision(0);
            operationStatus.setRStatus("A");
            operationStatus.setBusinessUnit(request.getBusinessUnit());
        } else {
            operationStatus = gOperationStatusDAO.getCriteriaStatus(request.getCriteriaStatus().getStatusCode(), request.getBusinessUnit());
        }

        String[] exclude = {"gOperationStatusPk", "revision", "rStatus", "RStatus", "rstatus", "whoModified", "dateModified", "businessUnit"};
        copyProperties(request.getCriteriaStatus(), operationStatus, exclude);

        operationStatus.setDateModified(utilDAO.getCurrentUTCDate());
        String whoModified = userInfo.getLoginId();
        operationStatus.setWhoModified(whoModified);
        operationStatus.setRevision(operationStatus.getRevision() + 1L);

        gOperationStatusDAO.saveCriteriaStatus(session, operationStatus);

        response.setCriteriaStatus(operationStatus);

        return response;
    }

    public CriteriaStatusHistResponseDTO getCriteriaStatusHist(CriteriaStatusHistRequestDTO req) {
        CriteriaStatusHistResponseDTO response = new CriteriaStatusHistResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setCriteriaStatusHist(gOperationStatusDAO.getCriteriaStatusHist(req.getStatusCode(), businessUnits));
        return response;
    }

    @Transactional
    public BaseDTO deleteOrReactivateCriteriaStatus(CriteriaStatusDeleteOrReactivateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        GOperationStatus record = gOperationStatusDAO.getCriteriaStatus(request.getCriteriaStatus().getStatusCode(), request.getBusinessUnit());

        if (record != null) {
            if ("I".equals(record.getRStatus())) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GOperationStatus.class,
                        "statusCode",
                        request.getCriteriaStatus().getStatusCode(),
                        request.getBusinessUnit(),
                        false,
                        true
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if ("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setDateModified(dateUtils.getCurrentUTCDate());
            record.setWhoModified(userInfo.getLoginId());
            session.update(record);
        } else {
            response.setMessage("CRITERIA_STATUS_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public ClassCodeListResponseDTO getClassCodeList(ClassCodeListRequestDTO request) throws Exception {
        ClassCodeListResponseDTO response = new ClassCodeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setClassCodeList(gClassCodeDAO.getClassCodeList(request.getClassification(), request.getDescription(), request.getClassCriticalityCode(), request.getrStatus(), businessUnits));
        return response;
    }

    public ClassCodeUpdateResponseDTO updateSaveClassCode(ClassCodeUpdateRequestDTO request) throws Exception {
        ClassCodeUpdateResponseDTO response = new ClassCodeUpdateResponseDTO();

        if (request.isIsNew() == true || request.isReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GClassCode.class,
                    "classification",
                    request.getClassCode().getClassification(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        gClassCodeDAO.saveOrUpdate(request.getClassCode());
        GClassCodeExt ext = new GClassCodeExt();
        copyProperties(request.getClassCode(), ext);
        ext.setDateRevised(dateUtils.getCurrentUTCDate());
        ext.setRevisedBy(userInfo.getLoginId());
        gClassCodeDAO.saveOrUpdate(ext);
        response.setClassCode(gClassCodeDAO.getClassCode(request.getClassCode().getClassification(), request.getBusinessUnit()));
        response.getClassCode().setRevisedBy(ext.getRevisedBy());
        response.getClassCode().setDateRevised(ext.getDateRevised());

        return response;
    }

    public ManufacturerUpdateResponseDTO getManufacturer(ManufacturerRequestDTO request) throws Exception {
        ManufacturerUpdateResponseDTO response = new ManufacturerUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturer manufacturer = gManufacturerDAO.getManufacturer(request.getManufacturer(), businessUnits);
        response.setManufacturer(manufacturer);
        return response;
    }

    public ManufacturerListResponseDTO getManufacturerList(FindFormManufacturerRequestDTO request) throws Exception {
        ManufacturerListResponseDTO response = new ManufacturerListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setManufacturer(gManufacturerDAO.getManufacturerListWeb(businessUnits, request));
        return response;
    }

    public ManufacturerUpdateResponseDTO updateSaveManufacturer(ManufacturerUpdateRequestDTO request) throws Exception {
        ManufacturerUpdateResponseDTO response = new ManufacturerUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturer manufacturer = gManufacturerDAO.getManufacturer(request.getManufacturer().getManufacturer(), businessUnits);
        if (manufacturer != null && request.isIsNew()) {
            response.setMessage("DUPLICATE_MANUFACTURER");
        } else {
            gManufacturerDAO.saveOrUpdate(request.getManufacturer());
            manufacturer = gManufacturerDAO.getManufacturer(request.getManufacturer().getManufacturer(), businessUnits);
            GManufacturerExt ext = new GManufacturerExt();
            copyProperties(manufacturer, ext);
            ext.setEnterpriseIdentifier(request.getManufacturer().getEnterpriseIdentifier());
            ext.setIssuingAgencyCode(request.getManufacturer().getIssuingAgencyCode());
            gManufacturerDAO.saveOrUpdate(ext);
            response.setManufacturer(gManufacturerDAO.getManufacturer(request.getManufacturer().getManufacturer(), businessUnits));
            response.getManufacturer().setIssuingAgencyCode(ext.getIssuingAgencyCode());
            response.getManufacturer().setEnterpriseIdentifier(ext.getEnterpriseIdentifier());
        }

        return response;
    }

    public ProjectUpdateResponseDTO updateSaveProject(ProjectUpdateRequestDTO request) throws Exception {
        ProjectUpdateResponseDTO response = new ProjectUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GProject contract = projectDAO.getProject(request.getContract().getProject(), businessUnits);
        if (contract != null && request.isIsNew()) {
            response.setMessage("DUPLICATE_PROJECT");
        } else {
            request.getContract().setDateModified(dateUtils.getCurrentUTCDate());
            request.getContract().setWhoModified(userInfo.getLoginId());
            projectDAO.saveOrUpdate(request.getContract());
            response.setContract(projectDAO.getProject(request.getContract().getProject(), businessUnits));
        }

        return response;
    }

    public StandardTextListResponseDTO getStandardTextList(StandardTextListRequestDTO request) throws Exception {
        StandardTextListResponseDTO response = new StandardTextListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GStandardText> stdTextList = gStandardTextDAO.getCriteriaStatusList(request.getStandardText(), request.getrStatus(), businessUnits);
        if (!isNullorEmpty(request.getModule())) {
            switch (request.getModule()) {
                case "CA":
                    List<CaTypeStdLnRelDTO> relList = caTypeDao.getCaTypeStdLnRelList(request.getType(), businessUnits);
                    List<String> relString = relList.stream()
                            .map(object -> object.getMessagenum())
                            .collect(Collectors.toList());
                    Iterator<GStandardText> it = stdTextList.iterator();
                    while (it.hasNext()) {
                        GStandardText ls = it.next();
                        if (!relString.contains(ls.getShortDesc())) {
                            it.remove();
                        }
                    }
                    break;
                default:
                    break;
            }
        }
        response.setStandardTextList(stdTextList);
        return response;
    }

    public StandardTextListResponseDTO getStandardTextListForCa(StandardTextListRequestDTO request) throws Exception {
        StandardTextListResponseDTO response = new StandardTextListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setStandardTextList(gStandardTextDAO.getStandardTextListForCa(request.getStandardText(), request.getrStatus(), businessUnits));
        return response;
    }

    public StandardTextUpdateResponseDTO updateSaveStandardText(StandardTextUpdateRequestDTO req) throws SQLException, Exception, InvalidParameterException {
        StandardTextUpdateResponseDTO response = new StandardTextUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GStandardText> standardTextList = gStandardTextDAO.getStandardTextList(req.getStandardText().getShortDesc(), businessUnits);
        if (!standardTextList.isEmpty() && req.isIsNew() == true) {
            response.setMessage("DUPLICATE_STANDARD_TEXT_DESCRIPTION");
        } else {
            if (req.isTextUpdated() == true) {
                req.getStandardText().setStandardTextMtsn(memoService.saveMemoHtml("G", req.getStandardText().getBusinessUnit(), req.getMemoText(), req.getStandardText().getStandardTextMtsn()));
            }
            req.getStandardText().setWhoModified(userInfo.getLoginId());
            req.getStandardText().setDateModified(dateUtils.getCurrentUTCDate());
            Long uniquesn = gStandardTextDAO.updateSaveStandardText(req.getStandardText(), req.isIsNew());
            response.setStandardText(gStandardTextDAO.getStandardText(req.getStandardText().getBusinessUnit(), uniquesn));
        }
        return response;
    }

    public InspectionLevelListResponseDTO getInspectionLevelList(InspectionLevelListRequestDTO request) throws Exception {
        InspectionLevelListResponseDTO response = new InspectionLevelListResponseDTO();
        List<GSampleLevels> sampleLevels = gSampleLevelsDAO.getInspectionLevelList(request.getBusinessUnit(), request.getInspectionLevel(), request.getInspLevelName());
        List<GSampleLevelsDTO> sampleLevelDTO = new ArrayList<>();
        for (GSampleLevels tempLevel : sampleLevels) {
            GSampleLevelsDTO tempDTO = new GSampleLevelsDTO();
            copyProperties(tempLevel, tempDTO);
            GSampleLevelsExt ext = gSampleLevelsDAO.getInspectionLevelExt(tempDTO.getGSampleLevelsPk(), tempDTO.getBusinessUnit());
            if (ext != null) {
                tempDTO.setDateRevised(ext.getDateRevised());
                tempDTO.setRevisedBy(ext.getRevisedBy());
            }
            sampleLevelDTO.add(tempDTO);
        }
        response.setInspectionLevelList(sampleLevelDTO);
        return response;
    }

    public InspectionLevelUpdateResponseDTO updateSaveInspectionLevel(InspectionLevelUpdateRequestDTO request) throws Exception {
        InspectionLevelUpdateResponseDTO response = new InspectionLevelUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GSampleLevels sample = gSampleLevelsDAO.getInspectionLevel(businessUnitList, request.getInspectionLevel().getInspectionLevel());
        if (sample != null && request.isIsNew()) {
            response.setMessage("DUPLICATE_INSPECTION_LEVEL");
        } else if (request.isIsDeleting()) {
            GSampleLevels sampleLevel = new GSampleLevels();
            copyProperties(request.getInspectionLevel(), sampleLevel);
            GSampleLevelsExt ext = gSampleLevelsDAO.getInspectionLevelExt(sampleLevel.getGSampleLevelsPk(), sampleLevel.getBusinessUnit());
            gSampleLevelsDAO.deleteObject(sampleLevel);
            if (ext != null) {
                gSampleLevelsDAO.deleteObject(ext);
            }
        } else {
            GSampleLevels sampleLevel = new GSampleLevels();
            copyProperties(request.getInspectionLevel(), sampleLevel);
            gSampleLevelsDAO.saveOrUpdate(sampleLevel);
            GSampleLevelsExt ext = new GSampleLevelsExt();
            sampleLevel = gSampleLevelsDAO.getInspectionLevel(sampleLevel.getBusinessUnit(), sampleLevel.getInspectionLevel());
            copyProperties(sampleLevel, ext);
            ext.setDateRevised(dateUtils.getCurrentUTCDate());
            ext.setRevisedBy(userInfo.getLoginId());
            gSampleLevelsDAO.saveOrUpdate(ext);

            GSampleLevelsDTO responseLevels = new GSampleLevelsDTO();
            copyProperties(sampleLevel, responseLevels);
            responseLevels.setDateRevised(ext.getDateRevised());
            responseLevels.setRevisedBy(ext.getRevisedBy());
            response.setInspectionLevel(responseLevels);
        }

        return response;
    }

    public CostWorkTypeListResponseDTO getCostWorkTypeList(CostWorkTypeListRequestDTO request) {
        CostWorkTypeListResponseDTO response = new CostWorkTypeListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setCostWorkTypeList(chCostWorkTypeDAO.getCostWorkTypeList(request.getCostWorkType(), businessUnits, request.getrStatus()));
        return response;
    }

    public CostWorkTypeUpdateResponseDTO updateSaveCostWorkType(CostWorkTypeUpdateRequestDTO request) throws Exception {
        CostWorkTypeUpdateResponseDTO response = new CostWorkTypeUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(ChCostWorkType.class,
                    "costWorkType", request.getCostWorkType().getCostWorkType(), request.getBusinessUnit(),
                    request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getCostWorkType().setRevisedBy(userInfo.getLoginId());
        request.getCostWorkType().setDateRevised(dateUtils.getCurrentUTCDate());
        chCostWorkTypeDAO.saveOrUpdate(request.getCostWorkType());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<ChCostWorkType> currentCostWorkType = chCostWorkTypeDAO.getCostWorkTypeList(request.getCostWorkType(),
                currentBusinessUnit, request.getCostWorkType().getRStatus());
        response.setCostWorkType(currentCostWorkType.get(0));
        return response;
    }

    public SampleMethodListResponseDTO getSampleMethodList(SampleMethodListRequestDTO request) throws Exception {
        SampleMethodListResponseDTO response = new SampleMethodListResponseDTO();
        List<GSamplePlansDTO> samplePlanDTO = new ArrayList<>();
        List<String> buList;
        if("T".equalsIgnoreCase(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GSamplePlans> samplePlans = gSamplePlanDAO.getSamplePlanList(buList, request.getPlanCode(), request.getPlanName(), request.getPlanOrder(), request.getAppliesToRi(), request.getAppliesToIp());
        for (GSamplePlans tempLevel : samplePlans) {
            GSamplePlansDTO tempDTO = new GSamplePlansDTO();
            copyProperties(tempLevel, tempDTO);
            GSamplePlansExt ext = gSamplePlanDAO.getSamplePlanExt(tempDTO.getGSamplePlansPk(), tempDTO.getBusinessUnit());
            if (ext != null) {
                tempDTO.setDateRevised(ext.getDateRevised());
                tempDTO.setRevisedBy(ext.getRevisedBy());
            }
            samplePlanDTO.add(tempDTO);
        }
        response.setSampleMethodList(samplePlanDTO);
        return response;
    }

    public SampleMethodListResponseDTO getFullSampleMethodList(SampleMethodListRequestDTO request) throws Exception {
        SampleMethodListResponseDTO response = new SampleMethodListResponseDTO();
        List<String> buList;
        if("T".equalsIgnoreCase(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GSamplePlans> samplePlans = gSamplePlanDAO.getFullSamplePlanList(
                buList, request.getBusinessUnit(), request.getPlanCode(), request.getPlanName(),
                request.getPlanOrder(), request.getAppliesToRi(), request.getAppliesToIp()
        );

        List<GSamplePlansDTO> samplePlanDTO = new ArrayList<>();
        for (GSamplePlans tempLevel : samplePlans) {
            GSamplePlansDTO tempDTO = new GSamplePlansDTO();
            copyProperties(tempLevel, tempDTO);
            if (tempDTO.getGSamplePlansPk() != 0) {
                GSamplePlansExt ext = gSamplePlanDAO.getSamplePlanExt(tempDTO.getGSamplePlansPk(), tempDTO.getBusinessUnit());
                if (ext != null) {
                    tempDTO.setDateRevised(ext.getDateRevised());
                    tempDTO.setRevisedBy(ext.getRevisedBy());
                }
            }
            samplePlanDTO.add(tempDTO);
        }
        response.setSampleMethodList(samplePlanDTO);
        return response;
    }

    public SampleMethodUpdateResponseDTO updateSaveSampleMethod(SampleMethodUpdateRequestDTO request) throws Exception {
        SampleMethodUpdateResponseDTO response = new SampleMethodUpdateResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getSampleMethod().getBusinessUnit());
        List<GSamplePlans> samples = gSamplePlanDAO.getSamplePlanList(
                Collections.singletonList(request.getSampleMethod().getPlanCode()),
                buList);

        if (!(isNull(samples) || samples.isEmpty()) && request.isIsNew()) {
            response.setMessage("DUPLICATE_SAMPLE_METHOD");
        } else if (request.isIsDeleting()) {
            GSamplePlans samplePlan = new GSamplePlans();
            copyProperties(request.getSampleMethod(), samplePlan);
            GSamplePlansExt ext = gSamplePlanDAO.getSamplePlanExt(samplePlan.getGSamplePlansPk(), samplePlan.getBusinessUnit());
            gSamplePlanDAO.deleteObject(samplePlan);
            if (ext != null) {
                gSamplePlanDAO.deleteObject(ext);
            }
        } else {
            GSamplePlans samplePlan = new GSamplePlans();
            copyProperties(request.getSampleMethod(), samplePlan);
            if(samplePlan.getTipDefault() == null) {
                samplePlan.setTipDefault("F");
            }
            gSamplePlanDAO.saveOrUpdate(samplePlan);
            GSamplePlansExt ext = new GSamplePlansExt();
            samplePlan = gSamplePlanDAO.getSamplePlan(samplePlan.getBusinessUnit(), samplePlan.getPlanCode());
            copyProperties(samplePlan, ext);
            ext.setDateRevised(dateUtils.getCurrentUTCDate());
            ext.setRevisedBy(userInfo.getLoginId());
            gSamplePlanDAO.saveOrUpdate(ext);

            GSamplePlansDTO responsePlan = new GSamplePlansDTO();
            copyProperties(samplePlan, responsePlan);
            responsePlan.setDateRevised(ext.getDateRevised());
            responsePlan.setRevisedBy(ext.getRevisedBy());
            response.setSampleMethod(responsePlan);
        }

        return response;
    }

    public GetInspToLotQtyListResponseDTO getInspToLotQtyList(GetInspToLotQtyListRequestDTO request) {
        GetInspToLotQtyListResponseDTO response = new GetInspToLotQtyListResponseDTO();
        //List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GSampleLettersDTO> sampleLettersList = new ArrayList<>();
        List<GSampleLetters> letterList = gSampleLettersDAO.getGSampleLettersList(Arrays.asList(request.getBusinessUnit()), request.getInspectionLevel());
        for (GSampleLetters temp : letterList) {
            GSampleLettersDTO mergedRecord = new GSampleLettersDTO();
            BeanUtils.copyProperties(temp, mergedRecord);
            GSampleLettersExt ext = gSampleLettersDAO.getGSampleLettersExt(mergedRecord.getBusinessUnit(), mergedRecord.getgSampleLettersPk());
            if (ext != null) {
                mergedRecord.setDateRevised(ext.getDateRevised());
                mergedRecord.setRevisedBy(ext.getRevisedBy());
            }
            sampleLettersList.add(mergedRecord);
        }

        response.setSampleLetterList(sampleLettersList);
        return response;
    }

    public GetInspToLotQtyListResponseDTO InspToLotQtySaveOrUpdate(InspToLotQtySaveOrUpdateRequestDTO request) throws SQLException {
        GetInspToLotQtyListResponseDTO response = new GetInspToLotQtyListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GSampleLetters letter = getGSampleLettersData(businessUnitList, request.getInspectionLevel(), request.getSampleLetter().getCodeLetter(), request.getSampleLetter().getgSampleLettersPk());

        if (request.isIsNew() && letter != null && !request.isUseHistory()) {
            //duplicate record already exists in history
            response.setMessage("DUPLICATE_LOT_EXISTS_REACTIVATE");
            return response;
        } else if (request.isIsNew() && letter != null && request.isUseHistory()) {
            //use history record ... which is the only option for using the same lot code
            letter.setrStatus("A");
            BeanUtils.copyProperties(request.getSampleLetter(), letter, "gSampleLettersPk");
            gSampleLettersDAO.saveOrUpdate(letter);
            GSampleLettersExt extLetter = new GSampleLettersExt();
            BeanUtils.copyProperties(letter, extLetter);
            extLetter.setDateRevised(dateUtils.getCurrentUTCDate());
            extLetter.setRevisedBy(userInfo.getLoginId());
            gSampleLettersDAO.saveOrUpdate(extLetter);

        } else {
            //is new with no existing or updating/saveing ... has R Status so no hard delete is done
            GSampleLetters letterRecord = new GSampleLetters();
            BeanUtils.copyProperties(request.getSampleLetter(), letterRecord);
            letterRecord.setInspectionLevel(request.getInspectionLevel());
            gSampleLettersDAO.saveOrUpdate(letterRecord);
            GSampleLettersExt extLetter = new GSampleLettersExt();
            letterRecord = getGSampleLettersData(businessUnitList, letterRecord.getInspectionLevel(), letterRecord.getCodeLetter(), letterRecord.getgSampleLettersPk());
            BeanUtils.copyProperties(letterRecord, extLetter);
            extLetter.setDateRevised(dateUtils.getCurrentUTCDate());
            extLetter.setRevisedBy(userInfo.getLoginId());
            gSampleLettersDAO.saveOrUpdate(extLetter);
        }

        if (StringUtils.isEmpty(response.getMessage())) {
            GetInspToLotQtyListRequestDTO requestResponse = new GetInspToLotQtyListRequestDTO();
            requestResponse.setBusinessUnit(request.getBusinessUnit());
            requestResponse.setInspectionLevel(request.getInspectionLevel());
            response = getInspToLotQtyList(requestResponse);
        }
        return response;
    }

    public GetSampleMethodToSampleSizeListResponseDTO getSampleMethodToSampleSizeList(GetSampleMethodToSampleSizeListRequestDTO request) {
        GetSampleMethodToSampleSizeListResponseDTO response = new GetSampleMethodToSampleSizeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GAqlSampleDTO> aqlSampleList = new ArrayList<>();
        List<GAqlSample> aqlList = gAqlSampleDAO.getAQLListByPlanCodeWithAQL(businessUnitList, request.getPlanCode());
        for (GAqlSample temp : aqlList) {
            GAqlSampleDTO mergedRecord = new GAqlSampleDTO();
            BeanUtils.copyProperties(temp, mergedRecord);
            GAqlSampleExt ext = gAqlSampleDAO.getAqlExt(mergedRecord.getBusinessUnit(), mergedRecord.getgAqlSamplePk());
            if (ext != null) {
                mergedRecord.setDateRevised(ext.getDateRevised());
                mergedRecord.setRevisedBy(ext.getRevisedBy());
            }
            aqlSampleList.add(mergedRecord);
        }

        response.setAqlSampleList(aqlSampleList);
        return response;
    }

    public GetSampleMethodToSampleSizeListResponseDTO sampleMethodToSampleSizeSaveOrUpdate(SampleMethodToSampleSizeSaveOrUpdateRequestDTO request) throws SQLException {
        GetSampleMethodToSampleSizeListResponseDTO response = new GetSampleMethodToSampleSizeListResponseDTO();
        if (isNull(request.getAqlSample().getAql())) {
            response.setMessage("PLEASE_ENTER_AN_AQL_BEFORE_CONTINUING");
            return response;
        }
        if (isNullorEmpty(request.getAqlSample().getSampleCode())) {
            response.setMessage("PLEASE_ENTER_A_LOT_QUANTITY_CODE_BEFORE_CONTINUING");
            return response;
        }
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
//        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GAqlSample sample = gAqlSampleDAO.getGAqlSample(request.getBusinessUnit(), request.getAqlSample().getAql(), request.getAqlSample().getPlanCode(), request.getAqlSample().getSampleCode(), null);
        if (request.isIsNew() && sample != null && !request.isUseHistory()) {
            //duplicate record already exists in history
            response.setMessage("A_DUPLICATE_AQL_LOT_QUANTITY_CODE_COMBINATION_ALREADY_EXISTS_PLEASE_REENTER");
            return response;
        } else if (request.isIsNew() && sample != null && request.isUseHistory()) {
            //use history record ... which is the only option for using the same lot code
            sample.setrStatus("A");
            gAqlSampleDAO.saveOrUpdate(sample);
            GAqlSampleExt extLetter = new GAqlSampleExt();
            BeanUtils.copyProperties(sample, extLetter);
            extLetter.setDateRevised(dateUtils.getCurrentUTCDate());
            extLetter.setRevisedBy(userInfo.getLoginId());
            gAqlSampleDAO.saveOrUpdate(extLetter);
        } else {
            if (!request.isIsNew() && !"I".equals(request.getAqlSample().getrStatus()) && !isNull(sample) && sample.getgAqlSamplePk() != request.getAqlSample().getgAqlSamplePk()) {
                response.setMessage("A_DUPLICATE_AQL_LOT_QUANTITY_CODE_COMBINATION_ALREADY_EXISTS_PLEASE_REENTER");
                return response;
            }
            //is new with no existing or updating/saveing ... has R Status so no hard delete is done
            GAqlSample aqlRecord = new GAqlSample();
            BeanUtils.copyProperties(request.getAqlSample(), aqlRecord);
            gAqlSampleDAO.saveOrUpdate(aqlRecord);
            GAqlSampleExt extLetter = new GAqlSampleExt();
            GAqlSample aqlRecordCopy = gAqlSampleDAO.getGAqlSample(aqlRecord.getBusinessUnit(), aqlRecord.getAql(), aqlRecord.getPlanCode(), aqlRecord.getSampleCode(), null);
            if (!isNull(aqlRecordCopy)) {
                BeanUtils.copyProperties(aqlRecordCopy, extLetter);
            } else {
                BeanUtils.copyProperties(aqlRecord, extLetter);
            }
            extLetter.setDateRevised(dateUtils.getCurrentUTCDate());
            extLetter.setRevisedBy(userInfo.getLoginId());
            gAqlSampleDAO.saveOrUpdate(extLetter);
        }

        if (StringUtils.isEmpty(response.getMessage())) {
            GetSampleMethodToSampleSizeListRequestDTO requestResponse = new GetSampleMethodToSampleSizeListRequestDTO();
            requestResponse.setBusinessUnit(request.getBusinessUnit());
            requestResponse.setPlanCode(request.getPlanCode());
            response = getSampleMethodToSampleSizeList(requestResponse);
        }
        return response;
    }

    @Transactional
    public SampleAdjustListReponseDTO getSampleAdjustList(SampleAdjustRequestDTO req) {
        SampleAdjustListReponseDTO response = new SampleAdjustListReponseDTO();

        Session session = sessionFactory.getCurrentSession();

        List<GAutoLevelDTO> autoLevelList = gAutoLevelDAO.getAutoLevelList(session, req.getBusinessUnit(), req.getPlanCode(), req.getAql(), req.getAutoLevel(), req.getAutoLevelDesc(), req.getAutoLevelOrder(), req.getInspectionLevel(), req.getPercentQty(), req.getSampleType(), null);

        response.setAutoLevelList(autoLevelList);

        return response;
    }

    @Transactional
    public SampleAdjustSetupReponseDTO getSampleAdjustSetup(SampleAdjustRequestDTO req) {
        SampleAdjustSetupReponseDTO response = new SampleAdjustSetupReponseDTO();

        Session session = sessionFactory.getCurrentSession();

        List<GSamplePlans> planList = gSamplePlanDAO.getSamplePlanList(session, req.getBusinessUnit(), null, null, null, null, null, null);
        response.setSamplePlans(planList);

        List<GSampleLevels> levelList = gSampleLevelsDAO.getSampleLevelsList(session, req.getBusinessUnit(), null, null, null, null);
        response.setSampleLevels(levelList);

        List<GAqlSample> aqlList = gAqlSampleDAO.getAqlSampleList(session, req.getBusinessUnit(), null, null, null, null, null, null, "A", null);
        response.setAqlSample(aqlList);

        return response;
    }

    private String validateAutoLevel(Session session, SampleAdjustRequestDTO req) {
        if (!"AUTO".equals(req.getSampleType()) && (req.getgAutoLevelPk() == null || req.getgAutoLevelPk() < 1)) {
            // cannot create a non-AUTO
            return "CANNOT_CREATE_SAMPLE_ADJUST_NON_AUTO";
        }
        if (req.getAutoLevelOrder() < 1) {
            return "PLEASE_ENTER_A_DISAPLAY_ORDER";
        }
        if (StringUtils.isBlank(req.getPlanCode())) {
            return "PLEASE_ENTER_A_SAMPLE_METHOD_BEFORE_CONTINUING";
        }
        if (("F".equals(req.getPlanCode()) || "%".equals(req.getPlanCode())) && (req.getPercentQty() == null || req.getPercentQty() < 1)) {
            return "PLEASE_ENTER_QTY_OR_PERC";
        }
        if (StringUtils.isBlank(req.getAutoLevel())) {
            return "PLEASE_ENTER_AUTO_LEVEL";
        }
        // check for dup auto-level
        if (req.getgAutoLevelPk() == null || req.getgAutoLevelPk() < 1) {
            List<GAutoLevelDTO> autoLevelList = gAutoLevelDAO.getAutoLevelList(session, req.getBusinessUnit(), null, null, req.getAutoLevel(), null, null, null, null, req.getSampleType(), null);
            if (!autoLevelList.isEmpty()) {
                return "DUP_AUTO_LEVEL_EXISTS";
            }
        }
        return "";
    }

    @Transactional
    public SampleAdjustListReponseDTO saveSampleAdjustDetail(SampleAdjustRequestDTO req) {
        SampleAdjustListReponseDTO response = new SampleAdjustListReponseDTO();

        Session session = sessionFactory.getCurrentSession();

        String err = validateAutoLevel(session, req);
        if (err.length() > 0) {
            response.setMessage(err);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        GAutoLevelDTO dto = new GAutoLevelDTO();
        copyProperties(req, dto, PropertyHelper.getNullPropertyNames(req));

        String who = userInfo.getLoginId();
        Date now = utilDAO.getCurrentUTCDate();
        dto.setRevisedBy(who);
        dto.setDateRevised(now);

        GAutoLevelDTO res = gAutoLevelDAO.saveAutoLevel(session, dto);
        List<GAutoLevelDTO> rlist = new ArrayList<>();
        rlist.add(res);

        response.setAutoLevelList(rlist);

        return response;
    }

    @Transactional
    public SuccessDTO deleteSampleAdjustDetail(SampleAdjustRequestDTO req) {
        SuccessDTO response = new SuccessDTO();

        if (req.getgAutoLevelPk() == null || req.getgAutoLevelPk() < 1) {
            throw new IllegalArgumentException("No Key Provided.");
        }

        Session session = sessionFactory.getCurrentSession();

        GAutoLevel gAutoLevel = gAutoLevelDAO.getGAutoLevel(session, req.getgAutoLevelPk());
        if (gAutoLevel == null) {
            throw new IllegalArgumentException("RI_MASTER_NOT_FOUND");
        }
        GAutoLevelExt ext = gAutoLevel.getgAutoLevelExt();
        if (ext != null) {
            session.remove(ext);
        }
        session.remove(gAutoLevel);

        response.setSuccess(true);
        return response;
    }

    public GetGAutoLevelListResponseDTO getGAutoLevelsList() {
        GetGAutoLevelListResponseDTO response = new GetGAutoLevelListResponseDTO();
        List<GAutoLevel> gAutoLevelList = gAutoLevelDAO.getAutoLevelsList(userInfo.getBusinessUnit());
        response.setgAutoLevelList(gAutoLevelList);
        return response;
    }

    public CustomerTypeListResponseDTO getCustomerTypeList(CustomerTypeListRequestDTO request) {
        CustomerTypeListResponseDTO response = new CustomerTypeListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setCustomerTypeList(customerTypeDAO.getCustomerTypeList(request.getCustomerType(), request.getCustomerTypeDesc(), request.getrStatus(), businessUnitList));
        return response;
    }

    public CustomerTypeUpdateResponseDTO updateSaveCustomerType(CustomerTypeUpdateRequestDTO request) throws Exception {
        CustomerTypeUpdateResponseDTO response = new CustomerTypeUpdateResponseDTO();
        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(ChCustomerType.class,
                    "customerType", request.getCustomerType().getCustomerType(), request.getBusinessUnit(),
                    request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getCustomerType().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getCustomerType().setRevisedBy(userInfo.getLoginId());
        customerTypeDAO.saveOrUpdate(request.getCustomerType());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<ChCustomerType> currentCustomerType = customerTypeDAO.getCustomerTypeList(request.getCustomerType().getCustomerType(),
                null, request.getCustomerType().getRStatus(), currentBusinessUnit);
        response.setCustomerType(currentCustomerType.get(0));
        return response;
    }

    public EnvironmentListResponseDTO getEnvironmentList(EnvironmentListRequestDTO request) {
        EnvironmentListResponseDTO response = new EnvironmentListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setEnvironmentList(chEnvironmentDAO.getEnvironmentList(request.getEnvironment(), request.getEnvironmentDesc(), request.getrStatus(), businessUnitList));
        return response;
    }

    public EnvironmentUpdateResponseDTO updateSaveEnvironment(EnvironmentUpdateRequestDTO request) throws Exception {
        EnvironmentUpdateResponseDTO response = new EnvironmentUpdateResponseDTO();
        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(ChEnvironment.class,
                    "environment", request.getEnvironment().getEnvironment(), request.getBusinessUnit(),
                    request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getEnvironment().setRevisedBy(userInfo.getLoginId());
        request.getEnvironment().setDateRevised(dateUtils.getCurrentUTCDate());
        chEnvironmentDAO.saveOrUpdate(request.getEnvironment());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<ChEnvironment> currentEnvironmentRecord = chEnvironmentDAO.getEnvironmentList(request.getEnvironment().getEnvironment(),
                null, request.getEnvironment().getRStatus(), currentBusinessUnit);
        response.setEnvironment(currentEnvironmentRecord.get(0));
        return response;
    }

    public EventLocationListResponseDTO getEventLocationList(EventLocationListRequestDTO request) {
        EventLocationListResponseDTO response = new EventLocationListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setEventLocationList(chEventLocationDAO.getEventLocationList(request.getEventLocation(), request.getEventLocDesc(), request.getrStatus(), businessUnitList));
        return response;
    }

    public EventLocationUpdateResponseDTO updateSaveEventLocation(EventLocationUpdateRequestDTO request) throws Exception {
        EventLocationUpdateResponseDTO response = new EventLocationUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(ChEventLocation.class,
                    "eventLocation", request.getEventLocation().getEventLocation(), request.getBusinessUnit(),
                    request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getEventLocation().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getEventLocation().setRevisedBy(userInfo.getLoginId());
        chEventLocationDAO.saveOrUpdate(request.getEventLocation());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<ChEventLocation> currentEventLocation = chEventLocationDAO.getEventLocationList(request.getEventLocation().getEventLocation(),
                null, request.getEventLocation().getRStatus(), currentBusinessUnit);
        response.setEventLocation(currentEventLocation.get(0));
        return response;
    }

    public SourceCodeListResponseDTO getSourceCodeList(SourceCodeListRequestDTO request) {
        SourceCodeListResponseDTO response = new SourceCodeListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<ChSource> sourceCodeList = chSourceDAO.getSourceCodeList(request.getSourceCode(), request.getSourceDesc(), request.getrStatus(), businessUnitList);

        if (!isNullorEmpty(request.getChType())) {
            List<ChTypeToSourceDTO> chToSource = complaintHandlingDAO.getChTypeToSourceList(request.getChType(), businessUnitList);
            List<ChSource> filteredSourceList = sourceCodeList.stream().filter(code -> chToSource.stream().anyMatch(rel -> rel.getSourceCode().equals(code.getSourceCode()))).distinct().collect(Collectors.toList());
            response.setSourceList(filteredSourceList);
        } else {
            response.setSourceList(sourceCodeList);
        }

        return response;
    }

    public SourceCodeUpdateResponseDTO updateSaveSourceCode(SourceCodeUpdateRequestDTO request) throws Exception {
        SourceCodeUpdateResponseDTO response = new SourceCodeUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(ChSource.class,
                    "sourceCode", request.getSource().getSourceCode(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        request.getSource().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getSource().setRevisedBy(userInfo.getLoginId());
        chSourceDAO.saveOrUpdate(request.getSource());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<ChSource> currentSourceCode = chSourceDAO.getSourceCodeList(request.getSource().getSourceCode(), null,
                request.getSource().getRStatus(), currentBusinessUnit);
        response.setSource(currentSourceCode.get(0));
        return response;
    }

    public ManufacturerSiteListResponseDTO getManufacturerSiteList(ManufacturerSiteListRequestDTO request) {
        ManufacturerSiteListResponseDTO response = new ManufacturerSiteListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setManufacturerSiteList(chManufacturerSiteDAO.getManufacturerSiteList(request.getManufactureSite(), request.getManufactureSiteDesc(), request.getrStatus(), businessUnitList));
        return response;
    }

    public ManufacturerSiteUpdateResponseDTO updateSaveManufacturerSite(ManufacturerSiteUpdateRequestDTO request) throws Exception {
        ManufacturerSiteUpdateResponseDTO response = new ManufacturerSiteUpdateResponseDTO();

        if (request.isIsReactivating() || request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(ChManufacturerSite.class,
                    "manufactureSite", request.getManufacturerSite().getManufactureSite(), request.getBusinessUnit(),
                    request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        if (request.getManufacturerSite() != null) {
            request.getManufacturerSite().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getManufacturerSite().setRevisedBy(userInfo.getLoginId());
        }
        chManufacturerSiteDAO.saveOrUpdate(request.getManufacturerSite());
        List<String> currentBusinessUnit = new ArrayList<String>();
        currentBusinessUnit.add(request.getBusinessUnit());
        List<ChManufacturerSite> currentManufacturerSite = chManufacturerSiteDAO.getManufacturerSiteList(request.getManufacturerSite().getManufactureSite(),
                null, request.getManufacturerSite().getRStatus(), currentBusinessUnit);
        response.setManufacturerSite(currentManufacturerSite.get(0));
        return response;
    }

    public List<String> getAllTablesName(String fieldName) {

        List<String> list = tablesNameDAO.getAllTablesName(fieldName);

        return list;
    }
//    public String saveCSVToDatabase(String fileName){
//        tablesNameDAO.saveDataToDatabase(fileName);
//        return "Success";
//    }

    public synchronized void cloneDataExport(CloneDataRequestDTO request) {
        new Runnable() {
            @Override
            public void run() {
                try {
                    logger.debug("Starting Clone Data Export. ");
                    /*
                      Convert fieldName (column name) to uppercase since database column names are stored in uppercase
                      in our system, ensuring case-insensitive matching when querying metadata
                    */
                    request.upperCaseFieldName();
                    List<String> tableList = tablesNameDAO.getAllTablesName(request.getFieldName());
                    logger.debug(tableList.size() + " tables found to process. ");
                    boolean isOkToProcess = false;
                    String startingTableName = request.getStartingTableName();
                    if (startingTableName == null) {
                        isOkToProcess = true;
                    }
                    for (String tableName : tableList) {
                        if (!isOkToProcess) {
                            if (tableName.equals(startingTableName)) {
                                isOkToProcess = true;
                            } else {
                                logger.debug("Skipping Table. Table: " + tableName + " comes before the requested starting table: " + startingTableName);
                            }
                        }
                        if (isOkToProcess) {
                            logger.debug("Processing table: " + tableName);
                            tablesNameDAO.generateCsvFile(tableName, request.getFieldName(), request.getFieldValue(), request.getFileLocation());
                        }
                    }
                    if ("BUSINESS_UNIT".equals(request.getFieldName())) {
                        Map<String, JoinInfoDTO> ListOfTablesNotHavingBu = TableRelationInfo.toMap();
                        for (Map.Entry<String, JoinInfoDTO> entry : ListOfTablesNotHavingBu.entrySet()) {
                            tablesNameDAO.generateCsvFile(entry.getKey(), request.getFieldName(), request.getFieldValue(), request.getFileLocation(), ListOfTablesNotHavingBu);
                        }
                    }
                    logger.debug("Clone Data Export Completed. ");
                } catch (Exception e) {
                    logger.error("Exception Occured : " + e.getMessage(), e);
                    e.printStackTrace();
                }
            }

        }.run();

    }

    public synchronized void cloneDataImport(CloneDataRequestDTO request) {
        new Runnable() {
            @Override
            public void run() {
                try {
                    logger.debug("Starting Clone Data Import. ");

                    //create a map of the parent tables and fields
                    logger.debug("Mapping parent tables. ");
                    Map<String, String> parentTables = new HashMap<String, String>();
                    parentTables.put("AC_SECURITY_GROUP", "AC_SECURITY_GROUP_PK");
                    parentTables.put("CA_6M_POPUP", "CA_6M_POPUP_PK");
                    parentTables.put("DM_CATEGORY", "DM_CATEGORY_PK");
                    parentTables.put("DM_DOCUMENT", "DM_DOCUMENT_PK");
                    parentTables.put("G_AQL_SAMPLE", "G_AQL_SAMPLE_PK");
                    parentTables.put("G_CLASS_CODE", "G_CLASS_CODE_PK");
                    parentTables.put("G_CUSTOMER", "G_CUSTOMER_PK");
                    parentTables.put("G_DEPARTMENT_TO_APROVALS", "G_DEPARTMENT_TO_APROVALS");
                    parentTables.put("G_HOST_TRANS", "G_HOST_TRANS_PK");
                    parentTables.put("G_ITEM_MASTER", "G_ITEM_MASTER_PK");
                    parentTables.put("G_MANUFACTURER", "G_MANUFACTURER_PK");
                    parentTables.put("G_SAMPLE_LETTERS", "G_SAMPLE_LETTERS_PK");
                    parentTables.put("G_SAMPLE_LEVELS", "G_SAMPLE_LEVELS_PK");
                    parentTables.put("G_SAMPLE_PLANS", "G_SAMPLE_PLANS_PK");
                    parentTables.put("G_UI_ELEMENTS", "G_UI_ELEMENTS_PK");
                    parentTables.put("IP_MASTER", "IP_MASTER_PK");
                    parentTables.put("IP_RESULT", "IP_RESULT_PK");
                    parentTables.put("RI_CLAUSE_TO_CRIT", "RI_CLAUSE_TO_CRIT_PK");
                    parentTables.put("RI_COMM_TO_CRIT", "RI_COMM_TO_CRIT_PK");
                    parentTables.put("RI_MASTER", "RI_MASTER_PK");
                    parentTables.put("RI_PGRP_TO_CRIT", "RI_PGRP_TO_CRIT_PK");
                    parentTables.put("RI_RESULT", "RI_RESULT_PK");
                    parentTables.put("SN_SETUP", "SN_SETUP_PK");
                    parentTables.put("SR_VENDOR_LETTER", "SR_VENDOR_LETTER_PK");
                    parentTables.put("TCM_INVENTORY", "TCM_INVENTORY_PK");

                    //create a map of the child tables and fields
                    logger.debug("Mapping child tables. ");
                    MultiKeyMap childTables = new MultiKeyMap();
                    childTables.put("AC_SECURITY_GROUP_EXT", "AC_SECURITY_GROUP_PK", "AC_SECURITY_GROUP_PK");
                    childTables.put("DM_CATEGORY_EXT", "DM_CATEGORY_PK", "DM_CATEGORY_PK");
                    childTables.put("G_AQL_SAMPLE_EXT", "G_AQL_SAMPLE_PK", "G_AQL_SAMPLE_PK");
                    childTables.put("G_CLASS_CODE_EXT", "G_CLASS_CODE_PK", "G_CLASS_CODE_PK");
                    childTables.put("G_DEPARTMENT_TO_APROVALS_EXT", "G_DEPARTMENT_TO_APROVALS_PK", "G_DEPARTMENT_TO_APROVALS_PK");
                    childTables.put("G_DLL_CODES", "PARENT_PK", "CA_6M_POPUP_PK");
                    childTables.put("G_DM_CUSTOMER_REL", "DM_DOCUMENT_PK", "DM_DOCUMENT_PK");
                    childTables.put("G_DM_CUSTOMER_REL", "G_CUSTOMER_PK", "G_CUSTOMER_PK");
                    childTables.put("G_HOST_TRANS_DISP", "G_HOST_TRANS_PK", "G_HOST_TRANS_PK");
                    childTables.put("G_ITEM_MASTER_EXT", "G_ITEM_MASTER_PK", "G_ITEM_MASTER_PK");
                    childTables.put("G_MANUFACTURER_EXT", "G_MANUFACTURER_PK", "G_MANUFACTURER_PK");
                    childTables.put("G_SAMPLE_LETTERS_EXT", "G_SAMPLE_LETTERS_PK", "G_SAMPLE_LETTERS_PK");
                    childTables.put("G_SAMPLE_LEVELS_EXT", "G_SAMPLE_LEVELS_PK", "G_SAMPLE_LEVELS_PK");
                    childTables.put("G_SAMPLE_PLANS_EXT", "G_SAMPLE_PLANS_PK", "G_SAMPLE_PLANS_PK");
                    childTables.put("G_UI_ELEMENTS_REVISIONS", "ELEMENT_PK", "G_UI_ELEMENTS_PK");
                    childTables.put("IP_SAMP_LEVEL", "IP_MASTER_PK", "IP_MASTER_PK");
                    childTables.put("IP_SAMP_LEVEL_HIST", "IP_MASTER_PK", "IP_MASTER_PK");
                    childTables.put("RI_CLAUSE_TO_CRIT_EXT", "RI_CLAUSE_TO_CRIT_PK", "RI_CLAUSE_TO_CRIT_PK");
                    childTables.put("RI_COMM_TO_CRIT_EXT", "RI_COMM_TO_CRIT_PK", "RI_COMM_TO_CRIT_PK");
                    childTables.put("RI_PGRP_TO_CRIT_EXT", "RI_PGRP_TO_CRIT_PK", "RI_PGRP_TO_CRIT_PK");
                    childTables.put("RI_SAMP_LEVEL", "RI_MASTER_PK", "RI_MASTER_PK");
                    childTables.put("RI_SAMP_LEVEL_HIST", "RI_MASTER_PK", "RI_MASTER_PK");
                    childTables.put("SN_SETUP_EXT", "SN_SETUP_PK", "SN_SETUP_PK");
                    childTables.put("SR_VENDOR_LETTER_QM", "SR_VENDOR_LETTER_PK", "SR_VENDOR_LETTER_PK");
                    childTables.put("TCM_INVENTORY_HIST", "TCM_INVENTORY_PK", "TCM_INVENTORY_PK");

                    Map<String, String> sequenceOnlyTables = new HashMap<String, String>();
                    logger.debug("Mapping sequence only tables. ");
                    sequenceOnlyTables.put("AM_CUSTOM_DATA", "AM_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("CA_CUSTOM_DATA", "CA_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("CH_CUSTOM_DATA", "CH_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("DM_CUSTOM_DATA", "DM_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("G_DASHBOARD_USER_WEB", "G_DASHBOARD_USER_WEB_SEQ");
                    sequenceOnlyTables.put("G_NOTIFICATION", "G_NOTIFICATION_SEQ");
                    sequenceOnlyTables.put("G_TRANSACT_LOG", "G_TRANSACT_LOG_SEQ");
                    sequenceOnlyTables.put("GT_CUSTOM_DATA", "GT_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("IM_MATERIAL_ALLOCATION", "IM_MATERIAL_ALLOCATION_SEQ");
                    sequenceOnlyTables.put("IP_CUSTOM_DATA", "IP_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("NC_CUSTOM_DATA", "NC_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("RI_CUSTOM_DATA", "RI_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("SN_CUSTOM_DATA", "SN_CUSTOM_DATA_SEQ");
                    sequenceOnlyTables.put("SPC_CRITERIA_EXT", "SPC_CRITERIA_EXT_SEQ");
                    sequenceOnlyTables.put("SPC_CRITERIA_EXT_HIST", "SPC_CRITERIA_EXT_HIST_SEQ");
                    sequenceOnlyTables.put("SPC_WECO_RESULT", "SPC_WECO_RESULT_SEQ");
                    sequenceOnlyTables.put("SPC_WECO_SETUP", "SPC_WECO_SETUP_SEQ");
                    sequenceOnlyTables.put("TCM_ALLOC_STAT", "TCM_ALLOC_STAT_SEQ");
                    sequenceOnlyTables.put("TCM_CRIT_ATTACH", "TCM_CRIT_ATTACH_SEQ");
                    sequenceOnlyTables.put("TCM_GRP_TO_ATTACH", "TCM_GRP_TO_ATTACH_SEQ");
                    sequenceOnlyTables.put("TCM_INV_STAT", "TCM_INV_STAT_SEQ");
                    sequenceOnlyTables.put("TCM_INVENTORY", "TCM_INVENTORY_SEQ");
                    sequenceOnlyTables.put("TCM_INVENTORY_HIST", "TCM_INVENTORY_HIST_SEQ");
                    sequenceOnlyTables.put("TCM_INVENTORY_REQUALIFICATION", "TCM_INV_REQUALIFICATION_SEQ");
                    sequenceOnlyTables.put("TCM_MEMO_TEXT", "TCM_MEMO_TEXT_SEQ");
                    sequenceOnlyTables.put("TCM_MEMO_HIST", "TCM_MEMO_HIST_SEQ");
                    sequenceOnlyTables.put("TCM_PWADMIN", "TCM_PWADMIN_SEQ");
                    sequenceOnlyTables.put("TCM_SETUP", "TCM_SETUP_SEQ");
                    sequenceOnlyTables.put("TCM_TRANSACTION", "TCM_TRANSACTION_SEQ");
                    sequenceOnlyTables.put("TCM_WO_RELATION", "TCM_WO_RELATION_SEQ");

                    MultiKeyMap oldNewDataMap = new MultiKeyMap();

                    String folderName = request.getFileLocation();
                    String businessUnit = request.getFieldValue();

                    File folder = new File(folderName);
                    //Get a list of files in the folder.  The FileFilter is used
                    //to make sure we are only getting files - ie no sub-directories
                    File[] listOfFiles = folder.listFiles(new FileFilter() {
                        @Override
                        public boolean accept(File pathname) {
                            String name = pathname.getName().toLowerCase();
                            return name.endsWith(".csv") && pathname.isFile();
                        }
                    });
                    Arrays.sort(listOfFiles);

                    Boolean gSkillLevelOverrideExists = false;
                    File gSkillLevelOverrideFile = null;
                    String fileName = "";

                    File processedDir = new File(folderName + "\\ProcessedCsvFiles");
                    if (!processedDir.exists()) {
                        processedDir.mkdir();
                    }

                    for (int i = 0; i < listOfFiles.length; i++) {
                        fileName = listOfFiles[i].getName();
                        logger.debug("Processing: " + fileName);
                        tablesNameDAO.readCSVSaveToDatabse(listOfFiles[i], businessUnit, parentTables, childTables, sequenceOnlyTables, oldNewDataMap, false);
                        if ("G_SKILL_LEVEL_OVERRIDE.csv".equals(fileName)) {
                            gSkillLevelOverrideExists = true;
                            gSkillLevelOverrideFile = listOfFiles[i];
                        } else {
                            logger.debug("Moving csv file to the processed csv files folder.");
                            Files.move(listOfFiles[i].toPath(), Paths.get(processedDir + "\\" + fileName), REPLACE_EXISTING);
                        }
                    }
                    if ((gSkillLevelOverrideExists) && (gSkillLevelOverrideFile != null)) {
                        fileName = gSkillLevelOverrideFile.getName();
                        logger.debug("Processing: " + fileName);
                        tablesNameDAO.readCSVSaveToDatabse(gSkillLevelOverrideFile, businessUnit, parentTables, childTables, sequenceOnlyTables, oldNewDataMap, true);
                        logger.debug("Moving csv file to the processed csv files folder.");
                        Files.move(gSkillLevelOverrideFile.toPath(), Paths.get(processedDir + "\\" + fileName), REPLACE_EXISTING);
                    }
                    logger.debug("Clone Data Import Completed. ");
                } catch (Exception e) {
                    logger.error("Exception Occured : " + e.getMessage(), e);
                    e.printStackTrace();
                }
            }
        }.run();
    }

    @Transactional
    public GSkillLevelOverrideListResponseDTO getGSkillLevelOverrideList(GSkillLevelOverrideListRequestDTO req) {
        GSkillLevelOverrideListResponseDTO response = new GSkillLevelOverrideListResponseDTO();
        response.setgSkillLevelOverrideList(shopFloorDAO.getOverriddedSkill(req.getBusinessUnit(), req.getModuleType(), req.getSn(), null));
        return response;
    }

    @Transactional
    public void saveGSkillLevelOverride(SaveGSkillLevelOverrideRequestDTO req) throws Exception {

        GSkillLevelOverride skillLevelOverride = req.getSkillLevelOverride();
        MemoRequestDTO memoRequest = req.getMemoRequest();
        long overrideMtsn = memosDAO.updateMemo(memoRequest.getModuleType(), memoRequest.getMessage(), memoRequest.getBusinessUnit(), 0);
        skillLevelOverride.setOverriddenFor(userInfo.getLoginId());
        skillLevelOverride.setDateApproved(utilDAO.getCurrentUTCDate());
        skillLevelOverride.setOverrideMtsn(overrideMtsn);
        gtProcessDAO.saveGtCalResultSkillOverride(skillLevelOverride);
    }

    @Transactional
    public GtProcessAllowedListDTO getAllowedPairs() {
        GtProcessAllowedListDTO response = new GtProcessAllowedListDTO();

        Session session = sessionFactory.getCurrentSession();

        List<GtAllowPairDTO> result = securityDao.getGtAllowedPairs(session, userInfo.getBusinessUnit(), userInfo.getSecurityGroups());

        response.setRecords(result);

        return response;
    }

    public RepairOrderListResponseDTO getRepairOrderList(RepairOrderListRequestDTO request) throws Exception {
        RepairOrderListResponseDTO response = new RepairOrderListResponseDTO();
        List<String> businessUnits;
        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRepairOrderList(gRepairOrdersDAO.getRepairOrderList(request.getRepairOrder(), request.getrStatus(), businessUnits));
        return response;
    }

    @Transactional
    public RepairOrderUpdateResponseDTO updateSaveRepairOrder(RepairOrderUpdateRequestDTO request) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        RepairOrderUpdateResponseDTO response = new RepairOrderUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GItemMaster> itemMasters = itemDAO.getItemMasterList(session, businessUnits, request.getRepairOrderRecord().getPartNumber(), "A");
        if (itemMasters.isEmpty()) {
            response.setMessage("ENTER_VALID_PART_NUMBER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        if (request.isIsNew()) {
            List<GRepairOrders> repairOrders = gRepairOrdersDAO.getRepairOrderList(request.getRepairOrderRecord().getRepairNumber(), businessUnits);
            if (!repairOrders.isEmpty()) {
                response.setMessage("DUPLICATE_REPAIR_ORDER");
                return response;
            }
        }

        GRepairOrders repairOrder = request.getRepairOrderRecord();
        if (request.isIsNew()) {
            repairOrder.setRStatus("A");
            repairOrder.setDateCreated(dateUtils.getCurrentUTCDate());
        }
        repairOrder.setDateModified(dateUtils.getCurrentUTCDate());
        repairOrder.setWhoModified(userInfo.getLoginId());
        session.saveOrUpdate(repairOrder);
        response.setRepairOrderRecord(gRepairOrdersDAO.getRepairOrders(session, request.getRepairOrderRecord().getRepairNumber(), Arrays.asList(request.getBusinessUnit())));

        return response;
    }

    public GTransactLogResponseListDTO getGTransactLog(GTransactLogRequestDTO req) throws SQLException {
        GTransactLogResponseListDTO response = new GTransactLogResponseListDTO();
        List<GTransactLog> gttrans = gtransactLogDAO.getGTransactLog(req.getBusinessUnit(), req);
        List<GTransactLogResponseDTO> gttranslist = new ArrayList<>();

        for (GTransactLog gtTranlog : gttrans) {
            GTransactLogResponseDTO responseDto = new GTransactLogResponseDTO();

            responseDto.setBusinessUnit(gtTranlog.getBusinessUnit());
            responseDto.setTransactId(gtTranlog.getTransactId());
            responseDto.setLoginId(gtTranlog.getLoginId());
            responseDto.setOperation(gtTranlog.getOperation());
            responseDto.setRequest(GTransactLogResponseDTO.clobToString(gtTranlog.getRequest()));
            responseDto.setResponse(GTransactLogResponseDTO.clobToString(gtTranlog.getResponse()));
            responseDto.setSourceKey(gtTranlog.getSourceKey());
            responseDto.setTransactDate(gtTranlog.getTransactDate());
            responseDto.setUserType(gtTranlog.getUserType());
            responseDto.setvNumber(gtTranlog.getvNumber());
            responseDto.setSiteCode(gtTranlog.getSiteCode());
            responseDto.setModuleType(gtTranlog.getModuleType());
            responseDto.setSequenceNumber(gtTranlog.getSequenceNumber());
            responseDto.setRevision(gtTranlog.getRevision());
            responseDto.setEventType(gtTranlog.getEventType());
            responseDto.setForm(gtTranlog.getForm());
            responseDto.setFilename(gtTranlog.getFilename());
            responseDto.setYearMonth(gtTranlog.getYearMonth());
            responseDto.setAtSn(gtTranlog.getAtSn());
            responseDto.setExportLicense(gtTranlog.getExportLicense());
            responseDto.setExportDateValid(gtTranlog.getExportDateValid());
            responseDto.setExportClassificationUs(gtTranlog.getExportClassificationUs());
            responseDto.setExportClassificationUk(gtTranlog.getExportClassificationUk());
            responseDto.setConnectionIp(gtTranlog.getConnectionIp());
            responseDto.setAttachmentGrp(gtTranlog.getAttachmentGrp());
            responseDto.setProprietary(gtTranlog.getProprietary());
            responseDto.setPoNumber(gtTranlog.getPoNumber());
            responseDto.setPoLine(gtTranlog.getPoLine());
            gttranslist.add(responseDto);

        }
        response.setGtransactLogList(gttranslist);

        return response;

    }

    public RepairOrderCloseCheckResponseDTO checkRepairOrderClose(RepairOrderCloseCheckRequestDTO req) {
        RepairOrderCloseCheckResponseDTO response = new RepairOrderCloseCheckResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        //Find List of workOrders with repairNumber
        List<GWorkOrders> woList = workOrderDAO.getGWorkOrderRepairNumList(req.getRepairNumber(), businessUnits);
        for (GWorkOrders wo : woList) {
            WorkOrderCompleteRequest woCompReq = new WorkOrderCompleteRequest(wo.getBusinessUnit(), wo.getWorkOrder());
            WorkOrderCompleteResponse woCompResp = workOrderCompleteService.calculateWorkOrderComplete(woCompReq);
            if (woCompResp.getCanClose().equals("N")) {
                response.setCanClose("N");
                woCompResp.getResults().remove(0);
                woCompResp.getResults().add(0, wo.getWorkOrder());
                response.getResults().addAll(woCompResp.getResults());
            }
        }
        if (response.getCanClose().equals("N")) {
            response.getResults().add(0, "Cannot close this Repair Order due to verification issues on the following Work Orders: ");
        } else {
            response.getResults().add(0, "This Repair Order and associated Work Orders can be closed. ");
        }
        response.getResults().add(0, "Repair Order Close Verification results: ");
        return response;
    }

    public GtTestStaionAuditTrailResponseDTO getGtTstStationAuditTrail(GtTestStationAuditRequestDTO request) {
        GtTestStaionAuditTrailResponseDTO response = gtTstStationDAO.getGtTstStationAuditTrail(request.getBusinessUnit(), request.getToolNum());
        return response;
    }

    public WorkOrderRepairNumListResponseDTO getWorkOrderRepairNumList(WorkOrderRepairNumListRequestDTO req) {
        WorkOrderRepairNumListResponseDTO response = new WorkOrderRepairNumListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GWorkOrders> woList = workOrderDAO.getGWorkOrderRepairNumList(req.getRepairNumber(), businessUnits);
        response.setWorkOrderList(woList);
        return response;
    }

    public AcExportClassificationResponseDTO getExportClassifications(AcExportClassificationRequestDTO request) {
        AcExportClassificationResponseDTO response = new AcExportClassificationResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<AcExportClassification> exportClassificationList = accessControlDAO.getExportClassifications(request.getExportClassification(), request.getExportClassificationDesc(), request.getrStatus(), businessUnitList);
        response.setExportClassificationList(exportClassificationList);

        return response;
    }

    public AcExportClassificationSaveResponeDTO saveOrUpdateExportClassificationRecord(AcExportClassificationSaveRequestDTO request) throws Exception {
        AcExportClassificationSaveResponeDTO response = new AcExportClassificationSaveResponeDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithCompositeKeyField(AcExportClassification.class,
                    "exportClassification", request.getExportClassificationRecord().getExportClassification(),
                    request.getExportClassificationRecord().getBusinessUnit(), request.isIsNew(), request.isReactivating(), "acExportClassificationId", true);
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        request.getExportClassificationRecord().setRevisedBy(userInfo.getLoginId());
        request.getExportClassificationRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        AcExportClassification exportClassificationRecord = accessControlDAO.saveOrUpdateExportClassificationRecord(request.getExportClassificationRecord(), request.isIsNew());
        response.setExportClassificationRecord(exportClassificationRecord);
        return response;
    }

    public GPlanningApprovalTypeListResponseDTO getPlanningApprovalTypeList(GPlanningApprovalTypeListRequestDTO req) {
        GPlanningApprovalTypeListResponseDTO response = new GPlanningApprovalTypeListResponseDTO();
        List<String> businessUnitList;
        if (req.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GPlanningApprovalType> planningApprovalTypes = planningApprovalTypeDAO.getPlanningApprovalTypeList(req, businessUnitList);
        response.setApprovalList(planningApprovalTypes);
        return response;
    }

    public SaveUpdateGPlanningApprovalTypeResponseDTO saveUpdateGPlanningApprovalType(SaveUpdateGPlanningApprovalTypeRequestDTO request) throws Exception {
        SaveUpdateGPlanningApprovalTypeResponseDTO response = new SaveUpdateGPlanningApprovalTypeResponseDTO();

        if (request.isIsNew()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GPlanningApprovalType.class,
                    "planningApprovalType",
                    request.getApprovalType().getPlanningApprovalType(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    false
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        request.getApprovalType().setDateModified(dateUtils.getCurrentUTCDate());
        request.getApprovalType().setWhoModified(userInfo.getLoginId());
        planningApprovalTypeDAO.saveOrUpdate(request.getApprovalType());
        response.setGPlanningApprovalType(planningApprovalTypeDAO.getGPlanningApprovalType(request.getApprovalType().getPlanningApprovalType(), request.getBusinessUnit()));

        return response;
    }

    public GPlanApprTypeApprGrpListResponseDTO getGPlanApprovalGroupList(GPlanApprTypeApprGrpListRequestDTO request) {
        GPlanApprTypeApprGrpListResponseDTO response = new GPlanApprTypeApprGrpListResponseDTO();
        // List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setGPlanApprTypeApprGrpList(approvalGroupDAO.getGPlanApprTypeApprGrpListByPlanningApprType(request.getPlanningApprovalType(), businessUnitList));
        return response;
    }

    public SaveUpdateGPlanningApprovalTypeRequestDTO saveUpdateGPlanApprTypeApprGrp(
            SaveUpdateGPlanApprTypeApprGrpRequestDTO request) throws SQLException {
        SaveUpdateGPlanningApprovalTypeRequestDTO response =
                new SaveUpdateGPlanningApprovalTypeRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GPlanApprTypeApprGrp> gPlanApprTypeApprGrpList = request.getPlanApprTypeApprGrpList();
        if (gPlanApprTypeApprGrpList != null && gPlanApprTypeApprGrpList.size() > 0) {
            boolean isExist = false;
            boolean isInvalid = false;
            for (GPlanApprTypeApprGrp gPlanApprTypeApprGrp : gPlanApprTypeApprGrpList) {
                ResultAndMessage resultAndMessage = validationService.validateApprGrp(null, gPlanApprTypeApprGrp.getApprovalGroup(), request.getBusinessUnit(), ValidationType.Validation);
                if (!resultAndMessage.isIsSuccessful()) {
                    isInvalid = true;
                    break;
                }
                GPlanApprTypeApprGrp existingGPlanApprTypeApprGrp = approvalGroupDAO
                        .getGPlanApprTypeApprGrp(gPlanApprTypeApprGrp.getPlanningApprovalType(),
                                gPlanApprTypeApprGrp.getApprovalGroup(),
                                businessUnitList);
                if (existingGPlanApprTypeApprGrp != null && (existingGPlanApprTypeApprGrp.getgPlanApprTypeApprGrpPk() != gPlanApprTypeApprGrp.getgPlanApprTypeApprGrpPk())) {
                    isExist = true;
                    break;
                }
            }

            if (isInvalid) {
                response.setMessage("INVALID_APPROVAL_GROUP");
            } else if (isExist) {
                response.setMessage("DUPLICATE_RECORD");
            } else {
                List<GPlanApprTypeApprGrp> saveObjectList = new ArrayList<>();
                Date currentDate = dateUtils.getCurrentUTCDate();
                String loginId = userInfo.getLoginId();
                for (GPlanApprTypeApprGrp gPlanApprTypeApprGrp : gPlanApprTypeApprGrpList) {
                    GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, gPlanApprTypeApprGrp.getApprovalGroup());
                    if (!isNull(gApprGroups)) {
                        gPlanApprTypeApprGrp.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
                    }
                    gPlanApprTypeApprGrp.setWhoModified(loginId);
                    gPlanApprTypeApprGrp.setDateModified(currentDate);
                    saveObjectList.add(gPlanApprTypeApprGrp);
                }
                //Also update the Approval type
                GPlanApprTypeApprGrp item = gPlanApprTypeApprGrpList.get(0);
                GPlanningApprovalType gPlanningApprovalType =
                        planningApprovalTypeDAO.getGPlanningApprovalType(
                                item.getPlanningApprovalType(),
                                businessUnitList);

                gPlanningApprovalType.setWhoModified(loginId);
                gPlanningApprovalType.setDateModified(currentDate);
                planningApprovalTypeDAO.saveOrUpdate(gPlanningApprovalType);
                response.setApprovalType(gPlanningApprovalType);
                approvalGroupDAO.saveOrUpdateObjects(saveObjectList);
            }
        }
        return response;
    }

    public BaseDTO deleteGPlanApprTypeApprGrp(DeleteGPlanApprTypeApprGrpRequestDTO request) {
        BaseDTO response = new BaseDTO();
        approvalGroupDAO.deleteObject(request.getgPlanApprTypeApprGrp());
        return response;
    }

    @Transactional
    public BaseDTO deleteOrReactivatePlannApprType(DeleteOrReactivatePlannApprTypeRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        GPlanningApprovalType planningApprovalType = planningApprovalTypeDAO.getGPlanningApprovalType(req.getPlannApprTypePk());
        if (planningApprovalType != null) {
            if ("I".equals(planningApprovalType.getRStatus())) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        GPlanningApprovalType.class,
                        "planningApprovalType",
                        planningApprovalType.getPlanningApprovalType(),
                        planningApprovalType.getBusinessUnit(),
                        false,
                        true
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if ("A".equals(planningApprovalType.getRStatus())) {
                planningApprovalType.setRStatus("I");
            } else {
                planningApprovalType.setRStatus("A");
            }
            planningApprovalType.setWhoModified(userInfo.getLoginId());
            planningApprovalType.setDateModified(dateUtils.getCurrentUTCDate());
            session.update(planningApprovalType);
        } else {
            response.setMessage("PLANNING_APPROVAL_TYPE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    public MassReassCommNcCaReesponseDTO performMassReassCommForNcCa(MassReassignCommNcCaRequestDTO request) throws Exception {
        MassReassCommNcCaReesponseDTO response = new MassReassCommNcCaReesponseDTO();
        switch (request.getModuleType()) {
            case "NC":
                nonconformanceService.performMassReassCommForNc(request, response);
                break;
            case "CA":
                correctiveActionService.performMassReassCommForCa(request, response);
                break;
            default:
                response.setMessage("UNSUPPORTED_MODULE_TYPE");
                break;
        }

        return response;
    }

    public PopupSetupResponseDTO getPopupCodeSetupData(BaseRequestDTO request) {
        PopupSetupResponseDTO response = new PopupSetupResponseDTO();

        List<GDllForms> gDllForms = gDllFormsDAO.getGDllForms(request.getBusinessUnit());
        List<GDllCodeTypesDTO> gDllCodeTypes = gDllCodesDAO.getGDllCodeTypes(request.getBusinessUnit());
        List<GDllCodes> gDllCodes = gDllCodesDAO.getFullGDllCodeList(request.getBusinessUnit());

        response.setgDllForms(gDllForms);
        response.setgDllCodeTypes(gDllCodeTypes);
        response.setgDllCodes(gDllCodes);
        return response;
    }

    public PopupSetupResponseDTO savePopupCodeSetupData(PopupSetupDataSaveRequestDTO request) throws Throwable {
        PopupSetupResponseDTO response = new PopupSetupResponseDTO();

        GDllCodes gDllCodeRecord = request.getgDllCodeRecord();

        if (request.getIsNewRecord()) {
            List<GDllCodes> duplicateGDllCodes = gDllCodesDAO.checkForDuplicateGDllCodes(gDllCodeRecord.getCodetypeSn(), gDllCodeRecord.getCodeId(), gDllCodeRecord.getParentPk(), gDllCodeRecord.getBusinessUnit());
            if (duplicateGDllCodes.size() > 0) {
                response.setMessage("DUPLICATE_POPUP_CODE");
                return response;
            } else {
                gDllCodesDAO.saveGDllCodesData(gDllCodeRecord);
            }
        } else if (request.getIsDeleting()) {
            gDllCodeRecord.setRStatus("I");
            gDllCodeRecord.setIsDefault("F");
            gDllCodesDAO.saveGDllCodesData(gDllCodeRecord);
            if ("T".equals(request.getAllowNestedCodes())) {
                List<Long> pkNumberList = new ArrayList<>();
                pkNumberList.add(gDllCodeRecord.getGDllCodesPk());
                deleteNestedPopupCodes(pkNumberList, gDllCodeRecord.getBusinessUnit());
            }
        } else if (request.getIsReactivation()) {
            if ("T".equals(request.getAllowNestedCodes()) && gDllCodeRecord.getParentPk() != 0) {
                reactivateNestedPopupCodes(gDllCodeRecord);
            } else {
                gDllCodeRecord.setRStatus("A");
                gDllCodeRecord.setIsDefault("F");
                gDllCodesDAO.saveGDllCodesData(gDllCodeRecord);
            }
        } else {
            if (request.getPreviousDefaultGDllCodeRecord() != null) {
                codeMaintenanceUtilDAO.saveOrUpdateObjects(Arrays.asList(gDllCodeRecord,request.getPreviousDefaultGDllCodeRecord()));
            } else {
                gDllCodesDAO.saveGDllCodesData(gDllCodeRecord);
            }
        }

        List<GDllCodes> gDllCodes = gDllCodesDAO.getFullGDllCodeList(gDllCodeRecord.getBusinessUnit());

        response.setgDllCodes(gDllCodes);

        return response;
    }

    private Boolean deleteNestedPopupCodes(List<Long> pkNumberList, String businessUnit) throws Throwable {
        while (pkNumberList.size() > 0) {
            List<GDllCodes> childRecords = gDllCodesDAO.getChildGDllCodeList(pkNumberList.get(0), businessUnit);
            for (int i = 0; i < childRecords.size(); i++) {
                GDllCodes gDllCodeRecord = childRecords.get(i);
                gDllCodeRecord.setRStatus("I");
                gDllCodesDAO.saveGDllCodesData(gDllCodeRecord);
                pkNumberList.add(gDllCodeRecord.getGDllCodesPk());
            }
            pkNumberList.remove(pkNumberList.get(0));
        }

        Boolean response = true;
        return response;
    }

    private Boolean reactivateNestedPopupCodes(GDllCodes gDllCodeRecord) throws Throwable {
        gDllCodeRecord.setRStatus("A");
        gDllCodeRecord.setIsDefault("F");
        gDllCodesDAO.saveGDllCodesData(gDllCodeRecord);
        GDllCodes parentRecord = gDllCodesDAO.getParentGDllCodeRecord(gDllCodeRecord.getParentPk(), gDllCodeRecord.getBusinessUnit());
        if (parentRecord != null) {
            reactivateNestedPopupCodes(parentRecord);
        }

        Boolean response = true;
        return response;
    }

    public CapabilityCodesListResponseDTO getCapabilityCodeList(CapabilityCodesListRequestDTO req) {
        CapabilityCodesListResponseDTO response = new CapabilityCodesListResponseDTO();
        List<String> businessUnits;
        if (req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        response.setCapabilityCodes(processCapabilityDAO.getCapabilityCodesList(businessUnits, req.getrStatus(), req.getStatusCode(), req.getStatusDesc()));
        return response;
    }

    public SfeWorkOrderPriorityListResponseDTO getSfeWorkOrderPriorityList(SfeWorkOrderPriorityListRequestDTO request) {
        SfeWorkOrderPriorityListResponseDTO response = new SfeWorkOrderPriorityListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setSfeWorkOrderPriorityList(sfeWorkOrderPriorityDAO.getSfeWorkOrderPriorityList(request.getPriority(), request.getRStatus(), businessUnitList));
        return response;
    }

    public SfeWorkOrderPriorityUpdateResponseDTO saveOrUpdateSfeWorkOrderPriority(SfeWorkOrderPriorityUpdateRequestDTO request) throws Exception {
        SfeWorkOrderPriorityUpdateResponseDTO response = new SfeWorkOrderPriorityUpdateResponseDTO();
        if (request.getSfeWorkOrderPriority().getSfeWorkOrderPriorityPk() > 0) {
            SfeWorkOrderPriority currentCode = sfeWorkOrderPriorityDAO.getSfeWorkOrderPriorityWithPK(request.getSfeWorkOrderPriority().getSfeWorkOrderPriorityPk());
            if (!currentCode.getPriority().equals(request.getSfeWorkOrderPriority().getPriority())) {
                request.setNewRecord(true);
            }
        }
        if (request.isNewRecord() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    SfeWorkOrderPriority.class,
                    "priority",
                    request.getSfeWorkOrderPriority().getPriority(),
                    request.getSfeWorkOrderPriority().getBusinessUnit(),
                    request.isNewRecord(),
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        SfeWorkOrderPriority recordToSave = request.getSfeWorkOrderPriority();
        if (recordToSave != null && sfeWorkOrderPriorityDAO.saveOrUpdateSfeWorkOrderPriority(recordToSave, recordToSave.getSfeWorkOrderPriorityPk() == 0)) {
            response.setSfeWorkOrderPriority(recordToSave);
        }
        return response;
    }

    private GSampleLetters getGSampleLettersData(List<String> businessUnitList, String inspectLevel, String codeLetter, long gSampleLettersPk) {
        GSampleLetters letter = new GSampleLetters();
        if (gSampleLettersPk > 0) {
            letter = gSampleLettersDAO.getGSampleLettersByIdentifier(gSampleLettersPk);
        } else {
            letter = gSampleLettersDAO.getGSampleLetters(businessUnitList, inspectLevel, codeLetter);
        }

        return letter;
    }

    public EndUsePartModelListResponseDTO getEndUsePartModelList(EndUsePartModelListRequestDTO request) {
        EndUsePartModelListResponseDTO response = new EndUsePartModelListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setEndUsePartModelList(gModelNumberDAO.getModelNumberList(businessUnitList,
                request.getModelNumber(),
                request.getModelDesc(),
                request.getLoginid(),
                request.getrStatus())
        );
        return response;
    }

    public EndUsePartModelUpdateResponseDTO updateSaveEndUsePartModel(EndUsePartModelUpdateRequestDTO request) throws Exception {
        EndUsePartModelUpdateResponseDTO response = new EndUsePartModelUpdateResponseDTO();
        GModelNumber gModelNumber;

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GModelNumber.class,
                    "modelNumber",
                    request.getEndUsePartModel().getModelNumber(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        gModelNumber = request.getEndUsePartModel();
        if (request.isCommentEdited()) {
            gModelNumber.setModelNumberMtsn(
                    memoService.saveMemo("G", gModelNumber.getBusinessUnit(), request.getCommentText(), gModelNumber.getModelNumberMtsn())
            );
        }
        gModelNumber.setRevisedBy(userInfo.getLoginId());
        gModelNumber.setDateRevised(dateUtils.getCurrentUTCDate());
        gModelNumberDAO.saveOrUpdateModelNumberRecord(gModelNumber, request.isIsNew());
        response.setEndUsePartModel(gModelNumber);

        return response;
    }

    public EndUsePartModelLoginIdRelationUpdateResponseDTO updateSaveEndUsePartModelLoginIdRelation(@RequestBody EndUsePartModelLoginIdRelationUpdateRequestDTO request) throws Exception {
        EndUsePartModelLoginIdRelationUpdateResponseDTO response = new EndUsePartModelLoginIdRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GModelToLoginidRel relation = null;
        if (request.isUpdateRelation()) {
            relation = gModelNumberDAO.getGModelToLoginRel(request.getGModelToLoginidRelPk());
        } else {
            relation = gModelNumberDAO.getGModelToLoginRelByModelNumberAndLoginId(request.getModelNumber(), request.getLoginId(), businessUnits);
        }
        if (relation != null && request.isNewRelation() == true) {
            response.setMessage("DUPLICATE_LOGIN_ID_RELATION");
        } else if (request.isDeleteRelation()) {
            if (relation != null) {
                gModelNumberDAO.deleteObject(relation);
            }
            response.setRelation(null);
        } else {
            if (relation == null) {
                relation = new GModelToLoginidRel();
            }
            relation.setModelNumber(request.getModelNumber());
            relation.setLoginid(request.getLoginId());
            relation.setBusinessUnit(request.getBusinessUnit());
            relation.setEmailRecipient(request.getEmailRecipient());
            gModelNumberDAO.saveOrUpdate(relation);
            response.setRelation(gModelNumberDAO.getGModelToLoginIdRelation(request.getModelNumber(), request.getLoginId(), businessUnits));
        }
        return response;
    }

    public EndUsePartModelLoginIdRelationListResponseDTO listEndUsePartModelLoginIdRelations(EndUsePartModelLoginIdRelationListingRequestDTO req) throws Exception {
        EndUsePartModelLoginIdRelationListResponseDTO endUsePartModelLoginIdRelations = new EndUsePartModelLoginIdRelationListResponseDTO();
        endUsePartModelLoginIdRelations.setRelationList(
                gModelNumberDAO.getGModelToLoginIdRelationList(
                        req.getModelNumber(),
                        Arrays.asList(req.getBusinessUnit())));
        return endUsePartModelLoginIdRelations;

    }

    public MassUpdateEndUsePartModelLoginIdRelResponseDTO massUpdateEndUsePartModelLoginIdRel(MassUpdateEndUsePartModelLoginRelRequestDTO request) {
        MassUpdateEndUsePartModelLoginIdRelResponseDTO response = new MassUpdateEndUsePartModelLoginIdRelResponseDTO();
        if (request.getModelNumbers() != null && request.getModelNumbers().size() > 0
                && request.getLoginIdFrm() != null && request.getLoginIdTo() != null) {
            List<String> loginIds = new ArrayList<>();
            loginIds.add(request.getLoginIdFrm());
            loginIds.add(request.getLoginIdTo());
            List<AcIds> acIds = accessControlDAO.getLoginIdRecords(loginIds);
            if (acIds == null || acIds.size() < 2) {
                response.setMessage("INVALID_LOGINID");
                response.setSuccess(false);
                return response;
            }
            List<GModelToLoginidRel> relationsToSave = new ArrayList<>();
            if (!request.getMarkConfirmed() && (request.getRelationsToBeSaved() == null || request.getRelationsToBeSaved().size() == 0)) {
                long recordsToBeUpdated = 0;
                List<GModelToLoginidRel> relationWithSpecificFromLoginId = gModelNumberDAO.getGModelToLoginRelationListByModelNumbersAndLoginId(request.getModelNumbers(), request.getLoginIdFrm(), request.getBusinessUnit());
                List<GModelToLoginidRel> relationWithSpecificToLoginId = gModelNumberDAO.getGModelToLoginRelationListByModelNumbersAndLoginId(request.getModelNumbers(), request.getLoginIdTo(), request.getBusinessUnit());
                for (GModelToLoginidRel relation : relationWithSpecificFromLoginId) {
                    boolean exist = relationWithSpecificToLoginId.stream().anyMatch(item -> item.getModelNumber().equals(relation.getModelNumber()));
                    if (!exist) {
                        recordsToBeUpdated += 1;
                        relation.setLoginid(request.getLoginIdTo());
                        relationsToSave.add(relation);
                    }
                }
                response.setMessage("YOU_ARE_ABOUT_TO_UPDATE_RECORDS_DO_YOU_WISH_TO_CONTINUE");
                response.setNumberOfRecordsToBeAffected(recordsToBeUpdated);
                response.setRealationsToBeSaved(relationsToSave);
            } else if (request.getRelationsToBeSaved() != null && request.getRelationsToBeSaved().size() > 0) {
                relationsToSave = request.getRelationsToBeSaved();
                response.setSuccess(gModelNumberDAO.saveOrUpdateObjects(relationsToSave));
            }
        }
        return response;
    }

    public GCategoryListResponseDTO getGCategoryList(GCategoryListRequestDTO request) {
        GCategoryListResponseDTO response = new GCategoryListResponseDTO();
        List<String> businessUnitList;
        if (request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setgCategoryList(gCategoryDAO.getGCategoryList(request, businessUnitList));
        return response;
    }

    public GCategorySaveUpdateResponseDTO saveUpdateGCategory(GCategorySaveUpdateRequestDTO request) throws Exception {
        GCategorySaveUpdateResponseDTO response = new GCategorySaveUpdateResponseDTO();

        if (request.getgCategory().getGCategoryPk() == 0 || request.getReactivating() == true) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GCategory.class,
                    "category",
                    request.getgCategory().getCategory(),
                    request.getBusinessUnit(),
                    request.getgCategory().getGCategoryPk() == 0 ? true : false,
                    request.getReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        GCategory gCategory = request.getgCategory();
        gCategory.setDateRevised(dateUtils.getCurrentUTCDate());
        gCategory.setRevisedBy(userInfo.getLoginId());
        gCategoryDAO.saveOrUpdate(gCategory);
        response.setgCategory(gCategoryDAO.getGCategoryByCategory(gCategory.getCategory(), request.getBusinessUnit()));

        return response;
    }

    public SaveLabelDataResponseDTO saveLabelData(SaveLabelDataRequestDTO request) throws Exception {
        SaveLabelDataResponseDTO response = new SaveLabelDataResponseDTO();
        SaveLabelDataProcessDTO saveLabelDataProcessDTO = processSaveLabelDataProcessDTOData(request);

        if (!isNull(request.getGtTransactionCSVData())) {
            List<LabelCheckOutToolNum> labelCheckOutToolNumList = saveLabelCheckOutToolNum(
                    request.getGtTransactionCSVData(), saveLabelDataProcessDTO);
            response.setLabelCheckOutToolNumList(labelCheckOutToolNumList);
            purgeLabelData("LABEL_CHECK_OUT_TOOL_NUM", saveLabelDataProcessDTO);
        }

        if (!isNull(request.getIpInspectCSVData())) {
            LabelIpInsp labelIpInsp = saveLabelIpInsp(request.getIpInspectCSVData(), saveLabelDataProcessDTO);
            response.setLabelIpInsp(labelIpInsp);
            purgeLabelData("LABEL_IP_INSP", saveLabelDataProcessDTO);
        }

        if (!isNull(request.getRiResultCSVData())) {
            LabelRiInsp labelRiInsp = saveLabelRiInsp(request.getRiResultCSVData(), saveLabelDataProcessDTO);
            response.setLabelRiInsp(labelRiInsp);
            purgeLabelData("LABEL_RI_INSP", saveLabelDataProcessDTO);
        }

        if (!isNull(request.getGtCalCSVData())) {
            LabelGtCal labelGtCal = saveLabelGtCal(request.getGtCalCSVData(), saveLabelDataProcessDTO);
            response.setLabelGtCal(labelGtCal);
            purgeLabelData("LABEL_GT_CAL", saveLabelDataProcessDTO);
        }

        if (!isNull(request.getNcDfctCSVData())) {
            LabelNcDfct labelNcDfct = saveLabelNcDfct(request.getNcDfctCSVData(), saveLabelDataProcessDTO);
            response.setLabelNcDfct(labelNcDfct);
            purgeLabelData("LABEL_NC_DFCT", saveLabelDataProcessDTO);
        }

        return response;
    }

    private SaveLabelDataProcessDTO processSaveLabelDataProcessDTOData(SaveLabelDataRequestDTO request) {
        String businessUnit = request.getBusinessUnit();
        GBusinessUnit businessUnitObj = businessUnitDao.getGBusinessUnit(businessUnit);
        Date currentDate = dateUtils.getCurrentUTCDate();
        Long noOfDaysToPurgeLog = businessUnitObj.getPurgeDbRecordsOlderThan();
        Date removeBeforeDate = new Date(currentDate.getTime() - noOfDaysToPurgeLog * DAY_IN_MS);

        SaveLabelDataProcessDTO saveLabelDataProcessDTO = new SaveLabelDataProcessDTO();
        saveLabelDataProcessDTO.setBusinessUnit(businessUnit);
        saveLabelDataProcessDTO.setCurrentDate(currentDate);
        saveLabelDataProcessDTO.setNoOfDaysToPurgeLog(noOfDaysToPurgeLog);
        saveLabelDataProcessDTO.setRemoveBeforeDate(removeBeforeDate);

        return saveLabelDataProcessDTO;
    }

    private void purgeLabelData(String tableName, SaveLabelDataProcessDTO saveLabelDataProcessDTO) throws Exception {
        if (saveLabelDataProcessDTO.getNoOfDaysToPurgeLog() > 0) {
            businessUnitDao.deleteLabelDataFromTable(saveLabelDataProcessDTO.getBusinessUnit(), tableName,
                    saveLabelDataProcessDTO.getRemoveBeforeDate());
        }
    }

    private List<LabelCheckOutToolNum> saveLabelCheckOutToolNum(GtTransactionOutCvsDTO gtTransactionCSVData,
                                                                SaveLabelDataProcessDTO saveLabelDataProcessDTO) throws Exception {
        List<LabelCheckOutToolNum> labelCheckOutToolNumList = new ArrayList<>();
        List<GtTransactionOutCvsListDTO> csvList = gtTransactionCSVData.getCvsList();

        for (GtTransactionOutCvsListDTO csvData : csvList) {
            LabelCheckOutToolNum labelCheckOutToolNum = new LabelCheckOutToolNum();
            copyProperties(csvData, labelCheckOutToolNum);
            Date calDueDate = new SimpleDateFormat("MM/dd/yyyy").parse(csvData.getCalDueDate());
            labelCheckOutToolNum.setCalDueDate(calDueDate);
            labelCheckOutToolNum.setBusinessUnit(saveLabelDataProcessDTO.getBusinessUnit());
            labelCheckOutToolNum.setDateGenerated(saveLabelDataProcessDTO.getCurrentDate());
            businessUnitDao.saveOrUpdateObject(labelCheckOutToolNum);
            labelCheckOutToolNumList.add(labelCheckOutToolNum);
        }
        return labelCheckOutToolNumList;
    }

    private LabelIpInsp saveLabelIpInsp(IPInspectResultCSVGenerateRequestDTO request,
                                        SaveLabelDataProcessDTO saveLabelDataProcessDTO) throws Exception {
        LabelIpInsp labelIpInsp = new LabelIpInsp();
        copyProperties(request, labelIpInsp);
        if (!isNullorEmpty(request.getRemarks())) {
            labelIpInsp.setRemarks(new SerialClob(request.getRemarks().toCharArray()));
        }
        if (!isNull(request.getLotQty())) {
            labelIpInsp.setLotQty(BigDecimal.valueOf(request.getLotQty().longValue()));
        }
        handleSerialListForLabelIpInsp(request, labelIpInsp);
        labelIpInsp.setBusinessUnit(saveLabelDataProcessDTO.getBusinessUnit());
        labelIpInsp.setDateGenerated(saveLabelDataProcessDTO.getCurrentDate());
        businessUnitDao.saveOrUpdateObject(labelIpInsp);
        return labelIpInsp;
    }

    private void handleSerialListForLabelIpInsp(IPInspectResultCSVGenerateRequestDTO request, LabelIpInsp labelIpInsp) throws Exception {
        int serialListSize = request.getSerialList().size();
        if (serialListSize > 0) {
            String ncNumberString = "NcNumber";
            String ncStatusString = "NcStatus";
            Class[] argument = new Class[1];
            for (int index = 0; index < serialListSize; index++) {
                argument[0] = Long.class;
                String ncNumberFunctionName = "set" + ncNumberString + String.valueOf(index + 1);
                Long ncNumber = request.getSerialList().get(index).getChildNcsn();
                String ncStatus = request.getSerialList().get(index).getChildNcsnStatus();
                Method method = LabelIpInsp.class.getDeclaredMethod(ncNumberFunctionName, argument);
                if (!isNull(ncNumber)) {
                    method.invoke(labelIpInsp, ncNumber);
                }

                argument[0] = String.class;
                String ncStatusFunctionName = "set" + ncStatusString + String.valueOf(index + 1);
                method = LabelIpInsp.class.getDeclaredMethod(ncStatusFunctionName, argument);
                if (!isNull(ncStatus)) {
                    method.invoke(labelIpInsp, ncStatus);
                }
            }
        }
    }

    private LabelRiInsp saveLabelRiInsp(RiResultCSVGenerateRequestDTO riResultCSVData,
                                        SaveLabelDataProcessDTO saveLabelDataProcessDTO) throws Exception {
        LabelRiInsp labelRiInsp = new LabelRiInsp();
        copyProperties(riResultCSVData, labelRiInsp);
        labelRiInsp.setRemarks(new SerialClob(riResultCSVData.getRemarks().toCharArray()));
        labelRiInsp.setBusinessUnit(saveLabelDataProcessDTO.getBusinessUnit());
        labelRiInsp.setDateGenerated(saveLabelDataProcessDTO.getCurrentDate());
        businessUnitDao.saveOrUpdateObject(labelRiInsp);
        return labelRiInsp;
    }

    private LabelGtCal saveLabelGtCal(GtCalCSVGenerateRequestDTO gtCalResultCSVData,
                                      SaveLabelDataProcessDTO saveLabelDataProcessDTO) throws Exception {
        LabelGtCal labelGtCal = new LabelGtCal();
        copyProperties(gtCalResultCSVData, labelGtCal);
        labelGtCal.setBusinessUnit(saveLabelDataProcessDTO.getBusinessUnit());
        labelGtCal.setDateGenerated(saveLabelDataProcessDTO.getCurrentDate());
        businessUnitDao.saveOrUpdateObject(labelGtCal);
        return labelGtCal;
    }

    private LabelNcDfct saveLabelNcDfct(NcDfctCSVGenerateRequestDTO ncDfctResultCSVData,
                                        SaveLabelDataProcessDTO saveLabelDataProcessDTO) throws Exception {
        LabelNcDfct labelNcDfct = new LabelNcDfct();
        copyProperties(ncDfctResultCSVData, labelNcDfct);
        labelNcDfct.setBusinessUnit(saveLabelDataProcessDTO.getBusinessUnit());
        labelNcDfct.setDateGenerated(saveLabelDataProcessDTO.getCurrentDate());
        businessUnitDao.saveOrUpdateObject(labelNcDfct);
        return labelNcDfct;
    }

    public GetEventPartNumberRelListResponseDTO getEventPartNumberRelList(GetEventPartNumberRelListRequestDTO req) {
        GetEventPartNumberRelListResponseDTO response = new GetEventPartNumberRelListResponseDTO();
        response.setEventPartNumberRelList(snEventDAO.getEventPartNumberRelList(req.getBusinessUnit(), req.getEventType(), req.getrStatus(), req.getRevision()));
        return response;
    }

    public GetEventPartNumberRelListResponseDTO saveUpdateEventPartNumberRel(SaveUpdateEventPartNumberRelRequestDTO req) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(req.getBusinessUnit());
        SnEvent event = snEventDAO.getEvent(req.getEventType(), null, businessUnits);
        long revision = event.getRevision();
        GetEventPartNumberRelListResponseDTO response = new GetEventPartNumberRelListResponseDTO();
        List<SnEventPartNumberRel> oldEventPartNumberRelList = snEventDAO.getActualEventPartNumberRelList(req.getBusinessUnit(), req.getEventType(), null);
        List<SnEventPartNumberRel> allEventPartNumberRelList = req.getEventPartNumberRelList();
        Date now = dateUtils.getCurrentUTCDate();
        for (SnEventPartNumberRel eventPartNumberRel : allEventPartNumberRelList) {
            for (int i = 0; i < oldEventPartNumberRelList.size(); i++) {
                SnEventPartNumberRel oldEventPartNumberRel = oldEventPartNumberRelList.get(i);
                if (!isNull(eventPartNumberRel.getPartNumber()) && !isNull(oldEventPartNumberRel.getPartNumber())
                        && eventPartNumberRel.getPartNumber().equals(oldEventPartNumberRel.getPartNumber())
                        && !isNull(eventPartNumberRel.getOrigBusinessUnit()) && !isNull(oldEventPartNumberRel.getOrigBusinessUnit()) &&
                        eventPartNumberRel.getOrigBusinessUnit().equals(oldEventPartNumberRel.getOrigBusinessUnit())) {
                    oldEventPartNumberRelList.remove(i);
                    break;
                }
            }
            eventPartNumberRel.setSnEventPartNumberRelPk(0);
            eventPartNumberRel.setEventType(req.getEventType());
            eventPartNumberRel.setBusinessUnit(req.getBusinessUnit());
            eventPartNumberRel.setDateModified(now);
            eventPartNumberRel.setWhoModified(userInfo.getLoginId());
            eventPartNumberRel.setRevision(revision);
        }
        for (SnEventPartNumberRel oldEventPartNumberRel : oldEventPartNumberRelList) {
            SnEventPartNumberRel copiedEventPartNumberRel = new SnEventPartNumberRel();
            copyProperties(oldEventPartNumberRel, copiedEventPartNumberRel);
            copiedEventPartNumberRel.setSnEventPartNumberRelPk(0);
            copiedEventPartNumberRel.setRevision(revision);
            copiedEventPartNumberRel.setRStatus("I");
            allEventPartNumberRelList.add(copiedEventPartNumberRel);
        }
        snEventDAO.saveObjects(allEventPartNumberRelList);
        List<SnEventPartNumberRel> activeEventPartNumberRel =
                allEventPartNumberRelList.stream().filter(rel -> "A".equals(rel.getRStatus())).collect(Collectors.toList());
        List<SnEventSegmentRel> segmentRelList = snEventDAO.getActualEventSegmentRelList(req.getBusinessUnit(), req.getEventType(), "A");
        List<SnEventSegmentRel> newSegmentRelList = new ArrayList<>();
        for (SnEventPartNumberRel eventPartNumberRel : activeEventPartNumberRel) {
            List<GItemMasterRelSegment> relSegmentList = itemDAO.getActualRelatedSegmentList(eventPartNumberRel.getOrigBusinessUnit(), eventPartNumberRel.getPartNumber(), "A");
            for (GItemMasterRelSegment relSegment : relSegmentList) {
                boolean found = false;
                for (int i = 0; i < newSegmentRelList.size(); i++) {
                    SnEventSegmentRel segmentRel = newSegmentRelList.get(i);
                    if (!isNull(relSegment.getOrigBusinessUnit()) && relSegment.getOrigBusinessUnit().equals(segmentRel.getOrigBusinessUnit()) &&
                            relSegment.getElementId() == segmentRel.getElementId()) {
                        found = true;
                        break;
                    }
                }
                if (!found) {
                    for (int i = 0; i < segmentRelList.size(); i++) {
                        SnEventSegmentRel segmentRel = segmentRelList.get(i);
                        if (!isNull(relSegment.getOrigBusinessUnit()) && relSegment.getOrigBusinessUnit().equals(segmentRel.getOrigBusinessUnit()) &&
                                relSegment.getElementId() == segmentRel.getElementId()) {
                            found = true;
                            newSegmentRelList.add(segmentRel);
                            segmentRelList.remove(i);
                            break;
                        }
                    }
                }
                if (!found) {
                    SnEventSegmentRel newSegmentRel = new SnEventSegmentRel();
                    newSegmentRel.setEventType(req.getEventType());
                    newSegmentRel.setBusinessUnit(req.getBusinessUnit());
                    newSegmentRel.setElementId(relSegment.getElementId());
                    newSegmentRel.setOrigBusinessUnit(relSegment.getOrigBusinessUnit());
                    newSegmentRel.setRStatus("A");
                    newSegmentRel.setAppliesToEvent("T");
                    newSegmentRelList.add(newSegmentRel);
                }
            }
        }
        SaveUpdateEventSegmentRelRequestDTO saveUpdateEventSegmentRelReq = new SaveUpdateEventSegmentRelRequestDTO();
        saveUpdateEventSegmentRelReq.setEventType(req.getEventType());
        saveUpdateEventSegmentRelReq.setBusinessUnit(req.getBusinessUnit());
        saveUpdateEventSegmentRelReq.setEventSegmentRelList(newSegmentRelList);
        saveUpdateEventSegmentRel(saveUpdateEventSegmentRelReq);
        response.setEventPartNumberRelList(snEventDAO.getEventPartNumberRelList(req.getBusinessUnit(), req.getEventType(), null, null));
        return response;
    }

    public GetEventSegmentRelListResponseDTO getEventSegmentRelList(GetEventSegmentRelListRequestDTO req) {
        GetEventSegmentRelListResponseDTO response = new GetEventSegmentRelListResponseDTO();
        response.setEventSegmentRelList(snEventDAO.getEventSegmentRelList(req.getBusinessUnit(), req.getEventType(), "A", req.getRevision()));
        return response;
    }

    public GetEventSegmentRelListResponseDTO saveUpdateEventSegmentRel(SaveUpdateEventSegmentRelRequestDTO req) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(req.getBusinessUnit());
        SnEvent event = snEventDAO.getEvent(req.getEventType(), null, businessUnits);
        long revision = event.getRevision();
        GetEventSegmentRelListResponseDTO response = new GetEventSegmentRelListResponseDTO();
        List<SnEventSegmentRel> oldEventSegmentRelList = snEventDAO.getActualEventSegmentRelList(req.getBusinessUnit(), req.getEventType(), null);
        List<SnEventSegmentRel> allEventSegmentRelList = req.getEventSegmentRelList();
        Date now = dateUtils.getCurrentUTCDate();
        for (SnEventSegmentRel eventSegmentRel : allEventSegmentRelList) {
            for (int i = 0; i < oldEventSegmentRelList.size(); i++) {
                SnEventSegmentRel oldEventSegmentRel = oldEventSegmentRelList.get(i);
                if (eventSegmentRel.getElementId() == oldEventSegmentRel.getElementId()
                        && !isNull(eventSegmentRel.getOrigBusinessUnit()) && !isNull(oldEventSegmentRel.getOrigBusinessUnit()) &&
                        eventSegmentRel.getOrigBusinessUnit().equals(oldEventSegmentRel.getOrigBusinessUnit())) {
                    oldEventSegmentRelList.remove(i);
                    break;
                }
            }
            eventSegmentRel.setSnEventSegmentRelPk(0);
            eventSegmentRel.setEventType(req.getEventType());
            eventSegmentRel.setBusinessUnit(req.getBusinessUnit());
            eventSegmentRel.setDateModified(now);
            eventSegmentRel.setWhoModified(userInfo.getLoginId());
            eventSegmentRel.setRevision(revision);
        }
        for (SnEventSegmentRel oldEventSegmentRel : oldEventSegmentRelList) {
            SnEventSegmentRel copiedEventSegmentRel = new SnEventSegmentRel();
            copyProperties(oldEventSegmentRel, copiedEventSegmentRel);
            copiedEventSegmentRel.setSnEventSegmentRelPk(0);
            copiedEventSegmentRel.setRevision(revision);
            copiedEventSegmentRel.setRStatus("I");
            allEventSegmentRelList.add(copiedEventSegmentRel);
        }
        snEventDAO.saveObjects(allEventSegmentRelList);
        response.setEventSegmentRelList(snEventDAO.getEventSegmentRelList(req.getBusinessUnit(), req.getEventType(), "A", null));
        return response;
    }

    public GetEventSegmentRelPartsResponseDTO getEventSegmentRelParts(GetEventSegmentRelPartsRequestDTO req) {
        GetEventSegmentRelPartsResponseDTO response = new GetEventSegmentRelPartsResponseDTO();
        response.setItemMasterList(snEventDAO.getEventSegmentRelParts(req.getBusinessUnit(), req.getElementId()));
        return response;
    }

    public DefectCodeUpdateResponseDTO getInactiveDefectCode(DefectCodeFindFormRequestDTO request) {
        DefectCodeUpdateResponseDTO response = new DefectCodeUpdateResponseDTO();
        //Same business units is used as
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GDefectCodes> defectCodes = defectCodesDAO.getDefectCodesList(request, businessUnits);
        response.setDefectRecord(!isNull(defectCodes) && !defectCodes.isEmpty() ? defectCodes.get(0) : null);
        return response;
    }

    public void deleteGtTypeRelations(String gtype, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        List<AcGtAccess> acGtAccesses = utilDAO.getRelationData(businessUnitList, gtype, "gtype", AcGtAccess.class);
        gtTypeDAO.deleteObjects(acGtAccesses);
    }

//    public Common5WhyPopupResponseDTO get5WhyPopupData(Get5WhyPopupRequestDTO request) {
//        String snFieldName = "";
//        String letterFieldName = "";
//        Class className = CH5WhyPopup.class;
//        if ("CH".equals(request.getModuleName())) {
//            snFieldName = "chsn";
//            letterFieldName = "chLetter";
//            className = CH5WhyPopup.class;
//        } else if ("CA".equals(request.getModuleName())) {
//            snFieldName = "casn";
//            letterFieldName = "caLetter";
//            className = CA5WhyPopup.class;
//        } else if ("NC".equals(request.getModuleName())) {
//            snFieldName = "ncsn";
//            letterFieldName = "ncLetter";
//            className = NC5WhyPopup.class;
//        }
//        Object result = codeMaintenanceUtilDAO.get5WhyPopupData(request, className, snFieldName, letterFieldName);
//        Common5WhyPopupResponseDTO response = new Common5WhyPopupResponseDTO();
//        if (!isNull(result)) {
//            if ("CH".equals(request.getModuleName())) {
//                CH5WhyPopup ch5WhyPopup = (CH5WhyPopup) result;
//                PropertyHelper.copyProperties(ch5WhyPopup, response);
//                response.setModule5WhyPopupPk(ch5WhyPopup.getcH5WhyPopupPk());
//                response.setModulesn(ch5WhyPopup.getChsn());
//                response.setModuleType(request.getModuleName());
//                setMemoTextFor5WhyEditors(response);
//            } else if ("CA".equals(request.getModuleName())) {
//                CA5WhyPopup ca5WhyPopup = (CA5WhyPopup)result;
//                PropertyHelper.copyProperties(ca5WhyPopup, response);
//                response.setModule5WhyPopupPk(ca5WhyPopup.getCa5WhyPopupPk());
//                response.setModulesn(ca5WhyPopup.getCasn());
//                response.setModuleType(request.getModuleName());
//                setMemoTextFor5WhyEditors(response);
//            } else if ("NC".equals(request.getModuleName())) {
//                NC5WhyPopup nc5WhyPopup = (NC5WhyPopup)result;
//                PropertyHelper.copyProperties(nc5WhyPopup, response);
//                response.setModule5WhyPopupPk(nc5WhyPopup.getNc5WhyPopupPk());
//                response.setModulesn(nc5WhyPopup.getNcsn());
//                response.setModuleType(request.getModuleName());
//                setMemoTextFor5WhyEditors(response);
//            }
//        }
//        response.setLetter(request.getLetter());
//        response.setWhoModified(userInfo.getLoginId());
//        return response;
//    }


    public BaseDTO save5WhyPopupData(Common5WhyPopupResponseDTO request) {
        BaseDTO response = new BaseDTO();
        saveMemoTextFor5WhyEditors(request);
        request.setDateModified(dateUtils.getCurrentUTCDate());
        request.setWhoModified(userInfo.getLoginId());
        if ("CH".equals(request.getModuleType())) {
            saveCH5WhyPopupData(request);
        } else if ("NC".equals(request.getModuleType())) {
            saveNC5WhyPopupData(request);
        } else if ("CA".equals(request.getModuleType())) {
            saveCA5WhyPopupData(request);
        }

        return response;
    }

    public void saveCH5WhyPopupData (Common5WhyPopupResponseDTO request) {
        CH5WhyPopup ch5WhyPopup = new CH5WhyPopup();
        CH5WhyPopupAudit  ch5WhyPopupAudit = new CH5WhyPopupAudit();
        PropertyHelper.copyProperties(request, ch5WhyPopup);
        ch5WhyPopup.setcH5WhyPopupPk(request.getModule5WhyPopupPk());
        ch5WhyPopup.setChsn(request.getModulesn());
        ch5WhyPopup.setChLetter(request.getLetter());
        ch5WhyPopup.setDateModified(dateUtils.getCurrentUTCDate());
        ch5WhyPopup.setRevision(request.getRevision() + 1);
        ch5WhyPopup.setChLetterOrd(request.getLetterOrd());
        codeMaintenanceUtilDAO.saveOrUpdate(ch5WhyPopup);
        PropertyHelper.copyProperties(ch5WhyPopup, ch5WhyPopupAudit);
        codeMaintenanceUtilDAO.saveOrUpdate(ch5WhyPopupAudit);
    }

    public void saveNC5WhyPopupData (Common5WhyPopupResponseDTO request) {
        NC5WhyPopup nc5WhyPopup = new NC5WhyPopup();
        NC5WhyPopupAudit  nc5WhyPopupAudit = new NC5WhyPopupAudit();
        PropertyHelper.copyProperties(request, nc5WhyPopup);
        nc5WhyPopup.setNc5WhyPopupPk(request.getModule5WhyPopupPk());
        nc5WhyPopup.setNcsn(request.getModulesn());
        nc5WhyPopup.setNcLetter(request.getLetter());
        nc5WhyPopup.setDateModified(dateUtils.getCurrentUTCDate());
        nc5WhyPopup.setRevision(request.getRevision() + 1);
        nc5WhyPopupAudit.setNcLetterOrd(request.getLetterOrd());
        codeMaintenanceUtilDAO.saveOrUpdate(nc5WhyPopup);
        PropertyHelper.copyProperties(nc5WhyPopup, nc5WhyPopupAudit);
        codeMaintenanceUtilDAO.saveOrUpdate(nc5WhyPopupAudit);
    }

    public void saveCA5WhyPopupData (Common5WhyPopupResponseDTO request) {
        CA5WhyPopup ca5WhyPopup = new CA5WhyPopup();
        CA5WhyPopupAudit  ca5WhyPopupAudit = new CA5WhyPopupAudit();
        PropertyHelper.copyProperties(request, ca5WhyPopup);
        ca5WhyPopup.setCa5WhyPopupPk(request.getModule5WhyPopupPk());
        ca5WhyPopup.setCasn(request.getModulesn());
        ca5WhyPopup.setCaLetter(request.getLetter());
        ca5WhyPopup.setDateModified(dateUtils.getCurrentUTCDate());
        ca5WhyPopup.setRevision(request.getRevision() + 1);
        ca5WhyPopup.setCaLetterOrd(request.getLetterOrd());
        codeMaintenanceUtilDAO.saveOrUpdate(ca5WhyPopup);
        PropertyHelper.copyProperties(ca5WhyPopup, ca5WhyPopupAudit);
        codeMaintenanceUtilDAO.saveOrUpdate(ca5WhyPopupAudit);
    }


    private void setMemoTextFor5WhyEditors(Common5WhyPopupResponseDTO response) {
        if (response.getWhy1Mtsn() > 0) {
            response.setFiveWhyText1(get5WhyTextFromMtsn(response.getModuleType(), response.getWhy1Mtsn(), response.getBusinessUnit()));
        }
        if (response.getWhy2Mtsn() > 0) {
            response.setFiveWhyText2(get5WhyTextFromMtsn(response.getModuleType(), response.getWhy2Mtsn(), response.getBusinessUnit()));
        }
        if (response.getWhy3Mtsn() > 0) {
            response.setFiveWhyText3(get5WhyTextFromMtsn(response.getModuleType(), response.getWhy3Mtsn(), response.getBusinessUnit()));
        }
        if (response.getWhy4Mtsn() > 0) {
            response.setFiveWhyText4(get5WhyTextFromMtsn(response.getModuleType(), response.getWhy4Mtsn(), response.getBusinessUnit()));
        }
        if (response.getWhy5Mtsn() > 0) {
            response.setFiveWhyText5(get5WhyTextFromMtsn(response.getModuleType(), response.getWhy5Mtsn(), response.getBusinessUnit()));
        }
        if (response.getRootCauseMtsn() > 0) {
            response.setRootCauseText(get5WhyTextFromMtsn(response.getModuleType(), response.getRootCauseMtsn(), response.getBusinessUnit()));
        }
    }

    private void saveMemoTextFor5WhyEditors(Common5WhyPopupResponseDTO response) {
        if (response.isFiveWhyText1Revised()) {
            response.setWhy1Mtsn(memosDAO.updateMemo(response.getModuleType(), response.getFiveWhyText1(), response.getBusinessUnit(), response.getWhy1Mtsn()));
        }
        if (response.isFiveWhyText2Revised()) {
            response.setWhy2Mtsn(memosDAO.updateMemo(response.getModuleType(), response.getFiveWhyText2(), response.getBusinessUnit(), response.getWhy2Mtsn()));
        }
        if (response.isFiveWhyText3Revised()) {
            response.setWhy3Mtsn(memosDAO.updateMemo(response.getModuleType(), response.getFiveWhyText3(), response.getBusinessUnit(), response.getWhy3Mtsn()));
        }
        if (response.isFiveWhyText4Revised()) {
            response.setWhy4Mtsn(memosDAO.updateMemo(response.getModuleType(), response.getFiveWhyText4(), response.getBusinessUnit(), response.getWhy4Mtsn()));
        }
        if (response.isFiveWhyText5Revised()) {
            response.setWhy5Mtsn(memosDAO.updateMemo(response.getModuleType(), response.getFiveWhyText5(), response.getBusinessUnit(), response.getWhy5Mtsn()));
        }
        if (response.isRootCauseTextRevised()) {
            response.setRootCauseMtsn(memosDAO.updateMemo(response.getModuleType(), response.getRootCauseText(), response.getBusinessUnit(), response.getRootCauseMtsn()));
        }
    }

    private String get5WhyTextFromMtsn(String moduleType, long mtsn, String businessUnit) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType(moduleType);
        memoReq.setMtsn(mtsn);
        memoReq.setrStatus("");
        memoReq.setBusinessUnit(userInfo.getBusinessUnit());
        MemoResponseDTO memoText = memoService.getMemoText(memoReq, businessUnit);
        return memoText.getText();
    }


//    public  Common5WhyPopupResponseListDTO  get5WhyPopupDataForAuditTrail(Get5WhyPopupRequestDTO request) {
//        Common5WhyPopupResponseListDTO  response = new Common5WhyPopupResponseListDTO();
//        List<CH5WhyPopup> result = codeMaintenanceUtilDAO.get5WhyPopupDataForAuditTrail(request);
//        response.setWhyPopUPList(result);
//        return response;
//
//    }
    public WhyPopUpDTO fill5WhyPopupData (Common5WhyPopupResponseDTO data) {

        WhyPopUpDTO whyPopUpDTO = new WhyPopUpDTO();
        whyPopUpDTO.setRevision(data.getRevision());
        whyPopUpDTO.setDateModified(data.getDateModified());
        whyPopUpDTO.setWhyText1(StringHelper.replaceUnsupportedHtmlTagsInJasper((data.getFiveWhyText1())));
        whyPopUpDTO.setWhyText2(StringHelper.replaceUnsupportedHtmlTagsInJasper((data.getFiveWhyText2())));
        whyPopUpDTO.setWhyText3(StringHelper.replaceUnsupportedHtmlTagsInJasper((data.getFiveWhyText3())));
        whyPopUpDTO.setWhyText4(StringHelper.replaceUnsupportedHtmlTagsInJasper((data.getFiveWhyText4())));
        whyPopUpDTO.setWhyText5(StringHelper.replaceUnsupportedHtmlTagsInJasper((data.getFiveWhyText5())));
        whyPopUpDTO.setRootCauseText(StringHelper.replaceUnsupportedHtmlTagsInJasper((data.getRootCauseText())));
        whyPopUpDTO.setWhoModified(data.getWhoModified());
        return whyPopUpDTO;
    }

    public Common5WhyPopupResponseListDTO get5WhyPopupData(Get5WhyPopupRequestDTO request) {

        Common5WhyPopupResponseListDTO response = new Common5WhyPopupResponseListDTO();
        String snFieldName = "";
        String letterFieldName = "";
        Class className = Correct.class;
        if ("CH".equals(request.getModuleName())) {
            if (!isNull(request.getFromAuditTrail()) && request.getFromAuditTrail()) {
                className = CH5WhyPopupAudit.class;
            } else {
                className = CH5WhyPopup.class;
            }
            snFieldName = "chsn";
            letterFieldName = "chLetter";

        } else if ("CA".equals(request.getModuleName())) {
            if (!isNull(request.getFromAuditTrail()) && request.getFromAuditTrail()) {
                className = CA5WhyPopupAudit.class;
            } else {
                className = CA5WhyPopup.class;
            }
            snFieldName = "casn";
            letterFieldName = "caLetter";
        } else if ("NC".equals(request.getModuleName())) {
            if (!isNull(request.getFromAuditTrail()) && request.getFromAuditTrail()) {
                className = NC5WhyPopupAudit.class;
            } else {
                className = NC5WhyPopup.class;
            }
            snFieldName = "ncsn";
            letterFieldName = "ncLetter";
        }
        List<Object> resultList = codeMaintenanceUtilDAO.get5WhyPopupDataForAuditTrail(request, className, snFieldName, letterFieldName);

        List<Common5WhyPopupResponseDTO> responseList = new ArrayList<>();
        if (resultList.size() > 0) {
            if ("CH".equals(request.getModuleName())) {
                if (request.getFromAuditTrail()) {
                    for (Object result : resultList) {
                        Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                        Common5WhyPopupResponseDTO popUpresponse = new Common5WhyPopupResponseDTO();
                        CH5WhyPopupAudit ch5WhyPopupAudit = (CH5WhyPopupAudit) result;
                        PropertyHelper.copyProperties(ch5WhyPopupAudit, popUpresponse);
                        popUpresponse.setModule5WhyPopupPk(ch5WhyPopupAudit.getcH5WhyPopupPk());
                        popUpresponse.setModulesn(ch5WhyPopupAudit.getChsn());
                        popUpresponse.setModuleType(request.getModuleName());
                        popUpresponse.setLetter(request.getLetter());
                        setMemoTextFor5WhyEditors(popUpresponse);
                        PropertyHelper.copyProperties(popUpresponse, temp);
                        responseList.add(temp);
                    }
                } else {
                    for (Object result : resultList) {
                        Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                        Common5WhyPopupResponseDTO popUpresponse = new Common5WhyPopupResponseDTO();
                        CH5WhyPopup ch5WhyPopup = (CH5WhyPopup) result;
                        PropertyHelper.copyProperties(ch5WhyPopup, popUpresponse);
                        popUpresponse.setModule5WhyPopupPk(ch5WhyPopup.getcH5WhyPopupPk());
                        popUpresponse.setModulesn(ch5WhyPopup.getChsn());
                        popUpresponse.setModuleType(request.getModuleName());
                        popUpresponse.setLetter(request.getLetter());
                        setMemoTextFor5WhyEditors(popUpresponse);
                        PropertyHelper.copyProperties(popUpresponse, temp);
                        responseList.add(temp);
                    }
                }
            } else if ("NC".equals(request.getModuleName())) {
                if (request.getFromAuditTrail()) {
                    for (Object result : resultList) {
                        Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                        Common5WhyPopupResponseDTO popUpresponse = new Common5WhyPopupResponseDTO();
                        NC5WhyPopupAudit nc5WhyPopupAudit = (NC5WhyPopupAudit) result;
                        PropertyHelper.copyProperties(nc5WhyPopupAudit, popUpresponse);
                        popUpresponse.setModule5WhyPopupPk(nc5WhyPopupAudit.getNc5WhyPopupPk());
                        popUpresponse.setModulesn(nc5WhyPopupAudit.getNcsn());
                        popUpresponse.setModuleType(request.getModuleName());
                        popUpresponse.setLetter(request.getLetter());
                        setMemoTextFor5WhyEditors(popUpresponse);
                        PropertyHelper.copyProperties(popUpresponse, temp);
                        responseList.add(temp);
                    }
                } else {
                    for (Object result : resultList) {
                        Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                        Common5WhyPopupResponseDTO popUpresponse = new Common5WhyPopupResponseDTO();
                        NC5WhyPopup nc5WhyPopup = (NC5WhyPopup) result;
                        PropertyHelper.copyProperties(nc5WhyPopup, popUpresponse);
                        popUpresponse.setModule5WhyPopupPk(nc5WhyPopup.getNc5WhyPopupPk());
                        popUpresponse.setModulesn(nc5WhyPopup.getNcsn());
                        popUpresponse.setModuleType(request.getModuleName());
                        popUpresponse.setLetter(request.getLetter());
                        setMemoTextFor5WhyEditors(popUpresponse);
                        PropertyHelper.copyProperties(popUpresponse, temp);
                        responseList.add(temp);
                    }
                }
            } else if ("CA".equals(request.getModuleName())) {
                if (request.getFromAuditTrail()) {
                    for (Object result : resultList) {
                        Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                        Common5WhyPopupResponseDTO popUpresponse = new Common5WhyPopupResponseDTO();
                        CA5WhyPopupAudit ca5WhyPopupAudit = (CA5WhyPopupAudit) result;
                        PropertyHelper.copyProperties(ca5WhyPopupAudit, popUpresponse);
                        popUpresponse.setModule5WhyPopupPk(ca5WhyPopupAudit.getCa5WhyPopupPk());
                        popUpresponse.setModulesn(ca5WhyPopupAudit.getCasn());
                        popUpresponse.setModuleType(request.getModuleName());
                        popUpresponse.setLetter(request.getLetter());
                        setMemoTextFor5WhyEditors(popUpresponse);
                        PropertyHelper.copyProperties(popUpresponse, temp);
                        responseList.add(temp);
                    }
                } else {
                    for (Object result : resultList) {
                        Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                        Common5WhyPopupResponseDTO popUpresponse = new Common5WhyPopupResponseDTO();
                        CA5WhyPopup ca5WhyPopup = (CA5WhyPopup) result;
                        PropertyHelper.copyProperties(ca5WhyPopup, popUpresponse);
                        popUpresponse.setModule5WhyPopupPk(ca5WhyPopup.getCa5WhyPopupPk());
                        popUpresponse.setModulesn(ca5WhyPopup.getCasn());
                        popUpresponse.setModuleType(request.getModuleName());
                        popUpresponse.setLetter(request.getLetter());
                        setMemoTextFor5WhyEditors(popUpresponse);
                        PropertyHelper.copyProperties(popUpresponse, temp);
                        responseList.add(temp);
                    }
                }
            }
        } else {
            if (!request.getFromAuditTrail()) {
                Common5WhyPopupResponseDTO temp = new Common5WhyPopupResponseDTO();
                temp.setLetter(request.getLetter());
                temp.setModuleType(request.getModuleName());
                responseList.add(temp);
            }
        }
        response.setWhyPopUPList(responseList);
        return response;
    }

    public String getInspReqFieldValue(String itemRelation, String orderType, String documentType, String itemCode) {
        int cnt = 0;
        cnt +=  !isNullorEmpty(itemRelation) ? 1 : 0;
        cnt +=  !isNullorEmpty(orderType) ? 1 : 0;
        cnt +=  !isNullorEmpty(documentType) ? 1 : 0;
        cnt +=  !isNullorEmpty(itemCode) ? 1 : 0;
        return (cnt >= 3) ? "T" : "F";
    }

    public BigDecimal calculateStdDeviation(List<BigDecimal> values) {
        BigDecimal average = calculateAverage(values);
        BigDecimal acc = BigDecimal.ZERO;
        for (BigDecimal value : values) {
            acc = acc.add(value.subtract(average).pow(2));
        }
        return SpcService.bigSqrt(acc.divide(new BigDecimal(values.size() > 1 ? values.size()-1 : 1), 6,  RoundingMode.HALF_UP)).setScale(6, RoundingMode.HALF_UP);
    }

    public BigDecimal calculateAverage(List<BigDecimal> values) {
        BigDecimal sum = BigDecimal.ZERO;
        for (BigDecimal value : values) {
            sum = sum.add(value);
        }
        return sum.divide(new BigDecimal(values.size()), 6, RoundingMode.HALF_UP);
    }

    public TipPopupRequestResponseDTO getTipPopupData(TipPopupRequestDTO request) {
        return tipPopupMapUtilService.getTipPopupDataFetchFunctionMap().get(request.getPopupId()).apply(request);
    }

    public BaseDTO saveTipPopupData(TipPopupRequestResponseDTO request) {
        return tipPopupMapUtilService.getTipPopupDataSaveFunctionMap().get(request.getPopupId()).apply(request);
    }

    public TipPopupRequestResponseDTO saveTipPopupGridData(TipPopupRequestResponseDTO request) {
        return tipPopupMapUtilService.getTipPopupDataSaveGridFunctionMap().get(request.getPopupId()).apply(request);
    }

    public BaseDTO deleteTipPopupGridData(TipPopupRequestResponseDTO request) {
        return tipPopupMapUtilService.getTipPopupDataDeleteFunctionMap().get(request.getPopupId()).apply(request);
    }

    public List<GtMasterResponseDTO> populateResponseWithPreventMaintenance(GtPreventMaintenanceResponseListDTO preventMaintenanceResponse, GtMaster gtmast) {
        List<GtMasterResponseDTO> response = new ArrayList<>();
        List<GtPreventMaintenanceResponseDTO> pmRecordList = preventMaintenanceResponse.getGtPreventMaintenanceList();
        for (GtPreventMaintenanceResponseDTO pmRecord: pmRecordList) {
            GtMasterResponseDTO masterDTO = new GtMasterResponseDTO();
            copyProperties(gtmast, masterDTO);
            masterDTO.setPmType(pmRecord.getPmType());
            masterDTO.setEscPmDate(pmRecord.getEscPmDate());
            masterDTO.setEscPmLoginid(pmRecord.getEscPmLoginid());
            response.add(masterDTO);
        }
        return response;
    }

    public void updateEscalationFieldsOfPm(GtMaster gtMaster, GtPreventMaintenance pmRecord) {
        List<String> buList = businessUnitService.getBusinessUnitList(gtMaster.getBusinessUnit());
        GtType gtType = gtTypeDAO.getGtType(gtMaster.getGtype(), gtMaster.getBusinessUnit(), buList);
        pmRecord.setEscPmDate(assetManagementService.getEscPmDate(pmRecord.getBusinessUnit(), pmRecord, gtType));
        pmRecord.setEscPmLoginid(null);
    }

    public List<GDllCodes> getDepartmentResponsibleValuesForNcPreDispPopup13(Long popupId, String businessUnit){
        Optional<GDllCodeTypesDTO> targetCodeType = gDllCodesDAO.getGDllCodeTypes(businessUnit)
                .stream()
                .filter(codeType -> codeType.getDllFormSn() == popupId)
                .findFirst();

        return gDllCodesDAO.getFullGDllCodeList(businessUnit)
                .stream()
                .filter(gDllCodes -> gDllCodes.getCodetypeSn() == targetCodeType.get().getCodeTypeSn())
                .collect(Collectors.toList());
    }
}
