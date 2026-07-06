'use strict';
import { Injectable, signal } from '@angular/core';
import $log from 'hlog';
import $ from 'jquery';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { tap, catchError, map } from 'rxjs/operators';
import { showModal } from '../../utils/htmlComponentUtils'
import { CountryCodeQueryRequestDTO } from './dto/countryCodeQueryRequestDTO.model';
import { CountryCodeQueryResponseDTO } from './dto/countryCodeQueryResponseDTO.model';
import { SaveCountryCodeRequestDTO } from './dto/saveCountryCodeRequestDTO.model';
import { SaveCountryCodeResponseDTO } from './dto/saveCountryCodeResponseDTO.model';
import { defer, Observable, throwError } from 'rxjs';
import { PartCriticalityCodeListRequestDTO } from './dto/partCriticalityCodeListRequestDTO.model';
import { PartCriticalityCodeListResponseDTO } from './dto/partCriticalityCodeListResponseDTO.model';
import { PartCriticalityUpdateRequestDTO } from './dto/partCriticalityUpdateRequestDTO.model';
import { PartCriticalityUpdateResponseDTO } from './dto/partCriticalityUpdateResponseDTO.model';
import { SpcMachineListResponseDTO } from './dto/spcMachineListResponseDTO.model';
import { ActionCodeDeleteOrReactivateRequestDTO } from './dto/actionCodeDeleteOrReactivateRequestDTO.model';
import { ActionCodeListRequestDTO } from './dto/actionCodeListRequestDTO.model';
import { ActionCodeListResponseDTO } from './dto/actionCodeListResponseDTO.model';
import { BaseDTO } from './dto/baseDTO.model';
// MIGRATION: Fixed lodash import for esModuleInterop compatibility
import * as lodash from "lodash";
import { List } from "lodash";
import { MemoRequestDTO } from './dto/memoRequestDTO.model';
import { MemoResponseDTO } from './dto/memoResponseDTO.model';
import { ActionCodeUpdateResponseDTO } from './dto/actionCodeUpdateResponseDTO.model';
import { ActionCodeUpdateRequestDTO } from './dto/actionCodeUpdateRequestDTO.model';
import { MDCategoryCodeQueryRequestDTO } from './dto/mdCategoryCodeQueryRequestDTO.model';
import { MDCategoryCodeQueryResponseDTO } from './dto/mdCategoryCodeQueryResponseDTO.model';
import { GCategorySaveUpdateRequestDTO } from './dto/gCategorySaveUpdateRequestDTO.model';
import { GCategorySaveUpdateResponseDTO } from './dto/gCategorySaveUpdateResponseDTO.model';
import { SpcMachinesUpdateRequestDTO } from './dto/spcMachineUpdateRequestDTO.model';
import { SpcMachinesUpdateResponseDTO } from './dto/spcMachineUpdateResponseDTO.model';
import { DefectCodeFindFormRequestDTO } from './dto/defectCodeFindFormRequestDTO.model';
import { DefectCodeListResponseDTO } from './dto/defectCodeListResponseDTO.model';
import { DefectCodeUpdateRequestDTO } from './dto/defectCodeUpdateRequestDTO.model';
import { DefectCodeUpdateResponseDTO } from './dto/defectCodeUpdateResponseDTO.model';
import { ComplaintCodeListRequestDTO } from "./dto/complaintCodeListRequestDTO.model";
import { ComplaintCodeUpdateRequestDTO } from "./dto/complaintCodeUpdateRequestDTO.model";
import { ComplaintCodeListResponseDTO } from "./dto/complaintCodeListResponseDTO.model";
import { ComplaintCodeUpdateResponseDTO } from "./dto/complaintCodeUpdateResponseDTO.model";
import { FindingCodeUpdateRequestDTO } from './dto/findingCodeUpdateRequestDTO.model';
import { FindingCodeUpdateResponseDTO } from './dto/findingCodeUpdateResponseDTO.model';
import { FindingCodeListResponseDTO } from './dto/findingCodeListResponseDTO.model';
import { FindingCodeListRequestDTO } from './dto/findingCodeListRequestDTO.model';
import { DesignAuthorityUpdateRequestDTO } from './dto/designAuthorityUpdateRequestDTO.model';
import { DesignAuthorityUpdateResponseDTO } from './dto/designAuthorityUpdateResponseDTO.model';
import { DesignAuthorityListRequestDTO } from './dto/designAuthorityListRequestDTO.model';
import { DesignAuthorityListResponseDTO } from './dto/designAuthorityListResponseDTO.model';
import { SpcMachineDeleteOrReactivateRequestDTO } from './dto/spcMachineDeleteOrReactivateRequestDTO.model';
import { FactoryCodeListRequestDTO } from './dto/factoryCodeListRequestDTO.model';
import { FactoryCodeListResponseDTO } from './dto/factoryCodeListResponseDTO.model';
import { FactoryCodeUpdateRequestDTO } from './dto/factoryCodeUpdateRequestDTO.model';
import { FactoryCodeUpdateResponseDTO } from './dto/factoryCodeUpdateResponseDTO.model';
import { FindingCodeDeleteOrReactivateRequestDTO } from './dto/findingCodeDeleteOrReactivateRequestDTO.model';
import { FracasIdentifierListResponseDTO } from "./dto/fracasIdentifierListResponseDTO.model";
import { FracasIdentifierListRequestDTO } from "./dto/fracasIdentifierListRequestDTO.model";
import { FracasIdentifierResponseDTO } from "./dto/FracasIdentifierResponseDTO.model";
import { FracasIdentifierRequestDTO } from "./dto/fracasIdentifierRequestDTO.model";
import { BinLocationListResponseDTO } from './dto/binLocationListResponseDTO.model';
import { BinLocationListRequestDTO } from './dto/binLocationListRequestDTO.model';
import { BinLocationUpdateRequestDTO } from './dto/binLocationUpdateRequestDTO.model';
import { BinLocationUpdateResponseDTO } from './dto/binLocationUpdateResponseDTO.model';
import { ProductGroupListResponseDTO } from './dto/productGroupListResponseDTO.model';
import { ProductGroupListRequestDTO } from './dto/productGroupListReqeustDTO.model';
import { ProductGroupUpdateRequestDTO } from './dto/productGroupUpdateRequestDTO.model';
import { ProductGroupUpdateResponseDTO } from './dto/productGroupUpdateResponseDTO.model';
import { WorkCenterListRequestDTO } from './dto/workCenterListRequestDTO.model';
import { WorkCenterListResponseDTO } from './dto/workCenterListResponseDTO.model';
import { WorkCenterUpdateRequestDTO } from './dto/workCenterUpdateRequestDTO.model';
import { WorkCenterUpdateResponseDTO } from './dto/workCenterUpdateResponseDTO.model';
import { DefectLocationListRequestDTO } from './dto/defectLocationListRequestDTO.model';
import { DefectLocationListResponseDTO } from './dto/defectLocationListResponseDTO.model';
import { DefectLocationUpdateRequestDTO } from './dto/defectLocationUpdateRequestDTO.model';
import { DefectLocationUpdateResponseDTO } from './dto/defectLocationUpdateResponseDTO.model';
import { ProductSubgroupUpdateRequestDTO } from "./dto/productSubgroupUpdateRequestDTO.model";
import { ProductSubgroupListRequestDTO } from "./dto/productSubgroupListRequestDTO.model";
import { ProductSubgroupUpdateResponseDTO } from "./dto/productSubgroupUpdateResponseDTO.model";
import { ProductSubgroupListResponseDTO } from "./dto/productSubgroupListResponseDTO.model";
import { GPlanningApprovalTypeListRequestDTO } from './dto/gPlanningApprovalTypeListRequestDTO.model';
import { GPlanningApprovalTypeListResponseDTO } from './dto/gPlanningApprovalTypeListResponseDTO.model';
import { SaveUpdateGPlanningApprovalTypeRequestDTO } from './dto/saveUpdateGPlanningApprovalTypeRequestDTO.model';
import { SaveUpdateGPlanningApprovalTypeResponseDTO } from './dto/saveUpdateGPlanningApprovalTypeResponseDTO.model';
import { DeleteOrReactivatePlannApprTypeRequestDTO } from './dto/deleteOrReactivatePlannApprTypeRequestDTO.model';
import { GPlanApprTypeApprGrpListRequestDTO } from './dto/gPlanApprTypeApprGrpListRequestDTO.model';
import { GPlanApprTypeApprGrpListResponseDTO } from './dto/gPlanApprTypeApprGrpListResponseDTO.model';
import { SaveUpdateGPlanApprTypeApprGrpRequestDTO } from './dto/saveUpdateGPlanApprTypeApprGrpRequestDTO.model';
import { DeleteGPlanApprTypeApprGrpRequestDTO } from './dto/deleteGPlanApprTypeApprGrpRequestDTO.model';
import { PartGroupListRequestDTO } from './dto/partGroupListRequestDTO.model';
import { PartGroupListResponseDTO } from './dto/partGroupListResponseDTO.model';
import { PartGroupClauseCodeRelationListRequestDTO } from './dto/partGroupClauseCodeRelationListRequestDTO.model';
import { PartGroupClauseCodeRelationListResponseDTO } from './dto/partGroupClauseCodeRelationListResponseDTO.model';
import { PartGroupClauseCodeRelationUpdateRequestDTO } from './dto/partGroupClauseCodeRelationUpdateRequestDTO.model';
import { PartGroupClauseCodeRelationUpdateResponseDTO } from './dto/partGroupClauseCodeRelationUpdateResponseDTO.model';
import { ClauseCodeListRequestDTO } from './dto/clauseCodeListRequestDTO.model';
import { ClauseCodeListResponseDTO } from './dto/clauseCodeListResponseDTO.model';
import { GPlanningTypeUpdateRequestDTO } from './dto/gPlanningTypeUpdateRequestDTO.model';
import { GPlanningTypeResponseDTO } from './dto/gPlanningTypeResponseDTO.model';
import { GPlanningTypeRequestDTO } from './dto/gPlanningTypeRequestDTO.model';
import { GPlanningTypeResponseListDTO } from './dto/gPlanningTypeResponseListDTO.model';
import { EndUsePartModelUpdateRequestDTO } from './dto/endUsePartModelUpdateRequestDTO.model';
import { EndUsePartModelUpdateResponseDTO } from './dto/endUsePartModelUpdateResponseDTO.model';
import { EndUsePartModelListRequestDTO } from './dto/endUsePartModelListRequestDTO.model';
import { EndUsePartModelListResponseDTO } from './dto/endUsePartModelListResponseDTO.model';
import { MassUpdateEndUsePartModelLoginRelRequestDTO } from './dto/massUpdateEndUsePartModelLoginRelRequestDTO.model';
import { MassUpdateEndUsePartModelLoginIdRelResponseDTO } from './dto/massUpdateEndUsePartModelLoginIdRelResponseDTO.model';
import { EndUsePartModelLoginIdRelationListingRequestDTO } from './dto/endUsePartModelLoginIdRelationListingRequestDTO.model';
import { EndUsePartModelLoginIdRelationListResponseDTO } from './dto/endUsePartModelLoginIdRelationListResponseDTO.model';
import { FindFormLoginIdRequestDTO } from './dto/findFormLoginIdRequestDTO.model';
import { FindFormLoginIdResponseDTO } from './dto/findFormLoginIdResponseDTO.model';
import { EndUsePartModelLoginIdRelationUpdateRequestDTO } from './dto/endUsePartModelLoginIdRelationUpdateRequestDTO.model';
import { EndUsePartModelLoginIdRelationUpdateResponseDTO } from './dto/endUsePartModelLoginIdRelationUpdateResponseDTO.model';
import { RiskAssessmentLevelUpdateRequestDTO } from './dto/riskAssessmentLevelUpdateRequestDTO.model';
import { RiskAssessmentLevelUpdateResponseDTO } from './dto/riskAssessmentLevelUpdateResponseDTO.model';
import { RiskAssessmentLevelListRequestDTO } from './dto/riskAssessmentLevelListRequestDTO.model';
import { RiskAssessmentLevelListResponseDTO } from './dto/riskAssessmentLevelListResponseDTO.model';
import { ProcessCodeListRequestDTO } from './dto/processCodeListRequestDTO.model';
import { ProcessCodeListResponseDTO } from './dto/processCodeListResponseDTO.model';
import { ProcessCodeUpdateRequestDTO } from './dto/processCodeUpdateRequestDTO.model';
import { ProcessCodeUpdateResponseDTO } from './dto/processCodeUpdateResponseDTO.model';
import { ClassCodeListRequestDTO } from './dto/classCodeListRequestDTO.model';
import { ClassCodeListResponseDTO } from './dto/classCodeListResponseDTO.model';
import { ClassCodeUpdateRequestDTO } from './dto/classCodeUpdateRequestDTO.model';
import { ClassCodeUpdateResponseDTO } from './dto/classCodeUpdateResponseDTO.model';
import { ApprRejectListRequestDTO } from './dto/apprRejectListRequestDTO.model';
import { ApprRejectListResponseDTO } from './dto/apprRejectListResponseDTO.model';
import { ApprRejectUpdateRequestDTO } from './dto/apprRejectUpdateRequestDTO.model';
import { ApprRejectUpdateResponseDTO } from './dto/apprRejectUpdateResponseDTO.model';
import { WorkOrderTypeListRequestDTO } from "./dto/workOrderTypeListRequestDTO.model";
import { WorkOrderTypeListResponseDTO } from "./dto/workOrderTypeListResponseDTO.model";
import { WorkOrderTypeUpdateRequestDTO } from "./dto/workOrderTypeUpdateRequestDTO.model";
import { WorkOrderTypeUpdateResponseDTO } from "./dto/workOrderTypeUpdateResponseDTO.model";
import { WorkShiftListRequestDTO } from "./dto/workShiftListRequestDTO.model";
import { WorkShiftListResponseDTO } from "./dto/workShiftListResponseDTO.model";
import { WorkShiftUpdateRequestDTO } from "./dto/workShiftUpdateRequestDTO.model";
import { WorkShiftUpdateResponseDTO } from "./dto/workShiftUpdateResponseDTO.model";
import { ProgramCodeUpdateRequestDTO } from "./dto/programCodeUpdateRequestDTO.model";
import { ProgramCodeUpdateResponseDTO } from "./dto/programCodeUpdateResponseDTO.model";
import { ProgramCodeListRequestDTO } from "./dto/programCodeListRequestDTO.model";
import { ProgramCodeListResponseDTO } from "./dto/programCodeListResponseDTO.model";
import { CriteriaStatusListRequestDTO } from './dto/criteriaStatusListRequestDTO.model';
import { CriteriaStatusListResponseDTO } from './dto/criteriaStatusListResponseDTO.model';
import { CriteriaStatusUpdateRequestDTO } from './dto/criteriaStatusUpdateRequestDTO.model';
import { CriteriaStatusUpdateResponseDTO } from './dto/criteriaStatusUpdateResponseDTO.model';
import { CriteriaStatusDeleteOrReactivateRequestDTO } from './dto/criteriaStatusDeleteOrReactivateRequestDTO.model';
import { CriteriaStatusHistRequestDTO } from './dto/criteriaStatusHistRequestDTO.model';
import { CriteriaStatusHistResponseDTO } from './dto/criteriaStatusHistResponseDTO.model';
import { ManufacturerListResponseDTO } from './dto/manufacturerListResponseDTO.model';
import { FindFormManufacturerRequestDTO } from './dto/findFormManufacturerRequestDTO.model';
import { ManufacturerUpdateRequestDTO } from './dto/manufacturerUpdateRequestDTO.model';
import { ManufacturerUpdateResponseDTO } from './dto/manufacturerUpdateResponseDTO.model';
import { CorrectiveActionCodeUpdateRequestDTO } from './dto/correctiveActionCodeUpdateRequestDTO.model';
import { CorrectiveActionCodeUpdateResponseDTO } from './dto/correctiveActionCodeUpdateResponseDTO.model';
import { CorrectiveActionCodeListRequestDTO } from './dto/correctiveActionCodeListRequestDTO.model';
import { CorrectiveActionCodeListResponseDTO } from './dto/correctiveActionCodeListResponseDTO.model';
import { CaCategoryListRequestDTO } from './dto/caCategoryListRequestDTO.model';
import { CaCategoryListResponseDTO } from './dto/caCategoryListResponseDTO.model';
import { DayOfWeekRequestDTO } from './dto/dayOfWeekRequestDTO.model';
import { DeleteDayOfWeekRequestDTO } from './dto/deleteDayOfWeekRequestDTO.model';
import { SaveDayOfWeekRequestDTO } from './dto/saveDayOfWeekRequestDTO.model';
import { DayOfWeekDataResponseDTO } from './dto/dayOfWeekDataResponseDTO.model';
import { AcExportClassificationRequestDTO } from "./dto/acExportClassificationRequestDTO.model";
import { AcExportClassificationSaveRequestDTO } from "./dto/acExportClassificationSaveRequestDTO.model";
import { AcExportClassificationResponseDTO } from "./dto/acExportClassificationResponseDTO.model";
import { AcExportClassificationSaveResponeDTO } from "./dto/acExportClassificationSaveResponeDTO.model";
import { CauseCodeListRequestDTO } from "./dto/causeCodeListRequestDTO.model";
import { CauseCodeListResponseDTO } from "./dto/causeCodeListResponseDTO.model";
import { CauseCodeUpdateRequestDTO } from "./dto/causeCodeUpdateRequestDTO.model";
import { CauseCodeUpdateResponseDTO } from "./dto/causeCodeUpdateResponseDTO.model";
import { InterfaceProfileRequestDTO } from "./dto/interfaceProfileRequestDTO.model";
import { InterfaceProfileListResponseDTO } from "./dto/interfaceProfileListResponseDTO.model";
import { SaveRecordLockRequestDTO } from './dto/saveRecordLockRequestDTO.model';
import { SaveRecordLockResponseDTO } from './dto/saveRecordLockResponseDTO.model';
import { RecordLockQueryRequestDTO } from './dto/recordLockQueryRequestDTO.model';
import { RecordLockQueryResponseDTO } from './dto/recordLockQueryResponseDTO.model';
import { UnlockRecordLockRequestDTO } from './dto/unlockRecordLockRequestDTO.model';
import { SuccessDTO } from './dto/successDTO.model';
import { ProjectUpdateRequestDTO } from './dto/pojectUpdateRequestDTO.model';
import { ProjectUpdateResponseDTO } from './dto/projectUpdateResponseDTO.model';
import { GetContractRequestDTO } from './dto/getContractRequestDTO.model';
import { GetContractListRequestDTO } from './dto/getContractListRequestDTO.model';
import { JobTypeListRequestDTO } from './dto/jobTypeListRequestDTO.model';
import { JobTypeUpdateResponseDTO } from './dto/jobTypeUpdateResponseDTO.model';
import { JobTypeListResponseDTO } from './dto/jobTypeListResponseDTO.model';
import { JobTypeUpdateRequestDTO } from './dto/jobTypeUpdateRequestDTO.model';
import { PersonnelClassUpdateResponseDTO } from './dto/personnelClassUpdateResponseDTO.model';
import { PersonnelClassUpdateRequestDTO } from './dto/personnelClassUpdateRequestDTO.model';
import { PersonnelClassListRequestDTO } from './dto/personnelClassListRequestDTO.model';
import { PersonnelClassListResponseDTO } from './dto/personnelClassListResponseDTO.model';
import { PersonnelTypeUpdateRequestDTO } from './dto/personnelTypeUpdateRequestDTO.model';
import { PersonnelTypeListRequestDTO } from './dto/personnelTypeListRequestDTO.model';
import { PersonnelTypeListResponseDTO } from './dto/personnelTypeListResponseDTO.model';
import { PersonnelTypeUpdateResponseDTO } from './dto/personnelTypeUpdateResponseDTO.model';
import { GTaskCodeRequestDTO } from './dto/gTaskCodeReqeustDTO.model';
import { DmTaskCodeResponseDTO } from './dto/dmTaskCodeResponseDTO.model';
import { SaveOrUpdateDmTaskCodeRequestDTO } from './dto/saveOrUpdateDmTaskCodeReqeustDTO.model';
import { SaveOrUpdateDmTaskCodeResponseDTO } from './dto/saveOrUpdateDmTaskCodeResponseDTO.model';
import { TaskCodeListResponseDTO } from './dto/taskCodeListResponseDTO.model';
import { TaskCodeListRequestDTO } from './dto/taskCodeListRequestDTO.model';
import { TaskCodeUpdateRequestDTO } from './dto/taskCodeUpdateRequestDTO.model';
import { TaskCodeUpdateResponseDTO } from './dto/TaskCodeUpdateResponseDTO.model';
import { SubscriptionIdentifierUpdateRequestDTO } from './dto/subscriptionIdentifierUpdateRequestDTO.model';
import { SubscriptionIdentifierUpdateResponseDTO } from './dto/subscriptionIdentifierUpdateResponseDTO.model';
import { SubscriptionIdentifierListRequestDTO } from './dto/subscriptionIdentifierListRequestDTO.model';
import { SubscriptionIdentifierListResponseDTO } from './dto/subscriptionIdentifierListResponseDTO.model';
import { CodeMaintenanceDepartmentListRequestDTO } from "./dto/codeMaintenanceDepartmentListRequestDTO.model";
import { SaveCodeMaintenanceDepartmentListResponseDTO } from "./dto/saveCodeMaintenanceDepartmentListResponseDTO.model";
import { SaveCodeMaintenanceDepartmentListRequestDTO } from "./dto/saveCodeMaintenanceDepartmentListRequestDTO.model";
import { CodeMaintenanceDepartmentListResponseDTO } from "./dto/codeMaintenanceDepartmentListResponseDTO.model";
import { GtToolClassRequestDTO } from './dto/GtToolClassRequestDTO.model';
import { GtToolClassResponseListDTO } from './dto/GtToolClassResponseListDTO.model';
import { CustomerTypeListResponseDTO } from './dto/customerTypeListResponseDTO.model';
import { CustomerTypeListRequestDTO } from './dto/customerTypeListRequestDTO.model';
import { CustomerTypeUpdateRequestDTO } from './dto/customerTypeUpdateRequestDTO.model';
import { CustomerTypeUpdateResponseDTO } from './dto/customerTypeUpdateResponseDTO.model';
import { TitleOccupationQueryRequestDTO } from './dto/titleOccupationQueryRequestDTO.model';
import { TitleOccupationQueryResponseDTO } from './dto/titleOccupationQueryResponseDTO.model';
import { SaveOrUpdateTitleOccupationRequestDTO } from './dto/saveOrUpdateTitleOccupationRequestDTO.model';
import { GetPersonnelTitleDTO } from './dto/getPersonnelTitleDTO.model';
import { FindFormProjectListRequestDTO } from "./dto/findFormProjectListRequestDTO.model";
import { FindFormProjectListResponseDTO } from "./dto/findFormProjectListResponseDTO.model";
import { FindFormCountryCodeListRequestDTO } from './dto/FindFormCountryCodeListRequestDTO.model';
import { FindFormCountryCodeListResponseDTO } from './dto/FindFormCountryCodeListResponseDTO.model';
import { GtToolCriticalityRequestDTO } from './dto/gtToolCriticalityRequestDTO.model';
import { GtToolCriticalityResponseListDTO } from './dto/gtToolCriticalityResponseListDTO.model';
import { TmCourseTemplateListRequestDTO } from './dto/TmCourseTemplateListRequestDTO.model';
import { TmCourseTemplateListResponseDTO } from './dto/TmCourseTemplateListResponseDTO.model';
import { AmTypeFindFormRequestDTO } from './dto/amTypeFindFormRequestDTO.model';
import { AmTypeFindFormResponseDTO } from './dto/amTypeFindFormResponseDTO.model'
import { BinLocationDTO } from './domain/binLocationDTO.model';
import { FindFormBinLocationResponseDTO } from './dto/findFormBinLocationResponseDTO.model';
import { CaCodeListResponseDTO } from './dto/caCodeListResponseDTO.model';
import { CaCodeListRequestDTO } from './dto/caCodeListRequestDTO.model';
import { FindFormSkillLevelRequestDTO } from './dto/findFormSkillLevelRequestDTO.model';
import { FindFormSkillLevelResponseDTO } from './dto/findFormSkillLevelResponseDTO.model'
import { GtToolFamilyRequestDTO } from './dto/gtToolFamilyRequestDTO.model';
import { GtToolFamilyResponseListDTO } from './dto/gtToolFamilyResponseListDTO.model';
import { FindFormSkillPersonnelRequestDTO } from './dto/findFormSkillPersonnelRequestDTO.model';
import { FindFormSkillPersonnelResponseDTO } from './dto/findFormSkillPersonnelResponseDTO.model';
import { SourceCodeFindFormRequestDTO } from "./dto/sourceCodeFindFormRequestDTO.model"
import { SourceCodeFindFormResponseDTO } from "./dto/sourceCodeFindFormResponseDTO.model";
import { AttachmentUpdateRequestDTO } from './dto/attachmentUpdateRequestDTO.model';
import { AttachmentResponseDTO } from './dto/attachmentResponseDTO.model';
import { DMDocumentQueryRequestDTO } from './dto/dmDocumentQueryRequestDTO.model';
import { DmDocumentListResultDTO } from './dto/dmDocumentListResultDTO.model';
import { ApplyDMTemplateRequestDTO } from './dto/applyDMTemplateRequestDTO.model';
import { ApplyDMTemplateResponseDTO } from './dto/applyDMTemplateResponseDTO.model';
import { AssetLimitationRequestDTO } from './dto/assetLimitationRequestDTO.model';
import { AssetLimitationResponseListDTO } from './dto/assetLimitationResponseListDTO.model';
import { FindPartNumberRequestDTO } from './dto/findPartNumberRequestDTO.model';
import { FindPartNumberResponseDTO } from './dto/findPartNumberResponseDTO.model';
import { FindFormCauseCodeRequestDTO } from './dto/findFormCauseCodeRequestDTO.model';
import { FindFormCauseCodeResponseDTO } from './dto/findFormCauseCodeResponseDTO.model';
import { FindFormCustomerRequestDTO } from './dto/FindFormCustomerRequestDTO.model';
import { FindFormCustomerListResponseDTO } from './dto/FindFormCustomerListResponseDTO.model';
import { FindFormChangeManagementListRequestDTO } from './dto/findFormChangeManagementRequestDTO.model';
import { FindFormChangeManagementListResponseDTO } from './dto/findFormChangeManagementListResponseDTO.model';
import { GetCommodityCodesRequestDTO } from './dto/getCommodityCodesRequestDTO.model';
import { GetCommodityCodesResponseDTO } from './dto/getCommodityCodesResponseDTO.model';
import { FindFormProductGroupRequestDTO } from './dto/findFormProductGroupRequestDTO.model';
import { FindFormProductGroupResponseDTO } from './dto/findFormProductGroupResponseDTO.model';
import { FindFormPartCriticalityRequestDTO } from './dto/findFormPartCriticalityRequestDTO.model';
import { FindFormPartCriticalityListResponseDTO } from './dto/findFormPartCriticalityListResponseDTO.model';
import { AssetStatusRequestDTO } from './dto/assetStatusRequestDTO.model';
import { AssetStatusResponseListDTO } from './dto/assetStatusResponseListDTO.model';
import { GtLocationRequestDTO } from './dto/gtLocationRequestDTO.model';
import { GtLocationResponseListDTO } from './dto/gtLocationResponseListDTO.model';
import { CaTaskPlanTemplateListRequestDTO } from './dto/caTaskPlanTemplateListRequestDTO.model';
import { CaTaskPlanTemplateDTO } from './dto/caTaskPlanTemplateDTO.model';
import { FindFormLocationCodeRequestDTO } from "./dto/findFormLocationCodeRequestDTO.model";
import { LocationCodeResponseListDTO } from "./dto/locationCodeResponseListDTO.model";
import { FindFormProgramListRequestDTO } from "./dto/findFormProgramListRequestDTO.model";
import { FindFormDepartmentListResponseDTO } from "./dto/findFormDepartmentListResponseDTO.model";
import { FindFormDepartmentListRequestDTO } from "./dto/findFormDepartmentListRequestDTO.model";
import { SpcMachineListRequestDTO } from "./dto/spcMachineListRequestDTO.model";
import { DetectionControlListRequestDTO } from './dto/detectionControlListRequestDTO.model';
import { DetectionControlListResponseDTO } from './dto/detectionControlListResponseDTO.model';
import { FindSupplierRequestDTO } from './dto/findSupplierRequestDTO.model';
import { FindSupplierResponseDTO } from './dto/findSupplierResponseDTO.model';
import { FindFormReceiverRequestDTO } from './dto/findFormReceiverRequestDTO.model';
import { FindFormReceiverResponseDTO } from './dto/findFormReceiverResponseDTO.model';
import { StandardDispositionListRequestDTO } from './dto/standardDispositionListRequestDTO.model';
import { StandardDispositionListResponseDTO } from './dto/standardDispositionListResponseDTO.model';
import { StandardRemarkRequestDTO } from './dto/standardRemarkRequestDTO.model';
import { StandardRemarkResponseDTO } from './dto/standardRemarkResponseDTO.model';
import { GtStockRoomRequestDTO } from './dto/gtStockRoomRequestDTO.model';
import { GtStockRoomResponseListDTO } from './dto/gtStockRoomResponseListDTO.model';
import { SkillClassificationListRequestDTO } from './dto/skillClassificationListRequestDTO.model';
import { SkillClassificationListResponseDTO } from './dto/skillClassificationListResponseDTO.model';
import { SecurityGroupFindFormRequestDTO } from './dto/securityGroupFindFormRequestDTO.model';
import { SecurityGroupFindFormResponseDTO } from './dto/securityGroupFindFormResponseDTO.model';
import { FindFormSurveyApprovalListRequestDTO } from './dto/findFormSurveyApprovalListRequestDTO.model';
import { FindFormSurveyApprovalListResponseDTO } from './dto/findFormSurveyApprovalListResponseDTO.model';
import { FindFormDmTypeRequestDTO } from './dto/dmTypeFindFormRequestDTO.model';
import { FindFormDmTypeResponseDTO } from './dto/dmTypeFindFormResponseDTO.model';
import { FindFormDefectLocationResponseDTO } from './dto/findFormDefectLocationResponseDTO.model';
import { FindFormDefectLocationRequestDTO } from './dto/findFormDefectLocationRequestDTO.model';
import { DMCategoryRequestDTO } from './dto/dmCategoryRequestDTO.model';
import { DMCategoryListResponseDTO } from './dto/dmCategoryListResponseDTO.model';
import { FindFormDmNumberRequestDTO } from './dto/findFormDmNumberRequestDTO.model';
import { FindFormDmNumberResponseDTO } from './dto/findFormDmNumberResponseDTO.model';
import { FailureModeListRequestDTO } from './dto/failureModeListRequestDTO.model';
import { FailureModeListResponseDTO } from './dto/failureModeListResponseDTO.model';
import { SfeFindWorkOrderListResponseDTO } from './dto/sfeFindWorkOrderListResponseDTO.model';
import { SfeFindWorkOrderListRequestDTO } from './dto/sfeFindWorkOrderRequestDTO.model';
import { FindFormWarehouseRequestDTO } from './dto/findFormWarehouseRequestDTO.model';
import { FindFormWarehouseResponseDTO } from './dto/findFormWarehouseResponseDTO.model';
import { WorkShiftFindFormRequestDTO } from './dto/workShiftFindFormRequestDTO.model';
import { WorkShiftFindFormResponseDTO } from './dto/workShiftFindFormResponseDTO.model';
import { FindManufacturerResponseDTO } from './dto/findManufacturerResponseDTO.model';
import { FindFormModelNumberRequestDTO } from './dto/findFormModelNumberRequestDTO.model';
import { FindFormModelNumberResponseDTO } from './dto/findFormModelNumberResponseDTO.model';
import { FindFormProductSubGroupResponseDTO } from "./dto/findFormProductSubGroupResponseDTO.model";
import { GetProcessCodesRequestDTO } from "./dto/getProcessCodesRequestDTO.model";
import { GetProcessCodesResponseDTO } from "./dto/getProcessCodesResponseDTO.model";
import { FindFormPoListRequestDTO } from "./dto/findFormPoListRequestDTO.model";
import { FindFormPoListResponseDTO } from "./dto/findFormPoListResponseDTO.model";
import { GetPartGroupForAMRequestDTO } from './dto/getPartGroupForAMRequestDTO.model';
import { GetPartGroupResponseDTO } from './dto/getPartGroupResponseDTO.model';
import { GTaskPLanTemplateListRequestDTO } from './dto/gTaskPLanTemplateListRequestDTO.model';
import { GTaskPlanTemplatesResponseDTO } from './dto/gTaskPlanTemplatesResponseDTO.model';
import { GtTypeRequestDTO } from './dto/gtTypeRequestDTO.model';
import { GtTypeResponseDTO } from './dto/gtTypeResponseDTO.model';
import { TrainingTypeListRequestDTO } from './dto/trainingTypeListRequestDTO.model';
import { TrainingTypeListResponseDTO } from './dto/trainingTypeListResponseDTO.mode';
import { FindFormCorrectiveActionRequestDTO } from './dto/findFormCorrectiveActionRequestDTO.model';
import { FindFormCorrectiveActionListResponseDTO } from './dto/findFormCorrectiveActionListResponseDTO.model';
import { GetGWorkOrderOperationStepsListRequestDTO } from './dto/getGWorkOrderOperationStepsListRequestDTO.model';
import { GetGWorkOrderOperationStepsListResponseDTO } from './dto/getGWorkOrderOperationStepsListResponseDTO.model';
import { GetTmJobCodeListRequestDTO } from './dto/getTmJobCodeListRequestDTO.model';
import { GetTmJobCodeListResponseDTO } from './dto/getTmJobCodeListResponseDTO.model';
import { KeywordRequestDTO } from './dto/keywordRequestDTO.model';
import { KeywordResponseDTO } from './dto/keywordResponseDTO.model';
import { PreventionControlListRequestDTO } from './dto/preventionControlListRequestDTO.model';
import { PreventionControlListResponseDTO } from './dto/preventionControlListResponseDTO.model';
import { PersonnelTitleFindFormRequestDTO } from './dto/personnelTitleFindFormRequestDTO.model';
import { PersonnelTitleFindFormResponseDTO } from './dto/personnelTitleFindFormResponseDTO.model';
import { PersonnelIdFindFormRequestDTO } from './dto/personnelIdFindFormRequestDTO.model';
import { PersonnelIdFindFormResponseListDTO } from './dto/personnelIdFindFormResponseListDTO.model';
import { InfoDrilldownRequestDTO } from './dto/infoDrilldownRequestDTO.model';
import { InfoDrilldownResponseDTO } from './dto/infoDrilldownResponseDTO.model';
import { PotentialAreasOfImpactResponseDTO } from './dto/potentialAreasOfImpactResponseDTO.model';
import { PotentialAreasOfImpactRequestDTO } from './dto/potentialAreasOfImpactRequestDTO.model';
import { SubscriptionIdentFindFormRequestDTO } from './dto/subscriptionIdentFindFormRequestDTO.model';
import { SubscriptionIdentFindFormResponseDTO } from './dto/subscriptionIdentFindFormResponseDTO.model';
import { GtInventoryListRequestDTO } from "./dto/gtInventoryListRequestDTO.model";
import { GtInventoryListResponseDTO } from "./dto/gtInventoryListResponseDTO.model";
import { GtConsumablesListRequestDTO } from "./dto/gtConsumablesListRequestDTO.model";
import { GtConsumablesListResponseDTO } from "./dto/gtConsumablesListResponseDTO.model";
import { FindFormDispositionResponseDTO } from "./dto/findFormDispositionResponseDTO.model";
import { FindFormDispositionCodeRequestDTO } from "./dto/findFormDispositionCodeRequestDTO.model";
import { FindFormRepairOrderResponseDTO } from "./dto/findFormRepairOrderResponseDTO.model";
import { FindFormRepairOrderRequestDTO } from "./dto/findFormRepairOrderRequestDTO.model";
import { RiCommonCritListResponseDTO } from "./dto/riCommonCritListResponseDTO.model";
import { RiCommonCritQueryRequestDTO } from "./dto/riCommonCritQueryRequestDTO.model";
import { FindFormCommonCriteriaRequestDTO } from "./dto/findFormCommonCriteriaRequestDTO.model";
import { FindFormAmCommonCriteriaResponseDTO } from "./dto/findFormAmCommonCriteriaResponseDTO.model";
import { FindFormIpCommonCriteriaResponseDTO } from "./dto/findFormIpCommonCriteriaResponseDTO.model";
import { FindFormIpCommonCriteriaRequestDTO } from "./dto/findFormIpCommonCriteriaRequestDTO.model";
import { GtCommCritResponseDTO } from "./dto/gtCommCritResponseDTO.model";
import { GtCommCritRequestDTO } from "./dto/gtCommCritRequestDTO.model";
import { ManufacturingPlanListResponseDTO } from "./dto/manufacturingPlanListResponseDTO.model";
import { ManufacturingPlanListRequestDTO } from "./dto/manufacturingPlanListRequestDTO.model";
import { FindFormNCRequestDTO } from './dto/findFormNcRequestDTO.model';
import { FindFormNCResponseDTO } from './dto/findFormNcResponseDTO.model';
import { ComplaintFindFormRequestDTO } from './dto/complaintFindFormRequestDTO.model';
import { ComplaintFindFormResponseDTO } from './dto/complaintFindFormResponseDTO.model';
import { FindFormRouteCodeRequestDTO } from './dto/findFormRouteCodeRequestDTO.model';
import { FindFormRouteCodeResponseDTO } from './dto/findFormRouteCodeResponseDTO.model';
import { GetRouteOperationStepsForMassUpdateRequestDTO } from './dto/getRouteOperationStepsForMassupdateRequestDTO.model';
import { GetRouteOperationStepsForMassUpdateReponseDTO } from './dto/getRouteOperationStepsForMassUpdateResponseDTO.model';
import { FindFormTaskCodeListRequestDTO } from './dto/findFormTaskCodeListRequestDTO.model';
import { FindFormTaskCodeListResponseDTO } from './dto/findFormTaskCodeListResponseDTO.model';
import { AuditFindFormRequestDTO } from './dto/auditFindFormRequestDTO.model';
import { AuditFindFormResponseDTO } from './dto/auditFindFormResponseDTO.model';
import { AmPassFailCodesRequestDTO } from './dto/AmPassFailCodesRequestDTO.model';
import { AmPassFailCodesResponseDTO } from './dto/AmPassFailCodesResponseDTO.model';
import { AmPassFailCodeSaveRequestDTO } from './dto/AmPassFailCodeSaveRequestDTO.model';
import { AmPassFailCodeSaveResponseDTO } from './dto/AmPassFailCodeSaveResponseDTO.model';
import { AmObjectiveCommentsRequestDTO } from './dto/amObjectiveCommentsRequestDTO.model';
import { AmObjectiveCommentsResponseDTO } from './dto/amObjectiveCommentsResponseDTO.model';
import { AmObjectiveCommentSaveRequestDTO } from './dto/amObjectiveCommentSaveRequestDTO.model';
import { AmObjectiveCommentSaveResponseDTO } from './dto/amObjectiveCommentSaveResponseDTO.model';
import { FindAssigneeRequestDTO } from './dto/findAssigneeRequestDTO.model';
import { FindAssigneeResponseDTO } from './dto/findAssigneeResponseDTO.model';
import { NcBaseDTO } from './dto/ncBaseDTO.model';
import { ApprGroupsRequestDTO } from './dto/apprGroupsRequestDTO.model';
import { ApprGroupsOverviewResponseDTO } from './dto/apprGroupsOverviewResponseDTO.model';
import { ListDMDocumentsResponseDTO } from './dto/listDmDocumentsResponseDTO.model';
import { ListDMDocumentsRequestDTO } from './dto/listDmDocumentsRequestDTO.model';
import { FindStandardTextRequestDTO } from './dto/findStandardTextRequestDTO.model';
import { FindStandardTextResponseDTO } from './dto/findStandardTextResponseDTO.model';
import { FindCustomElementsRequestDTO } from './dto/findCustomElementsRequestDTO.model';
import { FindCustomElementsResponseDTO } from './dto/findCustomElementsResponseDTO.model';
import { FindFormInspectionSkillLevelRequestDTO } from './dto/findFormInspectionSkillLevelRequestDTO.model';
import { InspectionSkillLevelResponseDTO } from './dto/inspectionSkillLevelResponseDTO.model';
import { FindFormSerialAssignRequestDTO } from './dto/findFormSerialAssignRequestDTO.model';
import { FindFormSerialAssignResponseDTO } from './dto/findFormSerialAssignResponseDTO.model';
import { GtCommCodeReponseListDTO } from './dto/gtCommCodeReponseListDTO.model';
import { GtCommCodeRequestDTO } from './dto/gtCommCodeRequestDTO.model';
import { FindOperationRequestDTO } from './dto/findOperationRequestDTO.model';
import { FindOperationResponseDTO } from './dto/findOperationResponseDTO.model';
import { GridConfigDTO } from './dto/gridConfigDTO.model';
import { GridConfigUpdateResponseDTO } from './dto/gridConfigUpdateResponseDTO.model';
import { AttachmentCopyRequestDTO } from './dto/attachmentCopyRequestDTO.model';
import { GridLayoutDTO } from './dto/gridLayoutDTO.model';
import { GridConfigListDTO } from './dto/gridConfigListDTO.model';
import { GridConfigDeleteResponseDTO } from './dto/gridConfigDeleteResponseDTO.model';
import { GridConfigDeleteRequestDTO } from './dto/gridConfigDeleteRequestDTO.model';
import { GetGridLayoutRequestDTO } from './dto/getGridLayoutRequestDTO.model';
import { StandardTextListRequestDTO } from "./dto/standardTextListRequestDTO.model";
import { StandardTextListResponseDTO } from "./dto/standardTextListResponseDTO.model";
import { FindFormAltItemResponseDTO } from "./dto/findFormAltItemResponseDTO.model";
import { FindFormAltItemRequestDTO } from "./dto/findFormAltItemRequestDTO.model";
import { TCMInventoryListFindFormResponseDTO } from "./dto/tcmInventoryListFindFormResponseDTO.model";
import { TCMInventoryFindFormQueryRequestDTO } from "./dto/tcmInventoryFindFormQueryRequestDTO.model";
import { TcmInventoryWorkOrderDataDTO } from "./dto/tcmInventoryWorkOrderDataDTO.model";
import { TcmInventoryStatusByStatusTypeRequestDTO } from "./dto/tcmInventoryStatusByStatusTypeRequestDTO.model";
import { TcmInventoryStatusByStatusTypeResponseDTO } from "./dto/tcmInventoryStatusByStatusTypeResponseDTO.model";
import { DetectionControlUpdateRequestDTO } from './dto/detectionControlUpdateRequestDTO.model';
import { DetectionControlUpdateResponseDTO } from './dto/detectionControlUpdateResponseDTO.model';
import { GetNotificationTemplateRequestDTO } from './dto/getNotificationTemplateRequestDTO.model';
import { GetNotificationTemplateResponseDTO } from './dto/getNotificationTemplateResponseDTO.model';
import { SaveNotificationTemplateDTO } from './dto/saveNotificationTemplateDTO.model';
import { ItemMasterHoldRequestDTO } from './dto/itemMasterHoldRequestDTO.model';
import { ItemMasterHoldResponseDTO } from './dto/itemMasterHoldResponseDTO.model';
import { FailureModeUpdateResponseDTO } from './dto/failureModeUpdateResponseDTO.model';
import { FailureModeUpdateRequestDTO } from './dto/failureModeUpdateRequestDTO.model';
import { ChangeClassificationUpdateRequestDTO } from "./dto/changeClassificationUpdateRequestDTO.model";
import { ChangeClassificationUpdateResponseDTO } from "./dto/changeClassificationUpdateResponseDTO.model";
import { ChangeClassificationListRequestDTO } from "./dto/changeClassificationListRequestDTO.model";
import { ChangeClassificationListResponseDTO } from "./dto/changeClassificationListResponseDTO.model";
import { PreventionControlUpdateRequestDTO } from './dto/preventionControlUpdateRequestDTO.model';
import { PreventionControlUpdateResponseDTO } from './dto/preventionControlUpdateResponseDTO.model';
import { EnvironmentListRequestDTO } from './dto/environmentListRequestDTO.model';
import { EnvironmentListResponseDTO } from './dto/environmentListResponseDTO.model';
import { EnvironmentUpdateRequestDTO } from './dto/environmentUpdateRequestDTO.model';
import { EnvironmentUpdateResponseDTO } from './dto/environmentUpdateResponseDTO.model';
import { GtStockRoomResponseDTO } from './dto/gtStockRoomResponseDTO.model';
import { GtLocationResponseDTO } from './dto/gtLocationResponseDTO.model';
import { ClauseCodeUpdateResponseDTO } from './dto/clauseCodeUpdateResponseDTO.model';
import { ClauseCodeUpdateRequestDTO } from './dto/clauseCodeUpdateRequestDTO.model';
import { ClauseCodeDeleteOrReactivateRequestDTO } from './dto/clauseCodeDeleteOrReactivateRequestDTO.model';
import { SourceCodeUpdateResponseDTO } from './dto/sourceCodeUpdateResponseDTO.model';
import { SourceCodeUpdateRequestDTO } from './dto/sourceCodeUpdateRequestDTO.model';
import { SourceCodeListResponseDTO } from './dto/sourceCodeListResponseDTO.model';
import { SourceCodeListRequestDTO } from './dto/sourceCodeListRequestDTO.model';
import { ManufacturerSiteUpdateResponseDTO } from './dto/manufacturerSiteUpdateResponseDTO.model';
import { ManufacturerSiteUpdateRequestDTO } from './dto/manufacturerSiteUpdateRequestDTO.model';
import { ManufacturerSiteListResponseDTO } from './dto/manufacturerSiteListResponseDTO.model';
import { ManufacturerSiteListRequestDTO } from './dto/manufacturerSiteListRequestDTO.model';
import { EventLocationListResponseDTO } from './dto/eventLocationListResponseDTO.model';
import { EventLocationListRequestDTO } from "./dto/eventLocationListRequestDTO.model";
import { EventLocationUpdateResponseDTO } from "./dto/eventLocationUpdateResponseDTO.model";
import { EventLocationUpdateRequestDTO } from "./dto/eventLocationUpdateRequestDTO.model";
import { ChangePriorityListResponseDTO } from "./dto/changePriorityListResponseDTO.model";
import { ChangePriorityListRequestDTO } from "./dto/changePriorityListRequestDTO.model";
import { ChangePriorityUpdateResponseDTO } from "./dto/changePriorityUpdateResponseDTO.model";
import { ChangePriorityUpdateRequestDTO } from "./dto/changePriorityUpdateRequestDTO.model";
import { CaHumanFactoryCategoryListRequestDTO } from './dto/caHumanFactoryCategoryListRequestDTO.model';
import { CaHumanFactoryCategoryListResponseDTO } from './dto/caHumanFactoryCategoryListResponseDTO.model';
import { CAHumanFactoryCategorySaveUpdateRequestDTO } from './dto/caHumanFactoryCategorySaveUpdateRequestDTO.model';
import { CostWorkTypeUpdateRequestDTO } from './dto/costWorkTypeUpdateRequestDTO.model';
import { CostWorkTypeUpdateResponseDTO } from './dto/costWorkTypeUpdateResponseDTO.model';
import { CostWorkTypeListRequestDTO } from './dto/costWorkTypeListRequestDTO.model';
import { CostWorkTypeListResponseDTO } from './dto/costWorkTypeListResponseDTO .model';
import { AssetLimitationResponseDTO } from './dto/assetLimitationResponseDTO.model';
import { GtFedSupplyClassRequestDTO } from './dto/gtFedSupplyClassRequestDTO.model';
import { GtFedSupplyClassResponseListDTO } from './dto/gtFedSupplyClassResponseListDTO.model';
import { GtFedSupplyClassResponseDTO } from './dto/gtFedSupplyClassResponseDTO.model';
import { GetAssetStatusListRequestDTO } from './dto/getAssetStatusListRequestDTO.model';
import { GetAssetStatusListResponseDTO } from './dto/getAssetStatusListResponseDTO.model';
import { FindFormAssetNumberRequestDTO } from './dto/findFormAssetNumberRequestDTO.model';
import { FindFormAssetNumberResponseDTO } from './dto/findFormAssetNumberResponseDTO.model';
import { RecordLockFindFormRequestDTO } from './dto/recordLockFindFormRequestDTO.model';
import { RecordLockFindFormResponseDTO } from './dto/recordLockFindFormResponseDTO.model';
import { SkillClassificationUpdateRequestDTO } from './dto/skillClassificationUpdateRequestDTO.model';
import { SkillClassificationUpdateResponseDTO } from './dto/skillClassificationUpdateResponseDTO.model';
import { SurveyFollowUpListRequestDTO } from './dto/surveyFollowUpListRequestDTO.model';
import { SurveyFollowUpListResponseDTO } from './dto/surveyFollowUpListResponseDTO.model';
import { SurveyFollowUpUpdateRequestDTO } from './dto/surveyFollowUpUpdateRequestDTO.model';
import { SurveyFollowUpUpdateResponseDTO } from './dto/surveyFollowUpUpdateResponseDTO.model';
import { TrainingMethodListRequestDTO } from './dto/trainingMethodListRequestDTO.model';
import { TrainingMethodListResponseDTO } from './dto/trainingMethodListResponseDTO.model';
import { TrainingMethodUpdateRequestDTO } from './dto/trainingMethodUpdateRequestDTO.model';
import { TrainingMethodUpdateResponseDTO } from './dto/trainingMethodUpdateResponseDTO.model';
import { RoomSetupListRequestDTO } from './dto/roomSetupListRequestDTO.model';
import { RoomSetupListResponseDTO } from './dto/roomSetupListResponseDTO.model';
import { RoomSetupUpdateRequestDTO } from './dto/roomSetupUpdateRequestDTO.model';
import { RoomSetupUpdateResponseDTO } from './dto/roomSetupUpdateResponseDTO.model';
import { TrainingTypeUpdateRequestDTO } from './dto/trainingTypeUpdateRequestDTO.model';
import { TrainingTypeUpdateResponseDTO } from './dto/trainingTypeUpdateResponseDTO.model';
import { TmEscalationRequestDTO } from './dto/tmEscalationRequestDTO.model';
import { TmEscalationResponseDTO } from './dto/tmEscalationResponseDTO.model';
import { TmEscalationUpdateRequestDTO } from './dto/tmEscalationUpdateRequestDTO.model';
import { ChangeDispositionUpdateRequestDTO } from './dto/changeDispositionUpdateRequestDTO.model';
import { ChangeDispositionUpdateResponseDTO } from './dto/changeDispositionUpdateResponseDTO.model';
import { ChangeDispositionListRequestDTO } from './dto/changeDispositionListRequestDTO.model';
import { ChangeDispositionListResponseDTO } from './dto/changeDispositionListResponseDTO.model';
import { GtCategoryRequestDTO } from './dto/gtCategoryRequestDTO.model';
import { GtCategoryResponseDTO } from './dto/gtCategoryResponseDTO.model';
import { GtCategoryResponseListDTO } from './dto/GtCategoryResponseListDTO.model';
import { GtToolClassResponseDTO } from './dto/gtToolClassResponseDTO.model';
import { GtToolCriticalityResponseDTO } from './dto/gtToolCriticalityResponseDTO.model';
import { GtFedSupplyCodeRequestDTO } from './dto/gtFedSupplyCodeRequestDTO.model';
import { GtFedSupplyCodeResponseDTO } from './dto/gtFedSupplyCodeResponseDTO.model';
import { GtFedSupplyCodeResponseListDTO } from './dto/gtFedSupplyCodeResponseListDTO.model';
import { GtIntervalRequestDTO } from './dto/gtIntervalRequestDTO.model';
import { GtIntervalResponseListDTO } from './dto/gtIntervalResponseListDTO.model';
import { GtIntervalResponseDTO } from './dto/gtIntervalResponseDTO.model';
import { GtCommCodeReponseDTO } from './dto/gtCommCodeReponseDTO.model';
import { SfeWorkOrderPriorityUpdateRequestDTO } from './dto/sfeWorkOrderPriorityUpdateRequestDTO.model';
import { SfeWorkOrderPriorityUpdateResponseDTO } from './dto/sfeWorkOrderPriorityUpdateResponseDTO.model';
import { SfeWorkOrderPriorityListResponseDTO } from './dto/sfeWorkOrderPriorityListResponseDTO.model';
import { SfeWorkOrderPriorityListRequestDTO } from './dto/sfeWorkOrderPriorityListRequestDTO.model';
import { PotentialAreasOfImpactSaveUpdateRequestDTO } from "./dto/potentialAreasOfImpactSaveUpdateRequestDTO.model";
import { PotentialAreasOfImpactSaveUpdateResponseDTO } from "./dto/potentialAreasOfImpactSaveUpdateResponseDTO.model";
import { SrQICCodeListingResponseDTO } from "./dto/srQICCodeListingResponseDTO.model";
import { CodeRequestDTO } from "./dto/codeRequestDTO.model";
import { CodeCreateRequestDTO } from "./dto/codeCreateRequestDTO.model";
import { CodeUpdateResponseDTO } from "./dto/codeUpdateResponseDTO.model";
import { CodeUpdateRequestDTO } from "./dto/codeUpdateRequestDTO.model";
import { CapabilityCodesListRequestDTO } from "./dto/capabilityCodesListRequestDTO.model";
import { CapabilityCodesListResponseDTO } from "./dto/capabilityCodesListResponseDTO.model";
import { SupplierTypeListingResponseDTO } from "./dto/supplierTypeListingResponseDTO.model";
import { SurveyApprovalListingResponseDTO } from "./dto/surveyApprovalListingResponseDTO.model";
import { GtToolFamilyResponseDTO } from './dto/gtToolFamilyResponseDTO.model';
import { GSkillLevelOverrideListResponseDTO } from './dto/gSkillLevelOverrideListResponseDTO.model';
import { GSkillLevelOverrideListRequestDTO } from './dto/gSkillLevelOverrideListRequestDTO.model';
import { GtConsumablesSaveUpdateRequestDTO } from './dto/gtConsumablesSaveUpdateRequestDTO.model';
import { GtConsumablesSaveUpdateResponseDTO } from './dto/gtConsumablesSaveUpdateResponseDTO.model';
import { BaseReportDTO } from './dto/baseReportDTO.model';
import { StandardClosureListRequestDTO } from './dto/standardClosureListRequestDTO.model';
import { StandardClosureListResponseDTO } from './dto/standardClosureListResponseDTO.model';
import { StandardClosureUpdateRequestDTO } from './dto/standardClosureUpdateRequestDTO.model';
import { StandardClosureUpdateResponseDTO } from './dto/standardClosureUpdateResponseDTO.model';
import { GtIndustrialSecClassResponseDTO } from './dto/gtIndustrialSecClassResponseDTO.model';
import { GtIndustrialSecClassRequestDTO } from './dto/gtIndustrialSecClassRequestDTO.model';
import { GtIndustrialSecClassResponseListDTO } from './dto/gtIndustrialSecClassResponseListDTO.model';
import { StandardDispositionUpdateRequestDTO } from './dto/standardDispositionUpdateRequestDTO.model';
import { StandardDispositionUpdateResponseDTO } from './dto/standardDispositionUpdateResponseDTO.model';
import { RiSkipLotTmplListRequestDTO } from './dto/riSkipLotTmplListRequestDTO.model';
import { RiSkipLotTmplListResponseDTO } from './dto/riSkipLotTmplListResponseDTO.model';
import { RiSkipLotTmplUpdateRequestDTO } from './dto/riSkipLotTmplUpdateRequestDTO.model';
import { RiSkipLotTmplUpdateResponseDTO } from './dto/riSkipLotTmplUpdateResponseDTO.model';
import { GtInventorySaveUpdateResponseDTO } from './dto/gtInventorySaveUpdateResponseDTO.model';
import { GtInventorySaveUpdateRequestDTO } from './dto/gtInventorySaveUpdateRequestDTO.model';
import { BaseRequestDTO } from './dto/baseRequestDTO.model';
import { LoadLayoutRequestDTO } from './dto/loadLayoutRequestDTO.model';
import { SaveLayoutResponseDTO } from './dto/saveLayoutResponseDTO.model';
import { LoadLayoutResponseDTO } from './dto/loadLayoutResponseDTO.model';
import { SaveLayoutRequestDTO } from './dto/saveLayoutRequestDTO.model';
import { SkillLevelValidationRequestDTO } from './dto/skillLevelValidationRequestDTO.model';
import { SkillLevelValidationResponseDTO } from './dto/skillLevelValidationResponseDTO.model';
import { SupervisorAuthenticateResponseDTO } from './dto/supervisorAuthenticateResponseDTO.model';
import { SupervisorAuthenticateRequestDTO } from './dto/supervisorAuthenticateRequestDTO.model';
import { GtInventoryTransListRequestDTO } from './dto/gtInventoryTransListRequestDTO.model';
import { GtInventoryTransListResponseDTO } from './dto/gtInventoryTransListResponseDTO.model';
import { PersonnelIdWithExpiredSkillRequestDTO } from './dto/personnelIdWithExpiredSkillRequestDTO.model';
import { ExpiredSkillPersonnelIdResponseDTO } from './dto/expiredSkillPersonnelIdResponseDTO.model';
import { RiPriorityListRequestDTO } from './dto/riPriorityListRequestDTO.model';
import { RiPriorityListResponseDTO } from './dto/ripPriorityListResponseDTO.model';
import { RiPriorityUpdateRequestDTO } from './dto/riPriorityUpdateRequestDTO.model';
import { RiPriorityUpdateResponseDTO } from './dto/riPriorityUpdateResponseDTO.model';
import { GtRepairCdRequestDTO } from './dto/gtRepairCdRequestDTO.model';
import { GtRepairCdResponseListDTO } from './dto/gtRepairCdResponseListDTO.model';
import { GtRepairCdResponseDTO } from './dto/gtRepairCdResponseDTO.model';
import { RiPriorityByInspListRequestDTO } from './dto/riPriorityByInspListRequestDTO.model';
import { RiPriorityByInspListResponseDTO } from './dto/riPriorityByInspListResponseDTO.model';
import { SupplierNameRequestDTO } from './dto/supplierNameRequestDTO.model';
import { SupplierNameResponseDTO } from './dto/supplierNameResponseDTO.model';
import { RiRecordPriorityUpdateRequestDTO } from './dto/riRecordPriorityUpdateRequestDTO.model';
import { RiRecordPriorityUpdateResponseDTO } from './dto/riRecordPriorityUpdateResponseDTO.model';
import { RskTypeListResponseDTO } from './dto/rskTypeListResponseDTO.model';
import { RskListForEscRequestDTO } from './dto/rskListForEscRequestDTO.model';
import { RskListForEscResponseDTO } from './dto/rskListForEscResponseDTO.model';
import { SaveRskEscalationDataRequestDTO } from './dto/saveRskEscalationDataRequestDTO.model';
import { RiPriorityDeleteRequestDTO } from './dto/riPriorityDeleteRequestDTO.model';
import { SampleAdjustRequestDTO } from "./dto/sampleAdjustRequestDTO.model";
import { SampleAdjustListResponseDTO } from "./dto/sampleAdjustListResponseDTO.model";
import { SampleAdjustSetupReponseDTO } from "./dto/sampleAdjustSetupReponseDTO.model";
import { NcVoidDataRequestDTO } from './dto/ncVoidDataRequestDTO.model';
import { NcVoidDataResponseDTO } from './dto/ncVoidDataResponseDTO.model';
import { NcTypeRecResponseDTO } from './dto/ncTypeRecResponseDTO.model';
import { ChTypeListRequestDTO } from './dto/chTypeListRequestDTO.model';
import { ChTypeListResponseDTO } from './dto/chTypeListResponseDTO.model';
import { ChTypeRequestDTO } from './dto/chTypeRequestDTO.model';
import { ChEscalationListRequestDTO } from './dto/chEscalationListRequestDTO.model';
import { ChEscalationListResponseDTO } from './dto/chEscalationListResponseDTO.model';
import { ChEscalationUpdateRequestDTO } from './dto/chEscalationUpdateRequestDTO.model';
import { ChEscalationUpdateResponseDTO } from './dto/chEscalationUpdateResponseDTO.model';
import { AuditTrailRequestDTO } from './dto/auditTrailRequestDTO.model';
import { AuditTrailResponseDTO } from './dto/auditTrailResponseDTO.model';
import { ApqSubscriptionListResponseDTO } from './dto/apqSubscriptionListResponseDTO.model';
import { ApqSubscriptionListRequestDTO } from './dto/apqSubscriptionListRequestDTO.model';
import { ApqSubscriptionSaveUpdateResponseDTO } from './dto/apqSubscriptionSaveUpdateResponseDTO.model';
import { ApqSubscriptionSaveUpdateRequestDTO } from './dto/apqSubscriptionSaveUpdateRequestDTO.model';
import { ApqSubscriptionDeleteRequestDTO } from './dto/apqSubscriptionDeleteRequestDTO.model';
import { AdvProductQualityRequestDTO } from './dto/advProductQualityRequestDTO.model';
import { AdvProductQualityResponseDTO } from './dto/advProductQualityResponseDTO.model';
import { ApqAuxiliaryDataResponseDTO } from './dto/apqAuxiliaryDataResponseDTO.model';
import { ApqCustomDataGetRequestDTO } from './dto/apqCustomDataGetRequestDTO.model';
import { ApqCustomDataGetResponseDTO } from './dto/apqCustomDataGetResponseDTO.model';
import { ApqCustomDataSaveRequestDTO } from './dto/apqCustomDataSaveRequestDTO.model';
import { ApqProcessStatusRequestDTO } from './dto/apqProcessStatusRequestDTO.model';
import { ApqTypeResponseDTO } from './dto/apqTypeResponseDTO.model';
import { ApqTypeToRptTypeRelListResponseDTO } from './dto/apqTypeToRptTypeRelListResponseDTO.model';
import { CustomElementActivationResponseDTO } from './dto/customElementActivationResponseDTO.model';
import { CustomElementGetRequestDTO } from './dto/customElementGetRequestDTO.model';
import { CustomElementGetResponseDTO } from './dto/customElementGetResponseDTO.model';
import { CustomElementSaveResponseDTO } from './dto/customElementSaveResponseDTO.model';
import { EnableCustomDataCaptureRequestDTO } from './dto/enableCustomDataCaptureRequestDTO.model';
import { ApqCreateOrUpdateResponseDTO } from './dto/apqCreateOrUpdateResponseDTO.model';
import { ApqReverseRequestDTO } from './dto/apqReverseRequestDTO.model';
import { ApqTypeRequestDTO } from './dto/apqTypeRequestDTO.model';
import { ApqTypeHistResponseDTO } from './dto/apqTypeHistResponseDTO.model';
import { ApqCreateOrUpdateRequestDTO } from './dto/apqCreateOrUpdateRequestDTO.model';
import { ApqProcessReportListResponseDTO } from './dto/apqProcessReportListResponseDTO.model';
import { ReassignApqRequestDTO } from './dto/reassignApqRequestDTO.model';
import { ApqTaskPlanListRequestDTO } from './dto/apqTaskPlanListRequestDTO.model';
import { ApqTaskPlanListResponseDTO } from './dto/apqTaskPlanListResponseDTO.model';
import { GetDmEscalationListRequestDTO } from './dto/getDmEscalationListRequestDTO.model';
import { GetDmEscalationListResponseDTO } from './dto/getDmEscalationListResponseDTO.model';
import { UpdateDmEscalationRequestDTO } from './dto/updateDmEscalationRequestDTO.model';
import { UpdateDmEscalationResponseDTO } from './dto/updateDmEscalationResponseDTO.model';
import { DispositionCodeUpdateRequestDTO } from './dto/dispositionCodeUpdateRequestDTO.model';
import { DispositionCodeUpdateResponseDTO } from './dto/dispositionCodeUpdateResponseDTO.model';
import { NcTypeRequestDTO } from './dto/ncTypeRequestDTO.model';
import { NcTypeListResponseDTO } from './dto/ncTypeListResponseDTO.model';
import { NcListEscalationRequestDTO } from './dto/ncListEscalationRequestDTO.model';
import { NonconformListResponseDTO } from './dto/nonconformListResponseDTO.model';
import { SaveEscalationDataRequestDTO } from './dto/saveEscalationDataRequestDTO.model';
import { SaveCmEscalationDataRequestDTO } from './dto/saveCmEscalationDataRequestDTO.model';
import { CmListForEscResponseDTO } from './dto/cmListForEscResponseDTO.model';
import { CmListEscalationRequestDTO } from './dto/cmListEscalationRequestDTO.model';
import { CmTypeListResponseDTO } from './dto/cmTypeListResponseDTO.model';
import { GetGSerialAssignRecordsRequestDTO } from './dto/getGSerialAssignRecordsRequestDTO.model';
import { GetGSerialAssignRecordsResponseDTO } from './dto/getGSerialAssignRecordsResponseDTO.model';
import { CurrentDateResponseDTO } from './dto/currentDateResponseDTO.model';
import { ExternalClockDataRequestDTO } from './dto/externalClockDataRequestDTO.model';
import { SaveClockOffRequestDTO } from './dto/saveClockOffRequestDTO.model';
import { SfeClockOnOffResponseDTO } from './dto/sfeClockOnOffResponseDTO.model';
import { ExternalClockDataResponseDTO } from './dto/externalClockDataResponseDTO.model';
import { SaveDataClockOnClockOffRequestDTO } from './dto/saveDataClockOnClockOffRequestDTO.model';
import { SFEClockRequestDTO } from './dto/sfeClockRequestDTO.model';
import { SFEClockDTO } from './dto/sfeClockDTO.model';
import { SFEClockedInForWOStepRequestDTO } from './dto/sfeClockedInForWOStepRequestDTO.model';
import { SFEClockResponseDTO } from './dto/sfeClockResponseDTO.model';
import { SFEClockOnValidationsRequestDTO } from './dto/sfeClockOnValidationsRequestDTO.model';
import { SFEClockOnValidationsResponseDTO } from './dto/sfeClockOnValidationsResponseDTO.model';
import { QueryRequestDTO } from './dto/queryRequestDTO.model';
import { ApqListResponseDTO } from './dto/apqListResponseDTO.model';
import { RecordLockingRequestDTO } from './dto/recordLockingRequestDTO.model';
import { RecordLockingResponseDTO } from './dto/recordLockingResponseDTO.model';
import { ApqDeleteRequestDTO } from './dto/apqDeleteRequestDTO.model';
import { RecordLockStatusDTO } from './dto/recordLockStatusDTO.model';
import { SupplierStatusCodesListResponseDTO } from './dto/supplierStatusCodesListResponseDTO.model';
import { SupplierStatusCreateRequestDTO } from './dto/supplierStatusCreateRequestDTO.model';
import { SupplierStatusCodeUpdateRequestDTO } from './dto/supplierStatusCodeUpdateRequestDTO.model';
import { AssetStatusResponseDTO } from './dto/assetStatusResponseDTO.model';
import { ApqVoidDataRequestDTO } from './dto/apqVoidDataRequestDTO.model';
import { ApqVoidDataResponseDTO } from './dto/apqVoidDataResponseDTO.model';
import { ApqVoidRequestDTO } from './dto/apqVoidRequestDTO.model';
import { ResultDTO } from './dto/resultDTO.model';
import { FmeVoidDataResponseDTO } from './dto/fmeVoidDataResponseDTO.model';
import { FmeVoidDataRequestDTO } from './dto/fmeVoidDataRequestDTO.model';
import { FmeVoidRequestDTO } from './dto/fmeVoidRequestDTO.model';
import { NcVoidDTO } from './dto/ncVoidDTO.model';
import { TCMAllocationStatusListRequestDTO } from './dto/tcmAllocationStatusListRequestDTO.model';
import { TCMAllocationStatusListResponseDTO } from './dto/tcmAllocationStatusListResponseDTO.model';
import { TCMAllocationStatusResponseDTO } from './dto/tcmAllocationStatusResponseDTO.model';
import { TCMAllocationStatusDTO } from './dto/tcmAllocationStatusDTO.model';
import { TCMInventoryStatusListRequestDTO } from './dto/tcmInventoryStatusListRequestDTO.model';
import { TCMInventoryStatusListResponseDTO } from './dto/tcmInventoryStatusListResponseDTO.model';
import { TCMInventoryStatusDTO } from './dto/tcmInventoryStatusDTO.model';
import { TCMInventoryStatusResponseDTO } from './dto/tcmInventoryStatusResponseDTO.model';
import { DmTypeListRequestDTO } from './dto/dmTypeListRequestDTO.model';
import { DmTypeListResponseDTO } from './dto/dmTypeListResponseDTO.model';
import { GEscalationDocumentQueryRequestDTO } from './dto/gEscalationDocumentQueryRequestDTO.model';
import { GEscalationResponseDTO } from './dto/gEscalationResponseDTO.model';
import { RskVoidRequestDTO } from './dto/rskVoidRequestDTO.model';
import { RskVoidDataResponseDTO } from './dto/rskVoidDataResponseDTO.model';
import { RskVoidDataRequestDTO } from './dto/rskVoidDataRequestDTO.model';
import { FmeTypeListResponseDTO } from './dto/fmeTypeListResponseDTO.model';
import { FmeListEscalationRequestDTO } from './dto/fmeListEscalationRequestDTO.model';
import { FmeListForEscResponseDTO } from './dto/fmeListForEscResponseDTO.model';
import { SaveFmeEscalationDataRequestDTO } from './dto/saveFmeEscalationDataRequestDTO.model';
import { AmEscalationListRequestDTO } from './dto/amEscalationListRequestDTO.model';
import { AmEscalationListResponseDTO } from './dto/amEscalationListResponseDTO.model';
import { AmEscalationRequestDTO } from './dto/amEscalationRequestDTO.model';
import { ApqTypeListResponseDTO } from './dto/apqTypeListResponseDTO.model';
import { ValidationAssignToDataResponseDTO } from './dto/validationAssignToDataResponseDTO.model';
import { SaveApqEscalationDataRequestDTO } from './dto/saveApqEscalationDataRequestDTO.model';
import { ApqListForEscResponseDTO } from './dto/apqListForEscResponseDTO.model';
import { ApqListEscalationRequestDTO } from './dto/apqListEscalationRequestDTO.model';
import { SaveCaEscalationDataRequestDTO } from './dto/saveCaEscalationDataRequestDTO.model';
import { CorrectListResponseDTO } from './dto/correctListResponseDTO.model';
import { CaTypeRequestDTO } from './dto/caTypeRequestDTO.model';
import { CaTypeListResponseDTO } from './dto/caTypeListResponseDTO.model';
import { CaListEscalationRequestDTO } from './dto/caListEscalationRequestDTO.model';
import { CaTaskPlanRequestDTO } from './dto/caTaskPlanRequestDTO.model';
import { CaTaskPlanListDTO } from './dto/caTaskPlanListDTO.model';
import { CaVoidDataRequestDTO } from './dto/caVoidDataRequestDTO.model';
import { CaVoidDataResponseDTO } from './dto/caVoidDataResponseDTO.model';
import { CaVoidDTO } from './dto/caVoidDTO.model';
import { ContractListRequestDTO } from './dto/contractListRequestDTO.model';
import { ContractListResponseDTO } from './dto/ContractListResponseDTO.model';
import { ContractLocationRelSaveRequestDTO } from './dto/contractLocationRelSaveRequestDTO.model';
import { ContractLocationDataResponseDTO } from './dto/contractLocationDataResponseDTO.model';
import { ContractLocationRelDeleteRequestDTO } from './dto/contractLocationRelDeleteRequestDTO.model';
import { GetChVoidComplaintRequestDTO } from './dto/getChVoidComplaintRequestDTO.model';
import { GetChVoidComplaintResponsetDTO } from './dto/getChVoidComplaintResponsetDTO.model';
import { VoidChIdentificationStatusRequestDTO } from './dto/voidChIdentificationStatusRequestDTO.model';
import { ContractProgramDataResponseDTO } from './dto/contractProgramDataResponseDTO.model';
import { ContractProgramRelDeleteRequestDTO } from './dto/contractProgramRelDeleteRequestDTO.model';
import { ContractProgramRelSaveRequestDTO } from './dto/contractProgramRelSaveRequestDTO.model';
import { CmVoidRequestDTO } from './dto/cmVoidRequestDTO.model';
import { CmVoidListRequestDTO } from './dto/cmVoidListRequestDTO.model';
import { CmVoidListResponseDTO } from './dto/cmVoidListResponseDTO.model';
import { MdDefectLocationListRequestDTO } from './dto/mdDefectLocationListRequestDTO.model';
import { DefectLocationDefectRelSaveRequestDTO } from './dto/defectLocationDefectRelSaveRequestDTO.model';
import { DefectLocationDefectDataResponseDTO } from './dto/defectLocationDefectDataResponseDTO.model';
import { DefectLocationDefectRelDeleteRequestDTO } from './dto/defectLocationDefectRelDeleteRequestDTO.model';
import { GetItemMasterQueryRequestDTO } from './dto/getItemMasterQueryRequestDTO.model';
import { GetItemMasterQueryResponseDTO } from './dto/getItemMasterQueryResponseDTO.model';
import { ItemMasterRequestDTO } from './dto/itemMasterRequestDTO.model';
import { ItemMasterResponseDTO } from './dto/itemMasterResponseDTO.model';
import { FactoryListRequestDTO } from './dto/factoryListRequestDTO.model';
import { FactoryListResponseDTO } from './dto/factoryListResponseDTO.model';
import { GtEscalationResponseDTO } from './dto/gtEscalationResponseDTO.model';
import { GtListEscalationRequestDTO } from './dto/gtListEscalationRequestDTO.model';
import { GtMasterResponseListDTO } from './dto/gtMasterResponseListDTO.model';
import { GtPreventMaintenanceRequestDTO } from './dto/gtPreventMaintenanceRequestDTO.model';
import { GtPreventMaintenanceResponseListDTO } from './dto/gtPreventMaintenanceResponseListDTO.model';
import { SaveGtEscalationDataRequestDTO } from './dto/saveGtEscalationDataRequestDTO.model';
import { DefectListRequestDTO } from './dto/defectListRequestDTO.model';
import { DefectListResponseDTO } from './dto/defectListResponseDTO.model';
import { DefectFactoryDataResponseDTO } from './dto/defectFactoryDataResponseDTO.model';
import { DefectFactoryRelSaveRequestDTO } from './dto/defectFactoryRelSaveRequestDTO.model';
import { FactoryDefectDataResponseDTO } from './dto/factoryDefectDataResponseDTO.model';
import { DefectFactoryRelDeleteRequestDTO } from './dto/defectFactoryRelDeleteRequestDTO.model';
import { ApqTaskPlanSaveRequestDTO } from './dto/apqTaskPlanSaveRequestDTO.model';
import { ApqTypeTaskPlanTempRelListResponseDTO } from './dto/apqTypeTaskPlanTempRelListResponseDTO.model';
import { ProjectListRequestDTO } from './dto/projectListRequestDTO.model';
import { ProjectProgramDataResponseDTO } from './dto/projectProgramDataResponseDTO.model';
import { ProjectListResponseDTO } from './dto/projectListResponseDTO.model';
import { ProjectProgramRelSaveRequestDTO } from './dto/projectProgramRelSaveRequestDTO.model';
import { ProjectProgramRelDeleteRequestDTO } from './dto/projectProgramRelDeleteRequestDTO.model';
import { ProcessListRequestDTO } from './dto/processListRequestDTO.model';
import { ProcessDefectDataResponseDTO } from './dto/processDefectDataResponseDTO.model';
import { ProcessDefectRelDeleteRequestDTO } from './dto/processDefectRelDeleteRequestDTO.model';
import { ProcessDefectRelSaveRequestDTO } from './dto/processDefectRelSaveRequestDTO.model';
import { ProcessListResponseDTO } from './dto/processListResponseDTO.model';
import { FactoryOperationDataResponseDTO } from './dto/factoryOperationDataResponseDTO.model';
import { FactoryOperationRelDeleteRequest } from './dto/factoryOperationRelDeleteRequest.model';
import { FactoryOperationRelSaveRequestDTO } from './dto/factoryOperationRelSaveRequestDTO.model';
import { ProgramListRequestDTO } from './dto/programListRequestDTO.model';
import { ProgramListResponseDTO } from './dto/programListResponseDTO.model';
import { ProgramProjectDataResponseDTO } from './dto/programProjectDataResponseDTO.model';
import { ProgramProjectRelDeleteRequestDTO } from './dto/programProjectRelDeleteRequestDTO.model';
import { ProgramProjectRelSaveRequestDTO } from './dto/programProjectRelSaveRequestDTO.model';
import { GdProjectToLoginListRequestDTO } from './dto/gdProjectToLoginListRequestDTO.model';
import { GdProjectToLoginListResponseDTO } from './dto/gdProjectToLoginListResponseDTO.model';
import { DeleteGdProjectToLoginRequestDTO } from './dto/deleteGdProjectToLoginRequestDTO.model';
import { SaveUpdateGdProjectToLoginRequestDTO } from './dto/saveUpdateGdProjectToLoginRequestDTO.model';
import { DeleteGdProgramToLoginRequestDTO } from './dto/deleteGdProgramToLoginRequestDTO.model';
import { GdProgramToLoginListRequestDTO } from './dto/gdProgramToLoginListRequestDTO.model';
import { GdProgramToLoginListResponseDTO } from './dto/gdProgramToLoginListResponseDTO.model';
import { SaveUpdateGdProgramToLoginRequestDTO } from './dto/saveUpdateGdProgramToLoginRequestDTO.model';
import { InspectionLevelListRequestDTO } from './domain/inspectionLevelListRequestDTO.model';
import { InspectionLevelListResponseDTO } from './domain/inspectionLevelListResponseDTO.model';
import { InspectionLevelUpdateRequestDTO } from './domain/inspectionLevelUpdateRequestDTO.model';
import { InspectionLevelUpdateResponseDTO } from './domain/inspectionLevelUpdateResponseDTO.model';
import { QuerySetupRequestDTO } from './dto/querySetupRequestDTO.model';
import { QuerySetupResponseDTO } from './dto/querySetupResponseDTO.model';
import { QueryUserSavedRequestDTO } from './dto/queryUserSavedRequestDTO.model';
import { QueryUserSavedResponseDTO } from './dto/queryUserSavedResponseDTO.model';
import { QuerySaveRequestDTO } from './dto/querySaveRequestDTO.model';
import { QuerySaveResponseDTO } from './dto/querySaveResponseDTO.model';
import { QueryDeleteRequestDTO } from './dto/queryDeleteRequestDTO.model';
import { QueryDeleteResponseDTO } from './dto/queryDeleteResponseDTO.model';
import { SupplierDefaultResponseDTO } from './dto/supplierDefaultResponseDTO.model';
import { GanttChartExportRequestDTO } from './dto/ganttChartExportRequestDTO.model';
import { AmPartGroupToCritSaveOrUpdateRequestDTO } from './dto/amPartGroupToCritSaveOrUpdateRequestDTO.model';
import { GetAmPartGroupToCommonCritListRequestDTO } from './dto/getAmPartGroupToCommonCritListRequestDTO.model';
import { GetAmPartGroupToCommonCritListResponseDTO } from './dto/getAmPartGroupToCommonCritListResponseDTO.model';
import { SampleMethodListRequestDTO } from './dto/sampleMethodListRequestDTO.model';
import { SampleMethodListResponseDTO } from './dto/sampleMethodListResponseDTO.model';
import { SampleMethodUpdateResponseDTO } from './dto/sampleMethodUpdateResponseDTO.model';
import { SampleMethodUpdateRequestDTO } from './dto/sampleMethodUpdateRequestDTO.model';
import { GTransactLogRequestDTO } from './dto/gTransactLogRequestDTO.model';
import { GTransactLogResponseListDTO } from './dto/gTransactLogResponseListDTO.model';
import { RiMaintainLocByInspListResponseDTO } from "./dto/riMaintainLocByInspListResponseDTO.model";
import { RiMaintainLocByInspListRequestDTO } from "./dto/riMaintainLocByInspListRequestDTO.model";
import { RiRecordLocationUpdateResponseDTO } from "./dto/riRecordLocationUpdateResponseDTO.model";
import { RiRecordLocationUpdateRequestDTO } from "./dto/riRecordLocationUpdateRequestDTO.model";
import { ApqProcessReportUpdateSaveRequestDTO } from "./dto/apqProcessReportUpdateSaveRequestDTO.model";
import { ApqProcessReportUpdateSaveResponseDTO } from "./dto/apqProcessReportUpdateSaveResponseDTO.model";
import { ApqProcessReportDeleteRequestDTO } from "./dto/apqProcessReportDeleteRequestDTO.model";
import { GetAmProccessCodeListResponseDTO } from "./dto/getAmProccessCodeListResponseDTO.model";
import { GetAmProcessCodesToCommonCritListResponseDTO } from "./dto/getAmProcessCodesToCommonCritListResponseDTO.model";
import { GetAmProcessCodesToCommonCritListRequestDTO } from "./dto/getAmProcessCodesToCommonCritListRequestDTO.model";
import { AmProcessToCritSaveOrUpdateRequestDTO } from "./dto/amProcessToCritSaveOrUpdateRequestDTO.model";
import { GetAmProccessCodeListRequestDTO } from "./dto/getAmProccessCodeListRequestDTO.model";
import { AmTypeListResponseDTO } from './dto/amTypeListResponseDTO.model';
import { AuditTypeCommCritSaveRequestDTO } from './dto/auditTypeCommCritSaveRequestDTO.model';
import { AuditTypeCommonCritRequestDTO } from './dto/auditTypeCommonCritRequestDTO.model';
import { AuditTypeCommonCritResponseDTO } from './dto/auditTypeCommonCritResponseDTO.model';
import { ViewableAuditTypeListRequestDTO } from './dto/viewableAuditTypeListRequestDTO.model';
import { DmCategoryDeleteOrReactivateRequestDTO } from './dto/dmCategoryDeleteOrReactivateRequestDTO.model';
import { DMCategoryUpdateRequestDTO } from './dto/dMCategoryUpdateRequestDTO.model';
import { DmCategoryUpdateResponseDTO } from './dto/dmCategoryUpdateResponseDTO.model';
import { DMCatToApprovalsListResponseDTO } from './dto/dMCatToApprovalsListResponseDTO.model';
import { DmCatToApprovalsRequestDTO } from './dto/dmCatToApprovalsRequestDTO.model';
import { DMCatToApprovalsUpdateRequestDTO } from './dto/dMCatToApprovalsUpdateRequestDTO.model';
import { DMCatToApprovalsUpdateResponseDTO } from './dto/dMCatToApprovalsUpdateResponseDTO.model';
import { DateRangeRequestDTO } from './dto/dateRangeRequestDTO.model';
import { WorkDaysResponseDTO } from './dto/workDaysResponseDTO.model';
import { WorkDaysNewRequestDTO } from './dto/workDaysNewRequestDTO.model';
import { WorkDayRequestDTO } from './dto/workDayRequestDTO.model';
import { TmPwAdminResponseDTO } from './dto/tmPwAdminResponseDTO.model';
import { GetJobCodeToSkillRelRequestDTO } from './dto/getJobCodeToSkillRelRequestDTO.model';
import { GetJobCodeToSkillRelResponseDTO } from './dto/getJobCodeToSkillRelResponseDTO.model';
import { SaveJobCodeToSkillRelRequestDTO } from './dto/saveJobCodeToSkillRelRequestDTO.model';
import { ApqTypeSaveOrUpdateRequestDTO } from './dto/apqTypeSaveOrUpdateRequestDTO.model';
import { ApqTypeSaveOrUpdateResponseDTO } from './dto/apqTypeSaveOrUpdateResponseDTO.model';
import { ApqTypeHistListResponseDTO } from './dto/apqTypeHistListResponseDTO.model';
import { CaTypesForReportResponseDTO } from "./dto/caTypesForReportResponseDTO.model";
import { MassDocReassignQueryRequestDTO } from './dto/massDocReassignQueryRequestDTO.model';
import { MassDocReassignQueryResponseDTO } from './dto/massDocReassignQueryResponseDTO.model';
import { MassDocumentReassignmentUpdateRequestDTO } from './dto/massDocumentReassignmentUpdateRequestDTO.model';
import { IpFirstPassYieldReportRequestDTO } from './dto/ipFirstPassYieldReportRequestDTO.model';
import { AmSpecificCriteriaHistRequestDTO } from './dto/amSpecificCriteriaHistRequestDTO.model';
import { AuditCriteriaDropDownInfoResponseDTO } from './dto/auditCriteriaDropDownInfoResponseDTO.model';
import { AuditSpecificCriteriaUpdateRequestDTO } from './dto/auditSpecificCriteriaUpdateRequestDTO.model';
import { AuditSpecificCriteriaUpdateResponseDTO } from './dto/auditSpecificCriteriaUpdateResponseDTO.model';
import { GetAmSpecificCriteriaListRequestDTO } from './dto/getAmSpecificCriteriaListRequestDTO.model';
import { GetAmSpecificCriteriaListResponseDTO } from './dto/getAmSpecificCriteriaListResponseDTO.model';
import { GetAuditSpecificCriteriaListResponseDTO } from './dto/getAuditSpecificCriteriaListResponseDTO.model';
import { AmTypeToCommCritAuditListRequestDTO } from './dto/amTypeToCommCritAuditListRequestDTO.model';
import { AmTypeToCommCritAuditListResponseDTO } from './dto/amTypeToCommCritAuditListResponseDTO.model';
import { ApqTypeApprGroupRelListResponseDTO } from './dto/apqTypeApprGroupRelListResponseDTO.model';
import { ApqTypeApprGroupRelUpdateSaveRequestDTO } from './dto/apqTypeApprGroupRelUpdateSaveRequestDTO.model';
import { ApqTypeApprGroupRelUpdateSaveResponseDTO } from './dto/apqTypeApprGroupRelUpdateSaveResponseDTO.model';
import { AuditCommonCriteriaUpdateRequestDTO } from './dto/auditCommonCriteriaUpdateRequestDTO.model';
import { AuditCommonCriteriaUpdateResponseDTO } from './dto/auditCommonCriteriaUpdateResponseDTO.model';
import { GetAuditCommonCriteriaListRequestDTO } from './dto/getAuditCommonCriteriaListRequestDTO.model';
import { GetAuditCommonCriteriaListResponseDTO } from './dto/getAuditCommonCriteriaListResponseDTO.model';
import { AmCommonCriteriaHistRequestDTO } from './dto/amCommonCriteriaHistRequestDTO.model';
import { LocationCodeListRequestDTO } from './dto/locationCodeListRequestDTO.model';
import { LocationCodeListResponseDTO } from './dto/locationCodeListResponseDTO.model';
import { SaveLocationCodeRequestDTO } from './dto/saveLocationCodeRequestDTO.model';
import { SaveLocationCodeResponseDTO } from './dto/saveLocationCodeResponseDTO.model';
import { LocCodeBinRelListRequestDTO } from './dto/locCodeBinRelListRequestDTO.model';
import { LocCodeBinRelResponseDTO } from './dto/locCodeBinRelResponseDTO.model';
import { LocCodeBinRelSaveRequestDTO } from './dto/locCodeBinRelSaveRequestDTO.model';
import { CommCodeUpdateRequestDTO } from './dto/commCodeUpdateRequestDTO.model';
import { CommCodeUpdateResponseDTO } from './dto/commCodeUpdateResponseDTO.model';
import { ListCommCodeRequestDTO } from './dto/listCommCodeRequestDTO.model';
import { CommCodeListResponseDTO } from './dto/commCodeListResponseDTO.model';
import { CommCodeLoginIdRelationUpdateResponseDTO } from './dto/commCodeLoginIdRelationUpdateResponseDTO.model';
import { CommCodeLoginIdRelationUpdateRequestDTO } from './dto/commCodeLoginIdRelationUpdateRequestDTO.model';
import { CommCodeLoginIdRelationListRequestDTO } from './dto/commCodeLoginIdRelationListRequestDTO.model';
import { CommCodeLoginIdRelationListResponseDTO } from './dto/commCodeLoginIdRelationListResponseDTO.model';
import { CommCodeClauseCodeRelationUpdateRequestDTO } from './dto/commCodeClauseCodeRelationUpdateRequestDTO.model';
import { CommCodeClauseCodeRelationUpdateResponseDTO } from './dto/commCodeClauseCodeRelationUpdateResponseDTO.model';
import { CommCodeClauseCodeRelationListRequestDTO } from './dto/commCodeClauseCodeRelationListRequestDTO.model';
import { CommCodeClauseCodeRelationListResponseDTO } from './dto/commCodeClauseCodeRelationListResponseDTO.model';
import { GetChLetterTypeListResponseDTO } from './dto/getChLetterTypeListResponseDTO.model';
import { ChRecordGetRequestDTO } from './dto/chRecordGetRequestDTO.model';
import { CmProcessReportListResponseDTO } from "./dto/cmProcessReportListResponseDTO.model";
import { CmProcessReportUpdateSaveRequestDTO } from "./dto/cmProcessReportUpdateSaveRequestDTO.model";
import { CmProcessReportUpdateSaveResponseDTO } from "./dto/cmProcessReportUpdateSaveResponseDTO.model";
import { CmProcessReportDeleteRequestDTO } from "./dto/cmProcessReportDeleteRequestDTO.model";
import { FmeProcessReportUpdateSaveRequestDTO } from "./dto/fmeProcessReportUpdateSaveRequestDTO.model";
import { RskProcessReportDeleteRequestDTO } from "./dto/rskProcessReportDeleteRequestDTO.model";
import { RskProcessReportUpdateSaveResponseDTO } from "./dto/rskProcessReportUpdateSaveResponseDTO.model";
import { RskProcessReportUpdateSaveRequestDTO } from "./dto/rskProcessReportUpdateSaveRequestDTO.model";
import { RskProcessReportListResponseDTO } from "./dto/rskProcessReportListResponseDTO.model";
import { FmeProcessReportDeleteRequestDTO } from "./dto/fmeProcessReportDeleteRequestDTO.model";
import { FmeProcessReportUpdateSaveResponseDTO } from "./dto/fmeProcessReportUpdateSaveResponseDTO.model";
import { FmeProcessReportListResponseDTO } from "./dto/fmeProcessReportListResponseDTO.model";
import { SnProcReportTypeListDTO } from "./dto/snProcReportTypeListDTO.model";
import { SnProcReportTypeSaveUpdateDeleteRequestDTO } from "./dto/snProcReportTypeSaveUpdateDeleteRequestDTO.model";
import { ChProcessReportListResponseDTO } from "./dto/chProcessReportListResponseDTO.model";
import { ChProcessReportUpdateSaveResponseDTO } from "./dto/chProcessReportUpdateSaveResponseDTO.model";
import { ChProcessReportUpdateSaveRequestDTO } from "./dto/chProcessReportUpdateSaveRequestDTO.model";
import { ChProcessReportListRequestDTO } from "./dto/chProcessReportListRequestDTO.model";
import { ApqProcessReportTypeRelListRequestDTO } from "./dto/apqProcessReportTypeRelListRequestDTO.model";
import { ApqProcessReportTypeRelListResponseDTO } from "./dto/apqProcessReportTypeRelListResponseDTO.model";
import { ApqProcessReportTypeRelSaveUpdateRequestDTO } from "./dto/apqProcessReportTypeRelSaveUpdateRequestDTO.model";
import { ApqProcessReportTypeRelSaveUpdateResponseDTO } from "./dto/apqProcessReportTypeRelSaveUpdateResponseDTO.model";
import { ApqTypeTaskPlanTempRelUpdateSaveRequestDTO } from "./dto/apqTypeTaskPlanTempRelUpdateSaveRequestDTO.model";
import { ApqTypeTaskPlanTempRelUpdateSaveResponseDTO } from "./dto/apqTypeTaskPlanTempRelUpdateSaveResponseDTO.model";
import { CorrectiveActionRequestDTO } from './dto/correctiveActionRequestDTO.model';
import { CorrectiveActionResponseDTO } from './dto/correctiveActionResponseDTO.model';
import { CaListResponseDTO } from './dto/caListResponseDTO.model';
import { CaReverseRequestDTO } from './dto/caReverseRequestDTO.model';
import { CaProcessRequestDTO } from './dto/caProcessRequestDTO.model';
import { CaProcessResponseDTO } from './dto/caProcessResponseDTO.model';
import { caPwAdminResponseDTO } from './dto/caPwAdminResponseDTO.model';
import { CaTypesResponseDTO } from './dto/caTypesResponseDTO.model';
import { pwAdminRequestDTO } from './dto/pwAdminRequestDTO.model';
import { ApqApprovalCommentsAttachRequestDTO } from './dto/apqApprovalCommentsAttachRequestDTO.model';
import { ApqApprovalCommentsAttachResponseDTO } from './dto/apqApprovalCommentsAttachResponseDTO.model';
import { ApqApprovalsCreateOrUpdateRequestDTO } from './dto/apqApprovalsCreateOrUpdateRequestDTO.model';
import { ApqApprovalsCreateOrUpdateResponseDTO } from './dto/apqApprovalsCreateOrUpdateResponseDTO.model';
import { ApqApprovalsListRequestDTO } from './dto/apqApprovalsListRequestDTO.model';
import { ApqApprovalsListResponseDTO } from './dto/apqApprovalsListResponseDTO.model';
import { ApqApprovalsListSaveRequestDTO } from './dto/apqApprovalsListSaveRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from './dto/validateApprovedGrpRequestDTO.model';
import { ValidateApprovedGrpResponseDTO } from './dto/validateApprovedGrpResponseDTO.model';
import { ApqActionHistoryListResponseDTO } from './dto/apqActionHistoryListResponseDTO.model';
import { ApqActionHistoryListRequestDTO } from './dto/apqActionHistoryListRequestDTO.model';
import { ChPersonListRequestDTO } from './dto/chPersonListRequestDTO.model';
import { ChPersonListResp } from './dto/chPersonListResp.model';
import { ChApprovalGroupListRequestDTO } from './dto/chApprovalGroupListRequestDTO.model';
import { ChApprovalGroupListResp } from './dto/chApprovalGroupListResp.model';
import { GTaskPlanTemplateListResponseDTO } from './dto/gTaskPlanTemplateListResponseDTO.model';
import { GTaskPlanTemplateLowerListResponseDTO } from './dto/gTaskPlanTemplateLowerListResponseDTO.model';
import { GTaskPlanTemplateUpperRequestDTO } from './dto/gTaskPlanTemplateUpperRequestDTO.model';
import { GTaskPlanTemplateUpperResponseDTO } from './dto/gTaskPlanTemplateUpperResponseDTO.model';
import { GtMasterRequestDTO } from './dto/gtMasterRequestDTO.model';
import { GtMasterResponseDTO } from './dto/gtMasterResponseDTO.model';
import { StandardTextUpdateRequestDTO } from './dto/standardTextUpdateRequestDTO.model';
import { StandardTextUpdateResponseDTO } from './dto/standardTextUpdateResponseDTO.model';
import { SaveOrUpdateChLetterTypeRequestDTO } from './dto/saveOrUpdateChLetterTypeRequestDTO.model';
import { SaveOrUpdateChLetterTypeResponseDTO } from './dto/saveOrUpdateChLetterTypeResponseDTO.model';
import { GetLanguagePreferanceRequestDTO } from './dto/getLanguagePreferanceRequestDTO.model';
import { LanguageResponseDTO } from './dto/languageResponseDTO.model';
import { getLanguageRequestDTO } from './dto/getLanguageRequestDTO.model';
import { UpdateLanguagePropertiesRequestDTO } from './dto/updateLanguagePropertiesRequestDTO.model';
import { CaProcessReportListResponseDTO } from "./dto/caProcessReportListResponseDTO.model";
import { CaProcessReportUpdateSaveResponseDTO } from "./dto/caProcessReportUpdateSaveResponseDTO.model";
import { CaProcessReportUpdateSaveRequestDTO } from "./dto/caProcessReportUpdateSaveRequestDTO.model";
import { CaProcessReportRequestDTO } from "./dto/caProcessReportRequestDTO.model";
import { CaReportTypeRelRequestDTO } from "./dto/caReportTypeRelRequestDTO.model";
import { CaReportTypeRelResponseDTO } from "./dto/caReportTypeRelResponseDTO.model";
import { CaSubscriptionListRequestDTO } from "./dto/caSubscriptionListRequestDTO.model";
import { CaSubscriptionListResponseDTO } from "./dto/caSubscriptionListResponseDTO.model";
import { CaSubscriptionUpdateRequestDTO } from "./dto/caSubscriptionUpdateRequestDTO.model";
import { CaSubscriptionDeleteRequestDTO } from "./dto/caSubscriptionDeleteRequestDTO.model";
import { CaSubscriptionSaveRequestDTO } from "./dto/caSubscriptionSaveRequestDTO.model";
import { NcProcessReportTypeListResponseDTO } from "./dto/ncProcessReportTypeListResponseDTO.model";
import { NcProcessReportTypeRequestDTO } from "./dto/ncProcessReportTypeRequestDTO.model";
import { NcProcessReportTypeResponseDTO } from "./dto/ncProcessReportTypeResponseDTO.model";
import { SupplierSiteCodesRequestDTO } from './dto/supplierSiteCodesRequestDTO.model';
import { SupplierSiteCodesResponseDTO } from './dto/supplierSiteCodesResponseDTO.model';
import { GetCalRecordRequestDTO } from './dto/getCalRecordRequestDTO.model';
import { GetCalRecordResponseDTO } from './dto/getCalRecordResponseDTO.model';
import { CaTaskPlanCaCodeTemplateDeleteRequestDTO } from './dto/caTaskPlanCaCodeTemplateDeleteRequestDTO.model';
import { CaTaskPlanCaCodeTemplateSaveRequestDTO } from './dto/caTaskPlanCaCodeTemplateSaveRequestDTO.model';
import { CaTaskPlanTemplateNameDeleteRequestDTO } from './dto/caTaskPlanTemplateNameDeleteRequestDTO.model';
import { CaTaskPlanTemplateNameRequestDTO } from './dto/caTaskPlanTemplateNameRequestDTO.model';
import { CaTaskPlanTemplateNameResponseDTO } from './dto/caTaskPlanTemplateNameResponseDTO.model';
import { CaTemplateNameListRequestDTO } from './dto/caTemplateNameListRequestDTO.model';
import { CaTemplateNameListResponseDTO } from './dto/caTemplateNameListResponseDTO.model';
import { SaveCaTaskPlanTemplateUpperDTO } from './dto/saveCaTaskPlanTemplateUpperDTO.model';
import { NcReverseResponseDTO } from './dto/ncReverseResponseDTO.model';
import { NcReverseRequestDTO } from './dto/ncReverseRequestDTO.model';
import { NcSubscriptionListResponseDTO } from './dto/ncSubscriptionListResponseDTO.model';
import { NcSubscriptionListRequestDTO } from './dto/ncSubscriptionListRequestDTO.model';
import { NcSubscriptionUpdateRequestDTO } from './dto/ncSubscriptionUpdateRequestDTO.model';
import { NcSubscriptionSaveRequestDTO } from './dto/ncSubscriptionSaveRequestDTO.model';
import { NcSubscriptionDeleteRequestDTO } from './dto/ncSubscriptionDeleteRequestDTO.model';
import { NonconformanceDTO } from './dto/nonconformanceDTO.model';
import { NonconformanceGetRequestDTO } from './dto/nonconformanceGetRequestDTO.model';
import { NcKeyDataGetResponseDTO } from './dto/ncKeyDataGetResponseDTO.model';
import { NcKeyDataGetRequestDTO } from './dto/ncKeyDataGetRequestDTO.model';
import { NcKeyDataUpdateListRequestDTO } from './dto/ncKeyDataUpdateListRequestDTO.model';
import { CaCreateOrUpdateResponseDTO } from './dto/caCreateOrUpdateResponseDTO.model';
import { CaCreateOrUpdateRequestDTO } from './dto/caCreateOrUpdateRequestDTO.model';
import { CalineDListDTO } from './dto/calineDListDTO.model';
import { NclineDListDTO } from './dto/nclineDListDTO.model';
import { SaveLabelDataResponseDTO } from './dto/saveLabelDataResponseDTO.model';
import { SaveLabelDataRequestDTO } from './dto/saveLabelDataRequestDTO.model';
import { VendorContactDTO } from './dto/vendorContactDTO.model';
import { VendorContactInfoRequestDTO } from './dto/vendorContactInfoRequestDTO.model';
import { NcTaskPlanListDTO } from './dto/ncTaskPlanListDTO.model';
import { NcTaskPlanUpdateDTO } from './dto/ncTaskPlanUpdateDTO.model';
import { NonconformanceTaskLoadResponseDTO } from './dto/nonconformanceTaskLoadResponseDTO.model';
import { NonconformanceTaskLoadRequestDTO } from './dto/nonconformanceTaskLoadRequestDTO.model';
import { NcTaskPlanTemplatesDTO } from './dto/ncTaskPlanTemplatesDTO.model';
import { NcCreateAndUpdateRequestDTO } from './dto/ncCreateAndUpdateRequestDTO.model';
import { NcHoldOrReleaseRequestDTO } from './dto/ncHoldOrReleaseRequestDTO.model';
import { ReassignNcRequestDTO } from './dto/reassignNcRequestDTO.model';
import { ReassignNcResponseDTO } from './dto/reassignNcResponseDTO.model';
import { PartNumberRequestDTO } from './dto/partNumberRequestDTO.model';
import { PartNumberResponseDTO } from './dto/partNumberResponseDTO.model';
import { PartNumberValidationResponseDTO } from './dto/partNumberValidationResponseDTO.model';
import { ValidatePartRequestDTO } from './dto/validatePartRequestDTO.model';
import { WorkOrderResponseDTO } from './dto/workOrderResponseDTO.model';
import { WorkOrderRequestDTO } from './dto/workOrderRequestDTO.model';
import { WoSerialNumbersRequestDTO } from './dto/woSerialNumbersRequestDTO.model';
import { WoSerialNumbersResponseDTO } from './dto/woSerialNumbersResponseDTO.model';
import { GSerialAssignRecordsForWosResponse } from './dto/gSerialAssignRecordsForWosResponse.model';
import { GSerialAssignRecordsForWosRequest } from './dto/gSerialAssignRecordsForWosRequest.model';
import { SrCategoryListResponseDTO } from './dto/srCategoryListResponseDTO.model';
import { SrCategoryListRequestDTO } from './dto/srCategoryListRequestDTO.model';
import { GetNcMultipleReceiverResponseDTO } from './dto/getNcMultipleReceiverResponseDTO.model';
import { SaveMultipleReceiverForNcRequestDTO } from './dto/saveMultipleReceiverForNcRequestDTO.model';
import { GetReceiverTracebilityResponseDTO } from './dto/getReceiverTracebilityResponseDTO.model';
import { GetReceiverTracebilityRequestDTO } from './dto/getReceiverTracebilityRequestDTO.model';
import { SaveReceiverTracebilityForNcRequestDTO } from './dto/saveReceiverTracebilityForNcRequestDTO.model';
import { NcAssocWorkOrdersListResponseDTO } from './dto/ncAssocWorkOrdersListResponseDTO.model';
import { NcAssocWorkOrdersListRequestDTO } from './dto/ncAssocWorkOrdersListRequestDTO.model';
import { NcCustomDataGetRequestDTO } from './dto/ncCustomDataGetRequestDTO.model';
import { NcCustomDataGetResponseDTO } from './dto/ncCustomDataGetResponseDTO.model';
import { NcCustomDataSaveRequestDTO } from './dto/ncCustomDataSaveRequestDTO.model';
import { NcSerialMasterListResponseDTO } from './dto/ncSerialMasterListResponseDTO.model';
import { NcSerialCreateDTO } from './dto/ncSerialCreateDTO.model';
import { UpdateTraceSplitRequestDTO } from './dto/updateTraceSplitRequestDTO.model';
import { NcSerialDispListDTO } from './dto/ncSerialDispListDTO.model';
import { NCTypeTaskPLanTemplateRequestDTO } from './dto/nCTypeTaskPLanTemplateRequestDTO.model';
import { NCTypeTaskPLanTemplateResponseDTO } from './dto/nCTypeTaskPLanTemplateResponseDTO.model';
import { NcProcessToNextStatusRequestDTO } from './dto/ncProcessToNextStatusRequestDTO.model';
import { NcProcessToNextStatusResponseDTO } from './dto/ncProcessToNextStatusResponseDTO.model';
import { ApprovalGroupResponseDTO } from './dto/approvalGroupResponseDTO.model';
import { ApprovalGroupRequestDTO } from './dto/approvalGroupRequestDTO.model';
import { CheckModifyDTO } from './dto/checkModifyDTO.model';
import { NcLetterRequestDTO } from './dto/ncLetterRequestDTO.model';
import { NcClsLetterRequestDTO } from './dto/ncClsLetterRequestDTO.model';
import { NcClsLetterResponseDTO } from './dto/ncClsLetterResponseDTO.model';
import { SimpleCodeRequestDTO } from './dto/simpleCodeRequestDTO.model';
import { DefectCodeResponseDTO } from './dto/defectCodeResponseDTO.model';
import { DispositionCodeResponseDTO } from './dto/dispositionCodeResponseDTO.model';
import { NonconformanceDispositionManagerDTO } from './dto/nonconformanceDispositionManagerDTO.model';
import { NcDispositionManagerSaveRequestDto } from './dto/ncDispositionManagerSaveRequestDTO.model';
import { DispositionManagerRequestDTO } from './dto/dispositionManagerRequestDTO.model';
import { DispositionManagerResponseDTO } from './dto/dispositionManagerResponseDTO.model';
import { CorrectiveActionVerifyResponseDTO } from './dto/correctiveActionVerifyResponseDTO.model';
import { CorrectiveActionVerifyRequestDTO } from './dto/correctiveActionVerifyRequestDTO.model';
import { CaLinkedDocumentInsertRequestDTO } from './dto/caLinkedDocumentInsertRequestDTO.model';
import { GDefectCodeFromProcessCodeAndDefLocRequestDTO } from './dto/gDefectCodeFromProcessCodeAndDefLocRequestDTO.model';
import { GDefectCodesListDTO } from './dto/gDefectCodesListDTO.model';
import { NcSerialCreateListDTO } from './dto/ncSerialCreateListDTO.model';
import { NcSerialClsListDTO } from './dto/ncSerialClsListDTO.model';
import { ValidatePartNumberRequestDTO } from './dto/validatePartNumberRequestDTO.model';
import { ValidatePartNumberResponseDTO } from './dto/validatePartNumberResponseDTO.model';
import { ValidateCustomerPartRelationRequestDTO } from './dto/validateCustomerPartRelationRequestDTO.model';
import { ValidateCustomerPartRelationResponseDTO } from './dto/validateCustomerPartRelationResponseDTO.model';
import { ValidateSerialAllotmentResponseDTO } from './dto/validateSerialAllotmentResponseDTO.model';
import { NcCaCoLetterResponseDTO } from './dto/ncCaCoLetterResponseDTO.model';
import { NcCaCoLetterRequestDTO } from './dto/ncCaCoLetterRequestDTO.model';
import { NcPopup75ResponseDTO } from './dto/ncPopup75ResponseDTO.model';
import { NcPopup75DetailDataSaveResponseDTO } from './dto/ncPopup75DetailDataSaveResponseDTO.model';
import { NcPopup75DetailDataSaveRequestDTO } from './dto/ncPopup75DetailDataSaveRequestDTO.model';
import { NclineClsListDTO } from './dto/nclineClsListDTO.model';
import { StandardClosureRequestDTO } from './dto/standardClosureRequestDTO.model';
import { StandardClosureResponseDTO } from './dto/standardClosureResponseDTO.model';
import { NclineCListDTO } from './dto/nclineCListDTO.model';
import { NcApprovalsListRequestDTO } from './dto/ncApprovalsListRequestDTO.model';
import { NcApprovalsListResponseDTO } from './dto/ncApprovalsListResponseDTO.model';
import { NCApprovalCommentsResponseDTO } from './dto/nCApprovalCommentsResponseDTO.model';
import { NCApprovalCommentsRequestDTO } from './dto/nCApprovalCommentsRequestDTO.model';
import { NcSortApprovalRequestDTO } from './dto/ncSortApprovalRequestDTO.model';
import { NcActionHistoryResponseDTO } from './dto/ncActionHistoryResponseDTO.model';
import { NcActionHistoryRequestDTO } from './dto/ncActionHistoryRequestDTO.model';
import { dmPwAdminResponseDTO } from './dto/dmPwAdminResponseDTO.model';
import { DmTypeRequestDTO } from './dto/dmTypeRequestDTO.model';
import { DMTypeResponseDTO } from './dto/dMTypeResponseDTO.model';
import { DmTypeResponseDTO } from './dto/dmTypeResponseWithEditDTO.model';
import { GetWarehouseListRequestDTO } from './dto/getWarehouseListRequestDTO.model';
import { GetWarehouseListResponseDTO } from './dto/getWarehouseListResponseDTO.model';
import { SaveWarehouseRecordRequestDTO } from './dto/saveWarehouseRecordRequestDTO.model';
import { SaveWarehouseRecordResponseDTO } from './dto/saveWarehouseRecordResponseDTO.model';
import { NcTaskPlanTaskCodeTemplatelDeleteRequestDTO } from './dto/ncTaskPlanTaskCodeTemplatelDeleteRequestDTO.model';
import { NcTaskPlanTaskCodeTemplateSaveRequestDTO } from './dto/ncTaskPlanTaskCodeTemplateSaveRequestDTO.model';
import { NcTaskPlanTemplateNameDeleteRequestDTO } from './dto/ncTaskPlanTemplateNameDeleteRequestDTO.model';
import { NcTaskPlanTemplateNameRequestDTO } from './dto/ncTaskPlanTemplateNameRequestDTO.model';
import { NcTaskPlanTemplateNameResponseDTO } from './dto/ncTaskPlanTemplateNameResponseDTO.model';
import { SaveNcTaskPlanTemplateUpperDTO } from './dto/saveNcTaskPlanTemplateUpperDTO.model';
import { TemplateNameListResponseDTO } from './dto/templateNameListResponseDTO.model';
import { TemplateNameListRequestDTO } from './dto/templateNameListRequestDTO.model';
import { CaLetterUpdateSaveRequestDTO } from './dto/caLetterUpdateSaveRequestDTO.model';
import { CaLetterRequestDTO } from './dto/caLetterRequestDTO.model';
import { CaLetterListResponseDTO } from './dto/caLetterListResponseDTO.model';
import { CaLetterUpdateSaveResponseDTO } from './dto/caLetterUpdateSaveResponseDTO.model';
import { FmeTypesForReportResponseDTO } from './dto/fmeTypesForReportResponseDTO.model';
import { ncPwAdminResponseDTO } from './dto/ncPwAdminResponseDTO.model';
import { CaTypeHistListResponseDTO } from './dto/caTypeHistListResponseDTO.model';
import { CaTypeUpdateSaveRequestDTO } from './dto/caTypeUpdateSaveRequestDTO.model';
import { CaTypeUpdateSaveResponseDTO } from './dto/caTypeUpdateSaveResponseDTO.model';
import { GetNcTypeToNcProcessReportTypeResponseDTO } from './dto/getNcTypeToNcProcessReportTypeResponseDTO.model';
import { NonconformSplitTraceResponseDTO } from './dto/nonconformSplitTraceResponseDTO.model';
import { NonconformSplitTraceRequestDTO } from './dto/nonconformSplitTraceRequestDTO.model';
import { NonconformSplitLetterResponseDTO } from './dto/nonconformSplitLetterResponseDTO.model';
import { NonconformSplitLetterRequestDTO } from './dto/nonconformSplitLetterRequestDTO.model';
import { CaProcessCodeListRequestDTO } from './dto/caProcessCodeListRequestDTO.model';
import { NcTypeSaveRequestDTO } from './dto/ncTypeSaveRequestDTO.model';
import { NcTypeObjectResponseDTO } from './dto/ncTypeObjectResponseDTO.model';
import { GetNcProcessReportListResponseDTO } from './dto/getNcProcessReportListResponseDTO.model';
import { GetDispositionCodeListResponseDTO } from './dto/getDispositionCodeListResponseDTO.model';
import { BaseNonconformanceDTO } from './dto/baseNonconformanceDTO.model';
import { PurchasingDetailRequestDTO } from './dto/purchasingDetailRequestDTO.model';
import { PurchasingDetailResponseDTO } from './dto/purchasingDetailResponseDTO.model';
import { NcCostPopupRequestDTO } from './dto/ncCostPopupRequestDTO.model';
import { NcCostPopupResponseDTO } from './dto/ncCostPopupResponseDTO.model';
import { GetUpperLevelForUpdateFromNcRequestDTO } from './dto/getUpperLevelForUpdateFromNcRequestDTO.model';
import { UpperLevelConfigListResponseDTO } from './dto/upperLevelConfigListResponseDTO.model';
import { UpdateTraceableConfigurationFromNcRequestDTO } from './dto/updateTraceableConfigurationFromNcRequestDTO.model';
import { TraceableConfigurationUpdateLowerLevelResponseDTO } from './dto/traceableConfigurationUpdateLowerLevelResponseDTO.model';
import { SnPwAdminResponseDTO } from './dto/snPwAdminResponseDTO.model';
import { NcSQMListResponseDTO } from './dto/ncSQMListResponseDTO.model';
import { NcMultipleNcsnRequestDTO } from './dto/ncMultipleNcsnRequestDTO.model';
import { SupplierDefaultContactResponseDTO } from './dto/supplierDefaultContactResponseDTO.model';
import { SupplierDefaultContactRequestDTO } from './dto/supplierDefaultContactRequestDTO.model';
import { WorkOrderOperationResponseDTO } from './dto/workOrderOperationResponseDTO.model';
import { NcSerialCreateListResponseDTO } from './dto/ncSerialCreateListResponseDTO.model';
import { ValidateSerialNumbersResponseDTO } from './dto/validateSerialNumbersResponseDTO.model';
import { ValidateSerialNumbersRequestDTO } from './dto/validateSerialNumbersRequestDTO.model';
import { SerialNumberRangeResponseDTO } from './dto/serialNumberRangeResponseDTO.model';
import { SerialNumberRangeRequestDTO } from './dto/serialNumberRangeRequestDTO.model';
import { OperationCodeResponseDTO } from './dto/operationCodeResponseDTO.model';
import { OperationCodeRequestDTO } from './dto/operationCodeRequestDTO.model';
import { RICriteriaListResponseDTO } from './dto/rICriteriaListResponseDTO.model';
import { RIInspectSaveRequestDTO } from './dto/rIInspectSaveRequestDTO.model';
import { RITransactListRequestDTO } from './dto/rITransactListRequestDTO.model';
import { GDllFormsRequestDTO } from './dto/gDllFormsRequestDTO.model';
import { GDllFormsResponseDTO } from './dto/gDllFormsResponseDTO.model';
import { CaTypeApprGroupRelListResponseDTO } from './dto/caTypeApprGroupRelListResponseDTO.model';
import { CaTypeApprGroupRelUpdateSaveRequestDTO } from './dto/caTypeApprGroupRelUpdateSaveRequestDTO.model';
import { CaTypeApprGroupRelUpdateSaveResponseDTO } from './dto/caTypeApprGroupRelUpdateSaveResponseDTO.model';
import { CaTypeApprGroupRelRequestDTO } from './dto/caTypeApprGroupRelRequestDTO.model';
import { CaTypeCategoryCdRelListResponseDTO } from './dto/caTypeCategoryCdRelListResponseDTO.model';
import { CaTypeCategoryCdRelUpdateSaveRequestDTO } from './dto/caTypeCategoryCdRelUpdateSaveRequestDTO.model';
import { CaTypeCategoryCdRelUpdateSaveResponseDTO } from './dto/caTypeCategoryCdRelUpdateSaveResponseDTO.model';
import { CaTypeCategoryCdRelRequestDTO } from './dto/caTypeCategoryCdRelRequestDTO.model';
import { CaTypeCauseCdRelListResponseDTO } from './dto/caTypeCauseCdRelListResponseDTO.model';
import { CaTypeCauseCdRelUpdateSaveRequestDTO } from './dto/caTypeCauseCdRelUpdateSaveRequestDTO.model';
import { CaTypeCauseCdRelUpdateSaveResponseDTO } from './dto/caTypeCauseCdRelUpdateSaveResponseDTO.model';
import { CaTypeCauseCdRelRequestDTO } from './dto/caTypeCauseCdRelRequestDTO.model';
import { CaTypeCorrectCdRelListResponseDTO } from './dto/caTypeCorrectCdRelListResponseDTO.model';
import { CaTypeCorrectCdRelUpdateSaveRequestDTO } from './dto/caTypeCorrectCdRelUpdateSaveRequestDTO.model';
import { CaTypeCorrectCdRelUpdateSaveResponseDTO } from './dto/caTypeCorrectCdRelUpdateSaveResponseDTO.model';
import { CaTypeCorrectCdRelRequestDTO } from './dto/caTypeCorrectCdRelRequestDTO.model'
import { NclineListDTO } from './dto/nclineListDTO.model';
import { StandardDispRequestDTO } from './dto/standardDispRequestDTO.model';
import { StandardDispResponseDTO } from './dto/standardDispResponseDTO.model';
import { UpdateTraceableQtyRequestDTO } from './dto/updateTraceableQtyRequestDTO.model';
import { NcTraceableHistoryResponseDTO } from './dto/ncTraceableHistoryResponseDTO.model';
import { NcTraceableHistoryRequestDTO } from './dto/ncTraceableHistoryRequestDTO.model';
import { CollapsiblePanelStateSettingsDTO } from './dto/collapsiblePanelStateSettingsDTO.model';
import { GetCollapsibleStateRequestDTO } from './dto/getCollapsibleStateRequestDTO.model';
import { NcTypeHistoryListResponseDTO } from './dto/ncTypeHistoryListResponseDTO.model';
import { TcBOMDrilldownRequestDTO } from './dto/tcBOMDrilldownRequestDTO.model';
import { TcBOMLowerResponseDTO } from './dto/tcBOMLowerResponseDTO.model';
import { NcLetterAndLineRequestDTO } from './dto/ncLetterAndLineRequestDTO.model';
import { GetApprovalGroupByNcTypeListRequestDTO } from './dto/getApprovalGroupByNcTypeListRequestDTO.model';
import { CreateOrUpdateNcApprovalGroupRequestDTO } from './dto/createOrUpdateNcApprovalGroupRequestDTO.model';
import { GetTaskPlanTemplateListForNcTypeRequestDTO } from './dto/getTaskPlanTemplateListForNcTypeRequestDTO.model';
import { GetTaskPlanTemplateListForNcTypeResponseDTO } from './dto/getTaskPlanTemplateListForNcTypeResponseDTO.model';
import { UpdateTaskPlanTemplateListForNcTypeRequestDTO } from './dto/updateTaskPlanTemplateListForNcTypeRequestDTO.model';
import { NcTypeCaRelationRequestDTO } from './dto/ncTypeCaRelationRequestDTO.model';
import { NcTypeCaRelationResponseDTO } from './dto/ncTypeCaRelationResponseDTO.model';
import { UpdateNcTypeCaRelationRequestDTO } from './dto/updateNcTypeCaRelationRequestDTO.model';
import { CreateOrUpdateNcProcReportTypeRequestDTO } from './dto/createOrUpdateNcProcReportTypeRequestDTO.model';
import { GetNcTypeToCauseCodeListResponseDTO } from './dto/getNcTypeToCauseCodeListResponseDTO.model';
import { CreateUpdateDeleteNcTypeToCauseCodeRequestDTO } from './dto/createUpdateDeleteNcTypeToCauseCodeRequestDTO.model';
import { GetNcTypeToDefectCodeListResponseDTO } from './dto/getNcTypeToDefectCodeListResponseDTO.model';
import { CreateUpdateDeleteNcTypeToDefectCodeRequestDTO } from './dto/createUpdateDeleteNcTypeToDefectCodeRequestDTO.model';
import { GetNcTypeToDispCodeListResponseDTO } from './dto/getNcTypeToDispCodeListResponseDTO.model';
import { CreateUpdateDeleteNcTypeToDispCodeRequestDTO } from './dto/createUpdateDeleteNcTypeToDispCodeRequestDTO.model';
import { NonconformanceCleanupRequestDTO } from './dto/nonconformanceCleanupRequestDTO.model';
import { MassReassignCommNcCaRequestDTO } from './dto/massReassignCommNcCaRequestDTO.model';
import { MassReassCommNcCaReesponseDTO } from './dto/massReassCommNcCaReesponseDTO.model';
import { MassRecordLockRequestDTO } from './dto/massRecordLockRequestDTO.model';
import { ChCustomDataGetResponseDTO } from './dto/chCustomDataGetResponseDTO.model';
import { ChCustomDataGetRequestDTO } from './dto/chCustomDataGetRequestDTO.model';
import { CreateMultiNcDTO } from './dto/createMultiNcDTO.model';
import { ProcessCodeListDTO } from './dto/processCodeListDTO.model';
import { NcWorkflowHoldStatusRequestDTO } from './dto/ncWorkflowHoldStatusRequestDTO.model';
import { NcWorkflowHoldStatusResponseDTO } from './dto/ncWorkflowHoldStatusResponseDTO.model';
import { CaTypeDefectLocRelListResponseDTO } from './dto/caTypeDefectLocRelListResponseDTO.model';
import { CaTypeDefectLocRelUpdateSaveRequestDTO } from './dto/caTypeDefectLocRelUpdateSaveRequestDTO.model';
import { CaTypeDefectLocRelUpdateSaveResponseDTO } from './dto/caTypeDefectLocRelUpdateSaveResponseDTO.model';
import { CaTypeDefectLocRelRequestDTO } from './dto/caTypeDefectLocRelRequestDTO.model';
import { RepairOrderUpdateRequestDTO } from './dto/repairOrderUpdateRequestDTO.model';
import { RepairOrderUpdateResponseDTO } from './dto/repairOrderUpdateResponseDTO.model';
import { RepairOrderListRequestDTO } from './dto/repairOrderListRequestDTO.model';
import { RepairOrderListResponseDTO } from './dto/repairOrderListResponseDTO.model';
import { RepairOrderCloseCheckRequestDTO } from './dto/repairOrderCloseCheckRequestDTO.model';
import { RepairOrderCloseCheckResponseDTO } from './dto/repairOrderCloseCheckResponseDTO.model';
import { WorkOrderRepairNumListRequestDTO } from './dto/workOrderRepairNumListRequestDTO.model';
import { WorkOrderRepairNumListResponseDTO } from './dto/workOrderRepairNumListResponseDTO.model';
import { NcTypesForReportResponseDTO } from './dto/ncTypesForReportResponseDTO.model';
import { RiRecordResponseDTO } from './dto/riRecordResponseDTO.model';
import { RiRecordRequestDTO } from './dto/riRecordRequestDTO.model';
import { RskTypesForReportResponseDTO } from './dto/rskTypesForReportResponseDTO.model';
import { ApqTypesForReportResponseDTO } from "./dto/apqTypesForReportResponseDTO.model";
import { CmTypesForReportResponseDTO } from "./dto/cmTypesForReportResponseDTO.model";
import { CmChangeInfoForReportResponseDTO } from "./dto/cmChangeInfoForReportResponseDTO.model";
import { EventListResponseDTO } from './dto/eventListResponseDTO.model';
import { EventListRequestDTO } from './dto/eventListRequestDTO.model';
import { GDepartmentsListResponseDTO } from './dto/gDepartmentsListResponseDTO.model';
import { GDepartmentsRequestDTO } from './dto/gDepartmentsRequestDTO.model';
import { GDepartmentToAprovalRequestDTO } from './dto/gDepartmentToAprovalRequestDTO.model';
import { GetDerpartmentToApprovalRelationResponseDTO } from './dto/getDerpartmentToApprovalRelationResponseDTO.model';
import { UpdateDerpartmentToApprovalRelationRequestDTO } from './dto/updateDerpartmentToApprovalRelationRequestDTO.model';
import { CaTypeFactoryCdRelListResponseDTO } from './dto/caTypeFactoryCdRelListResponseDTO.model';
import { CaTypeFactoryCdRelUpdateSaveRequestDTO } from './dto/caTypeFactoryCdRelUpdateSaveRequestDTO.model';
import { CaTypeFactoryCdRelUpdateSaveResponseDTO } from './dto/caTypeFactoryCdRelUpdateSaveResponseDTO.model';
import { CaTypeFactoryCdRelRequestDTO } from './dto/caTypeFactoryCdRelRequestDTO.model';
import { CaTypeProcessCdRelListResponseDTO } from './dto/caTypeProcessCdRelListResponseDTO.model';
import { CaTypeProcessCdRelUpdateSaveRequestDTO } from './dto/caTypeProcessCdRelUpdateSaveRequestDTO.model';
import { CaTypeProcessCdRelUpdateSaveResponseDTO } from './dto/caTypeProcessCdRelUpdateSaveResponseDTO.model';
import { CaTypeProcessCdRelRequestDTO } from './dto/caTypeProcessCdRelRequestDTO.model';
import { TmCourseTemplateResponseDTO } from './dto/tmCourseTemplateResponseDTO.model';
import { TmParametersRequestDTO } from './dto/tmParametersRequestDTO.model';
import { TmParametersResponseDTO } from './dto/tmParametersResponseDTO.model';
import { TmCourseTemplateSaveUpdateRequestDTO } from './dto/tmCourseTemplateSaveUpdateRequestDTO.model';
import { TmCourseTemplateSaveUpdateResponseDTO } from './dto/tmCourseTemplateSaveUpdateResponseDTO.model';
import { GetInventoryRecordForTransactionOutRequestDTO } from './dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { GetInventoryRecordForTransactionOutResponseDTO } from './dto/getInventoryRecordForTransactionOutResponseDTO.model';
import { GetPnByTcmInventoryResponseDTO } from './dto/getPnByTcmInventoryResponseDTO.model';
import { TcmInventoryBaseReqDTO } from './dto/tcmInventoryBaseReqDTO.model';
import { TcmTransactionSnListResponseDTO } from './dto/tcmTransactionSnListResponseDTO.model';
import { AvailableMaterialResponseDTO } from './dto/availableMaterialResponseDTO.model';
import { ImSetupResponseDTO } from './dto/imSetupResponseDTO.model';
import { TcmFilteredWorkOrderBomRequestDTO } from './dto/tcmFilteredWorkOrderBomRequestDTO.model';
import { TcmFilteredWorkOrderBomResponseDTO } from './dto/tcmFilteredWorkOrderBomResponseDTO.model';
import { CaTypeStdLnRelListResponseDTO } from './dto/caTypeStdLnRelListResponseDTO.model';
import { CaTypeStdLnRelUpdateSaveRequestDTO } from './dto/caTypeStdLnRelUpdateSaveRequestDTO.model';
import { CaTypeStdLnRelUpdateSaveResponseDTO } from './dto/caTypeStdLnRelUpdateSaveResponseDTO.model';
import { CaTypeStdLnRelRequestDTO } from './dto/caTypeStdLnRelRequestDTO.model';
import { CaTypeTaskPlanTempRelRequestDTO } from './dto/caTypeTaskPlanTempRelRequestDTO.model';
import { CaTypeTaskPlanTempRelUpdateSaveResponseDTO } from './dto/caTypeTaskPlanTempRelUpdateSaveResponseDTO.model';
import { CaTypeTaskPlanTempRelUpdateSaveRequestDTO } from './dto/caTypeTaskPlanTempRelUpdateSaveRequestDTO.model';
import { CaTypeTaskPlanTempRelListResponseDTO } from './dto/caTypeTaskPlanTempRelListResponseDTO.model';
import { IpProcessToCommonCriteriaRequestDTO } from './dto/ipProcessToCommonCriteriaRequestDTO.model';
import { IpProcessToCommonCriteriaListResponseDTO } from './dto/ipProcessToCommonCriteriaListResponseDTO.model';
import { IpProcessToCommonCriteriaResponseDTO } from './dto/ipProcessToCommonCriteriaResponseDTO.model';
import { IpProcessToCommonCriteriaListRequestDTO } from './dto/ipProcessToCommonCriteriaListRequestDTO.model';
import { SkillLevelOverrideDTO } from './dto/skillLevelOverrideDTO.model';
import { SupplierCommunicationDuplicateCheckRequestDTO } from "./dto/supplierCommunicationDuplicateCheckRequestDTO.model";
import { SupplierCommunicationSaveResponseDTO } from "./dto/supplierCommunicationSaveResponseDTO.model";
import { SupplierCommunicationSaveRequestDTO } from "./dto/supplierCommunicationSaveRequestDTO.model";
import { SupplierCommunicationResponseDTO } from './dto/supplierCommunicationResponseDTO.model';
import { SupplierCommunicationDetailRequestDTO } from "./dto/supplierCommunicationDetailRequestDTO.model";
import { SupplierCommunicationDetailResponseDTO } from "./dto/supplierCommunicationDetailResponseDTO.model";
import { IpCommodityToCommonCritRequestDTO } from './dto/ipCommodityToCommonCritRequestDTO.model';
import { IpCommodityToCommonCritListRequestDTO } from './dto/ipCommodityToCommonCritListRequestDTO.model';
import { IpCommodityCodeToCommonCriteriaResponseListDTO } from './dto/ipCommodityCodeToCommonCriteriaResponseListDTO.model';
import { QueryIpCommonCriteriaRequestDTO } from './dto/queryIpCommonCriteriaRequestDTO.model';
import { SaveIpCommonCriteriaRequestDTO } from './dto/saveIpCommonCriteriaRequestDTO.model';
import { IPSetupResponseDTO } from './dto/iPSetupResponseDTO.model';
import { IpCommonCriteriaBaseRequestDTO } from './dto/ipCommonCriteriaBaseRequestDTO.model';
import { IpCriteriaReqToolListRequestDTO } from './dto/ipCriteriaReqToolListRequestDTO.model';
import { IpCriteriaReqToolListResponseDTO } from './dto/ipCriteriaReqToolListResponseDTO.model';
import { DefaultListsForCriteriaRequestDTO } from './dto/defaultListsForCriteriaRequestDTO.model';
import { IpCriteriaDetailDropDownInfoResponseDTO } from './dto/ipCriteriaDetailDropDownInfoResponseDTO.model';
import { GetIpCommonCriteriaHistAuditTrailResponseDTO } from './dto/getIpCommonCriteriaHistAuditTrailResponseDTO.model';
import { ValidatePermissionToDeleteRequestDTO } from './dto/validatePermissionToDeleteRequestDTO.model';
import { ValidatePermissionToDeleteResponseDTO } from './dto/validatePermissionToDeleteResponseDTO.model';
import { IpGetDefaultCritResponseDTO } from './dto/ipGetDefaultCritResponseDTO.model';
import { IpUpdateDefaultCritRequestDTO } from './dto/ipUpdateDefaultCritRequestDTO.model';
import { IpSetupListResponseDTO } from './dto/ipSetupListResponseDTO.model';
import { IpSetupUpdateRequestDTO } from './dto/ipSetupUpdateRequestDTO.model';
import { ExportLicenseAuditTrailListResponseDTO } from './dto/exportLicenseAuditTrailListResponseDTO.model';
import { ExportLicenseGetRequestDTO } from './dto/exportLicenseGetRequestDTO.model';
import { ExportLicenseGetResponseDTO } from './dto/exportLicenseGetResponseDTO.model';
import { ExportLicenseListDTO } from './dto/exportLicenseListDTO.model';
import { ExportLicenseQueryRequestDTO } from './dto/exportLicenseQueryRequestDTO.model';
import { ExportLicenseUpdateRequestDTO } from './dto/exportLicenseUpdateRequestDTO.model';
import { ExportLicenseUpdateResponseDTO } from './dto/exportLicenseUpdateResponseDTO.model';
import { SnBomLowerRequestDTO } from './dto/snBomLowerRequestDTO.model';
import { SnBOMResponseListDTO } from './dto/snBOMResponseListDTO.model';
import { TcBOMUpperRequestDTO } from './dto/tcBOMUpperRequestDTO.model';
import { TcBOMUpperResponseDTO } from './dto/tcBOMUpperResponseDTO.model';
import { AgentsInfoRequestDTO } from './dto/agentsInfoRequestDTO.model';
import { AgentInfoListResponseDTO } from './dto/agentInfoListResponseDTO.model';
import { UpdateAgentStatusViewRequestDTO } from './dto/updateAgentStatusViewRequestDTO.model';
import { UpdateAgentStatusViewResponseDTO } from './dto/updateAgentStatusViewResponseDTO.model';
import { AgentProcessRequestDTO } from './dto/agentProcessRequestDTO.model';
import { ChangeAgentStatusRequestDTO } from './dto/changeAgentStatusRequestDTO.model';
import { AgentServersResponseDTO } from './dto/agentServersResponseDTO.model';
import { LoginIdDetailListDTO } from './dto/loginIdDetailListDTO.model';
import { GtCommToCritRequestDTO } from './dto/gtCommToCritRequestDTO.model';
import { GtCommToCritResponseListDTO } from './dto/gtCommToCritResponseListDTO.model';
import { GtCommToCritRequestListDTO } from './dto/gtCommToCritRequestListDTO.model';
import { ConditionalFormatListRequestDTO } from './dto/conditionalFormatListRequestDTO.model';
import { ConditionalFormatListResultDTO } from './dto/conditionalFormatListResultDTO.model';
import { ConditionalFormatSetupResultDTO } from './dto/conditionalFormatSetupResultDTO.model';
import { ConditionalFormatDeleteRequestDTO } from './dto/conditionalFormatDeleteRequestDTO.model';
import { ConditionalFormatSaveRequestDTO } from './dto/conditionalFormatSaveRequestDTO.model';
import { RiPartGrpToCommonCritListResponseDTO } from "./dto/RiPartGrpToCommonCritListResponseDTO.model";
import { RiPartGrpToCritSaveOrUpdateRequestDTO } from "./dto/RiPartGrpToCritSaveOrUpdateRequestDTO.model";
import { RiPartGrpToCommonCritListRequestDTO } from "./dto/RiPartGrpToCommonCritListRequestDTO.model";
import { SkillRelationListByPersonnelCommonRequestDTO } from './dto/skillRelationListByPersonnelCommonRequestDTO.model';
import { SkillRelationRecordsListResponseDTO } from './dto/skillRelationRecordsListResponseDTO.model';
import { TmPersonnelMasterSaveUpdateDTO } from './dto/tmPersonnelMasterSaveUpdateDTO.model';
import { TmPersonnelMasterAuditRequestDTO } from './dto/tmPersonnelMasterAuditRequestDTO.model';
import { TmPersonnelMasterAuditResponseDTO } from './dto/tmPersonnelMasterAuditResponseDTO.model';
import { TmPersonnelJobListDTO } from './dto/tmPersonnelJobListDTO.model';
import { TmPersonnelMasterQueryListResponseDTO } from './dto/tmPersonnelMasterQueryListResponseDTO.model';
import { TmPersonnelMasterQueryListRequestDTO } from './dto/tmPersonnelMasterQueryListRequestDTO.model';
import { GetRiClauseToCommonCritListRequestDTO } from './dto/getRiClauseToCommonCritListRequestDTO.model';
import { GetRiClauseToCommonCritListResponseDTO } from './dto/getRiClauseToCommonCritListResponseDTO.model';
import { RiClauseToCritSaveOrUpdateRequestDTO } from './dto/riClauseToCritSaveOrUpdateRequestDTO.model';
import { GetRiCommodityToCommonCritListRequestDTO } from './dto/getRiCommodityToCommonCritListRequestDTO.model';
import { GetRiCommodityToCommonCritListResponseDTO } from './dto/getRiCommodityToCommonCritListResponseDTO.model';
import { RiCommodityToCritSaveOrUpdateRequestDTO } from './dto/riCommodityToCritSaveOrUpdateRequestDTO.model';
import { CriteriaDetailDropDownInfoResponseDTO } from './dto/criteriaDetailDropDownInfoResponseDTO.model';
import { GetAQLListRequestDTO } from './dto/getAQLListRequestDTO.model';
import { GetAQLListResponseDTO } from './dto/getAQLListResponseDTO.model';
import { RiSpecCriteriaListResponseDTO } from './dto/riSpecCriteriaListResponseDTO.model';
import { RiSpecificCriteriaHistoryRequestDTO } from './dto/riSpecificCriteriaHistoryRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from './dto/businessUnitOnlyRequestDTO.model';
import { RiSetupResponseDTO } from './dto/riSetupResponseDTO.model';
import { GetDefaultCritRequestDTO } from './dto/getDefaultCritRequestDTO.model';
import { RiGetDefaultCritResponseDTO } from './dto/riGetDefaultCritResponseDTO.model';
import { RiUpdateDefaultCritRequestDTO } from './dto/riUpdateDefaultCritRequestDTO.model';
import { FactoryDispositionCommentDataResponseDTO } from './dto/factoryDispositionCommentDataResponseDTO.model';
import { FactoryDispositionCommentRelSaveRequestDTO } from './dto/factoryDispositionCommentRelSaveRequestDTO.model';
import { FactoryDispCommentlRelDeleteRequestDTO } from './dto/factoryDispCommentlRelDeleteRequestDTO.model';
import { SFEClockStateForMultipleStepRequestDTO } from './dto/sFEClockStateForMultipleStepRequestDTO.model';
import { SFEClockStateForMultipleStepResponseDTO } from './dto/sFEClockStateForMultipleStepResponseDTO.model';
import { SaveMultipleDataClockOnClockOffRequestDTO } from './dto/saveMultipleDataClockOnClockOffRequestDTO.model';
import { SfeMultipleClockOnOffResponseDTO } from './dto/sfeMultipleClockOnOffResponseDTO.model';
import { IpTypeSaveDeleteRequestDTO } from './dto/ipTypeSaveDeleteRequestDTO.model';
import { IpTypeBaseRequestDTO } from './dto/ipTypeBaseRequestDTO.model';
import { InspectTypeListResponseDTO } from './dto/inspectTypeListResponseDTO.model';
import { OperationStatusListRequestDTO } from './dto/operationStatusListRequestDTO.model';
import { OperationStatusListResponseDTO } from './dto/operationStatusListResponseDTO.model';
import { InspSkillLevelQueryRequestDTO } from './dto/inspSkillLevelQueryRequestDTO.model';
import { TmSkillLevelSaveUpdateDeleteRequestDTO } from './dto/tmSkillLevelSaveUpdateDeleteRequestDTO.model';
import { SkillLevelHistoryResponseDTO } from './dto/skillLevelHistoryResponseDTO.model';
import { GetSkillTrainingGridDataResponseDTO } from './dto/getSkillTrainingGridDataResponseDTO.model';
import { GtToolNumRequestDTO } from './dto/gtToolNumRequestDTO.model';
import { ValidateResponseDTO } from './dto/validateResponseDTO.model';
import { SaveTcmTransactionInRecordRequestDTO } from './dto/saveTcmTransactionInRecordRequestDTO.model';
import { GetInventoryRecordListForTransactionRequestDTO } from './dto/getInventoryRecordListForTransactionRequestDTO.model';
import { GetInventoryRecordListForTransactionResponseDTO } from './dto/getInventoryRecordListForTransactionResponseDTO.model';
import { StockRoomValidationRequestDTO } from './dto/stockRoomValidationRequestDTO.model';
import { SplitInventoryItemTransactionInRequestDTO } from './dto/splitInventoryItemTransactionInRequestDTO.model';
import { GtAssetToStockRoomDTO } from './dto/gtAssetToStockRoomDTO.model';
import { GtAssetToStockRoomSaveUpdateDeleteRequestDTO } from './dto/gtAssetToStockRoomSaveUpdateDeleteRequestDTO.model';
import { OperationCodeQueryRequestDTO } from "./dto/operationCodeQueryRequestDTO.model";
import { OperationCodeQueryResponseDTO } from "./dto/operationCodeQueryResponseDTO.model";
import { OperationToCommonCriteriaRequestDTO } from "./dto/OperationToCommonCriteriaRequestDTO.model";
import { OperationToCommonCriteriaListRequestDTO } from "./dto/OperationToCommonCriteriaListRequestDTO.model";
import { OperationCodeToCommonCriteriaResponseListDTO } from "./dto/OperationCodeToCommonCriteriaResponseListDTO.model";
import { PopupSetupResponseDTO } from './dto/popupSetupResponseDTO.model';
import { PopupSetupDataSaveRequestDTO } from './dto/popupSetupDataSaveRequestDTO.model';
import { SaveMotdDTO } from './dto/saveMotdDTO.model';
import { MotdQueryRequestDTO } from './dto/motdQueryRequestDTO.model';
import { MotdQueryResponseDTO } from './dto/motdQueryResponseDTO.model';
import { AmPwadminDTO } from './dto/amPwadminDTO.model';
import { ApqPwAdminResponseDTO } from './dto/apqPwAdminResponseDTO.model';
import { ChPwadminResponseDTO } from './dto/chPwadminResponseDTO.model';
import { RiPwadminResponseDTO } from './dto/riPwadminResponseDTO.model';
import { RskPwAdminResponseDTO } from './dto/rskPwAdminResponseDTO.model';
import { sfePwAdminResponseDTO } from './dto/sfePwAdminResponseDTO.model';
import { SpcPwAdminResponseDTO } from './dto/spcPwAdminResponseDTO.model';
import { SrPwAdminResponseDTO } from './dto/srPwAdminResponseDTO.model';
import { GtAllPwadminReqDTO } from './dto/gtAllPwadminReqDTO.model';
import { GtAllPwadminRespDTO } from './dto/gtAllPwadminRespDTO.model';
import { MotdLastReadRequestDTO } from './dto/motdLastReadRequestDTO.model';
import { MotdLastReadResponseDTO } from './dto/motdLastReadResponseDTO.model';
import { InvAndInStatusResponseDTO } from './dto/invAndInStatusResponseDTO.model';
import { ModuleSetupRequestDTO } from './dto/moduleSetupRequestDTO.model';
import { RIIdentificationRecordDTO } from './dto/rIIdentificationRecordDTO.model';
import { TCMInventoryDeleteOrReactivateRequestDTO } from './dto/tCMInventoryDeleteOrReactivateRequestDTO.model';
import { TCMInventorySaveOrUpdateRequestDTO } from './dto/tCMInventorySaveOrUpdateRequestDTO.model';
import { TCMInventorySaveOrUpdateResponseDTO } from './dto/tCMInventorySaveOrUpdateResponseDTO.model';
import { TcmReQualificationResponseDTO } from './dto/tcmReQualificationResponseDTO.model';
import { TcmRequalificationRequestDTO } from './dto/tcmRequalificationRequestDTO.model';
import { TCMInventoryListResponseDTO } from './dto/tCMInventoryListResponseDTO.model';
import { TCMInventoryGetMaxContainerDTO } from './dto/tCMInventoryGetMaxContainerDTO.model';
import { RIIdentificationRequestDTO } from './dto/rIIdentificationRequestDTO.model';
import { TcmPwAdminResponseDTO } from './dto/tcmPwAdminResponseDTO.model';
import { ViewAllocationQueryResponseDTO } from './dto/viewAllocationQueryResponseDTO.model';
import { ViewTransactionQueryResponseDTO } from './dto/viewTransactionQueryResponseDTO.model';
import { MaterialExpirSupOverrideRequestDTO } from './dto/materialExpirSupOverrideRequestDTO.model';
import { MaterialExpirSupOverrideResponseListDTO } from './dto/materialExpirSupOverrideResponseListDTO.model';
import { TCMWORelationsRequestDTO } from './dto/tCMWORelationsRequestDTO.model';
import { TCMWORelationsResponseDTO } from './dto/tCMWORelationsResponseDTO.model';
import { TCMWOPatchRelationsRequestDTO } from './dto/tCMWOPatchRelationsRequestDTO.model';
import { TCMWOPatchRelationsResponseDTO } from './dto/tCMWOPatchRelationsResponseDTO.model';
import { TCMWOValidateResponseDTO } from './dto/tCMWOValidateResponseDTO.model';
import { TCMWOValidateRequestDTO } from './dto/tCMWOValidateRequestDTO.model';
import { AssetRepairRequestDTO } from './dto/assetRepairRequestDTO.model';
import { AssetRepairResponseListDTO } from './dto/assetRepairResponseListDTO.model';
import { GtTypeRespDTO } from './dto/gtTypeRespDTO.model';
import { GtTypeGetRequestDTO } from './dto/gtTypeGetRequestDTO.model';
import { WorkOrderQueryRequestDTO } from './dto/workOrderQueryRequestDTO.model';
import { WorkOrderTravellerValidationResponseDTO } from './dto/workOrderTravellerValidationResponseDTO.model';
import { GetSampleMethodToSampleSizeListRequestDTO } from './dto/getSampleMethodToSampleSizeListRequestDTO.model';
import { GetSampleMethodToSampleSizeListResponseDTO } from './dto/getSampleMethodToSampleSizeListResponseDTO.model';
import { SampleMethodToSampleSizeSaveOrUpdateRequestDTO } from './dto/sampleMethodToSampleSizeSaveOrUpdateRequestDTO.model';
import { IpSkipLotAuditTrailRequestDTO } from './dto/ipSkipLotAuditTrailRequestDTO.model';
import { IpSkipLotAuditTrailResponseDTO } from './dto/ipSkipLotAuditTrailResponseDTO.model';
import { IpSkipLotListRequestDTO } from './dto/ipSkipLotListRequestDTO.model';
import { IpSkipLotListResponseDTO } from './dto/ipSkipLotListResponseDTO.model';
import { IpSkipLotSaveUpdateRequestResponseDTO } from './dto/ipSkipLotSaveUpdateRequestResponseDTO.model';
import { InternalCustSerialNumRelQueryRequestDTO } from "./dto/internalCustSerialNumRelQueryRequestDTO.model";
import { InternalCustSerialNumRelQueryResultListResponseDTO } from "./dto/internalCustSerialNumRelQueryResultListResponseDTO.model";
import { GetTraceStatusInternCustSnRelHistRequestDTO } from "./dto/getTraceStatusInternCustSnRelHistRequestDTO.model";
import { GetTraceStatusInternCustSnRelHistResponseDTO } from "./dto/getTraceStatusInternCustSnRelHistResponseDTO.model";
import { InternalCustSerialNumRelUpdateRequestDTO } from "./dto/internalCustSerialNumRelUpdateRequestDTO.model";
import { InternalCustSerialNumRelUpdateResponseDTO } from "./dto/internalCustSerialNumRelUpdateResponseDTO.model";
import { PartGroupToCommonCriteriaRequestDTO } from './dto/partGroupToCommonCriteriaRequestDTO.model';
import { PartGroupToCommonCriteriaListRequestDTO } from './dto/partGroupToCommonCriteriaListRequestDTO.model';
import { PartGroupToCommonCriteriaListResponseDTO } from './dto/partGroupToCommonCriteriaListResponseDTO.model';
import { PartGroupToCommonCriteriaResponseDTO } from './dto/partGroupToCommonCriteriaResponseDTO.model';
import { SiPwAdminResponseDTO } from './dto/siPwAdminResponseDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from './dto/riMasterSaveUpdateDeleteRequestDTO.model';
import { RiMasterQueryRequestDTO } from './dto/riMasterQueryRequestDTO.model';
import { RiMasterQueryResultDTO } from './dto/riMasterQueryResultDTO.model';
import { RiMasterMassUpdateRequestDTO } from './dto/riMasterMassUpdateRequestDTO.model';
import { RiFirstRcptSkipLotSampleListRequestDTO } from './dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { RiSkipLotHistoryListResponseDTO } from './dto/riSkipLotHistoryListResponseDTO.model';
import { RiFirstReceiptHistoryListResponseDTO } from './dto/riFirstReceiptHistoryListResponseDTO.model';
import { RiSampleLevelListRequestDTO } from './dto/riSampleLevelListRequestDTO.model';
import { RiSampleLevelListResponseDTO } from './dto/riSampleLevelListResponseDTO.model';
import { GetGAutoLevelListResponseDTO } from './dto/getGAutoLevelListResponseDTO.model';
import { RiSampleLevelSaveUpdateRequestDTO } from './dto/riSampleLevelSaveUpdateRequestDTO.model';
import { GtProgramToLoginRequestDTO } from './dto/gtProgramToLoginRequestDTO.model';
import { GtProgramToLoginRequestListDTO } from './dto/gtProgramToLoginRequestListDTO.model';
import { GtProgramToLoginResponseListDTO } from './dto/gtProgramToLoginResponseListDTO.model';
import { TcBOMRequestDTO } from './dto/tcBOMRequestDTO.model';
import { TcBOMUpdateRequestDTO } from './dto/tcBOMUpdateRequestDTO.model';
import { TcBOMResponseDTO } from './dto/tcBOMResponseDTO.model';
import { TcBOMUpperQueryRequestDTO } from './dto/tcBOMUpperQueryRequestDTO.model';
import { IpMasterRelationQueryDTO } from './dto/ipMasterRelationQueryDTO.model';
import { IpMasterRelationQueryResultDTO } from './dto/ipMasterRelationQueryResultDTO.model';
import { IpSampLevelSaveUpdateRequestDTO } from './dto/ipSampLevelSaveUpdateRequestDTO.model';
import { IpPwAdminResponseDTO } from './dto/ipPwAdminResponseDTO.model';
import { IpSampleLevelListResponseDTO } from './dto/ipSampleLevelListResponseDTO.model';
import { IpSampLevelQueryRequestDTO } from './dto/ipSampLevelQueryRequestDTO.model';
import { IpSampLevelQueryResponseDTO } from './dto/ipSampLevelQueryResponseDTO.model';
import { TmSetupUpdateRequestDTO } from './dto/tmSetupUpdateRequestDTO.model';
import { TmParametersListRequestDTO } from './dto/tmParametersListRequestDTO.model';
import { TmParametersListResponseDTO } from './dto/tmParametersListResponseDTO.model';
import { TCMInventoryMassUpdateRequestDTO } from './dto/tCMInventoryMassUpdateRequestDTO.model';
import { TCMInventoryMassUpdateResponseDTO } from './dto/tCMInventoryMassUpdateResponseDTO.model';
import { TCMInventoryPartDataDTO } from './dto/tCMInventoryPartDataDTO.model';
import { TCMInventoryPoValidationDTO } from './dto/tCMInventoryPoValidationDTO.model';
import { TCMInventoryValidatePoResponseDTO } from './dto/tCMInventoryValidatePoResponseDTO.model';
import { ToolNumLookUpRequestDTO } from './dto/toolNumLookUpRequestDTO.model';
import { TCMInventoryPartResponseDTO } from './dto/TCMInventoryPartResponseDTO.model';
import { ImSetupListResponseDTO } from "./dto/imSetupListResponseDTO.model";
import { SaveImSetupRequestDTO } from "./dto/saveImSetupRequestDTO.model";
import { TcmExcludedLocationCodeRequestDTO } from "./dto/tcmExcludedLocationCodeRequestDTO.model";
import { TcmExcludedLocationCodeResponseDTO } from "./dto/tcmExcludedLocationCodeResponseDTO.model";
import { SpcSetupSaveResponseDTO } from "./dto/spcSetupSaveResponseDTO.model";
import { SpcSetupSaveRequestDTO } from "./dto/spcSetupSaveRequestDTO.model";
import { SaveOrUpdateSrLetterDistributionRequestDTO } from './dto/saveOrUpdateSrLetterDistributionRequestDTO.model';
import { SaveOrUpdateSrLetterDistributionResponseDTO } from './dto/saveOrUpdateSrLetterDistributionResponseDTO.model';
import { SrLetterDistributionListRequestDTO } from './dto/srLetterDistributionListRequestDTO.model';
import { SrLetterDistributionListResponseDTO } from './dto/srLetterDistributionListResponseDTO.model';
import { SupplierLetterDistributionRequestDTO } from './dto/supplierLetterDistributionRequestDTO.model';
import { SupplierAddressResponseDTO } from './dto/supplierAddressResponseDTO.model';
import { AmType } from './domain/amType.model';
import { AmCustomDataGetRequestDTO } from './dto/amCustomDataGetRequestDTO.model';
import { AmCustomDataGetResponseDTO } from './dto/amCustomDataGetResponseDTO.model';
import { AmCustomDataSaveRequestDTO } from './dto/amCustomDataSaveRequestDTO.model';
import { AmDeleteScheduledAuditRequestDTO } from './dto/amDeleteScheduledAuditRequestDTO.model';
import { AmReactivateScheduledAuditRequestDTO } from './dto/amReactivateScheduledAuditRequestDTO.model';
import { AmReverseAuditRequestDTO } from './dto/amReverseAuditRequestDTO.model';
import { AmReverseAuditResponseDTO } from './dto/amReverseAuditResponseDTO.model';
import { AmTypeUpdateSaveRequestDTO } from './dto/amTypeUpdateSaveRequestDTO.model';
import { AmTypeUpdateSaveResponseDTO } from './dto/amTypeUpdateSaveResponseDTO.model';
import { AuditIdentificationRequestDTO } from './dto/auditIdentificationRequestDTO.model';
import { AuditListResponseDTO } from './dto/auditListResponseDTO.model';
import { AuditSaveResponseDTO } from './dto/auditSaveResponseDTO.model';
import { AuditSchedulingTypeRequestDTO } from './dto/auditSchedulingTypeRequestDTO.model';
import { SaveAuditRequestDTO } from './dto/saveAuditRequestDTO.model';
import { DataSegmentExportListResponseDTO } from './dto/dataSegmentExportListResponseDTO.model';
import { CaLinkedDocumentListRequestDTO } from './dto/caLinkedDocumentListRequestDTO.model';
import { CaLinkedDocumentListResponseDTO } from './dto/caLinkedDocumentListResponseDTO.model';
import { CaFactoryCodeResponseDTO } from './dto/caFactoryCodeResponseDTO.model';
import { CaFactoryCodeRequestDTO } from './dto/caFactoryCodeRequestDTO.model';
import { LocationCodeRequestDTO } from './dto/locationCodeRequestDTO.model';
import { CaAssociatedPartsListRequestDTO } from './dto/caAssociatedPartsListRequestDTO.model';
import { CaAssociatedPartsListResponseDTO } from './dto/caAssociatedPartsListResponseDTO.model';
import { CaAssociatedPartsRequestDTO } from './dto/caAssociatedPartsRequestDTO.model';
import { CaAssociatedPartsResponseDTO } from './dto/caAssociatedPartsResponseDTO.model';
import { AssetInventoryRequestDTO } from './dto/assetInventoryRequestDTO.model';
import { AssetInventoryResponseDTO } from './dto/assetInventoryResponseDTO.model';
import { GtMasterDeleteReactivetDTO } from './dto/gtMasterDeleteReactiveDTO.model';
import { AssetInventoryUpdateRequestDTO } from './dto/assetInventoryUpdateRequestDTO.model';
import { SaveLoginIdRequestDTO } from './dto/saveLoginIdRequestDTO.model';
import { SaveLoginIdResponseDTO } from './dto/saveLoginIdResponseDTO.model';
import { LoginIdQueryRequestDTO } from './dto/loginIdQueryRequestDTO.model';
import { LoginIdQueryResponseDTO } from './dto/loginIdQueryResponseDTO.model';
import { AcPwadminResponseDTO } from './dto/acPwadminResponseDTO.model';
import { LoginIdRequestDTO } from './dto/loginIdRequestDTO.model';
import { LoginIdResponseDTO } from './dto/loginIdResponseDTO.model';
import { LoginIdSecurityGroupListRequestDTO } from './dto/loginIdSecurityGroupListRequestDTO.model';
import { LoginIdSecurityGroupListResponseDTO } from './dto/loginIdSecurityGroupListResponseDTO.model';
import { AttachmentRequestDTO } from './dto/attachmentRequestDTO.model';
import { PersonnelIdRecordResponseDTO } from './dto/personnelIdRecordResponseDTO.model';
import { LoginIdMassUpdateRequestDTO } from './dto/loginIdMassUpdateRequestDTO.model';
import { AcIdCountryCodeRelAuditResponseDTO } from './dto/acIdCountryCodeRelAuditResponseDTO.model';
import { AcIdsAuditResponseDTO } from './dto/acIdsAuditResponseDTO.model';
import { AcIdAssociationAuditResponseDTO } from './domain/acIdAssociationAuditResponseDTO.model';
import { AllBusinessUnitResponseDTO } from './dto/allBusinessUnitResponseDTO.model';
import { AcIdsBumAuditResponseDTO } from './dto/acIdsBumAuditResponseDTO.model';
import { BaseLoginIdRequestDTO } from './dto/baseLoginIdRequestDTO.model';
import { LoginIdSupplierAccessResponseDTO } from './dto/loginIdSupplierAccessResponseDTO.model';
import { LoginIdSupplierAccessHistoryRequestDTO } from './dto/loginIdSupplierAccessHistoryRequestDTO.model';
import { LoginIdSupplierAccessHistoryResponseDTO } from './dto/loginIdSupplierAccessHistoryResponseDTO.model';
import { LoginIdSupplierAccessAllBusinessUnitsRequestDTO } from './dto/loginIdSupplierAccessAllBusinessUnitsRequestDTO.model';
import { LoginIdSupplierAccessAllBusinessUnitsResponseDTO } from './dto/loginIdSupplierAccessAllBusinessUnitsResponseDTO.model';
import { SaveOrUpdateLoginIdSupplierAccessRequestDTO } from './dto/saveOrUpdateLoginIdSupplierAccessRequestDTO.model';
import { SaveOrUpdateLoginIdSupplierAccessResponseDTO } from './dto/saveOrUpdateLoginIdSupplierAccessResponseDTO.model';
import { DeleteLoginIdSupplierAccessRequestDTO } from './dto/deleteLoginIdSupplierAccessRequestDTO.model';
import { DeleteLoginIdSupplierAccessResponseDTO } from './dto/deleteLoginIdSupplierAccessResponseDTO.model';
import { SetDefaultLoginIdSupplierAccessRequestDTO } from './dto/setDefaultLoginIdSupplierAccessRequestDTO.model';
import { LoginIdProjectAccessHistoryResponseDTO } from './dto/loginIdProjectAccessHistoryResponseDTO.model';
import { LoginIdProjectAccessAllBusinessUnitsResponseDTO } from './dto/loginIdProjectAccessAllBusinessUnitsResponseDTO.model';
import { LoginIdProjectAccessSaveRequestDTO } from './dto/loginIdProjectAccessSaveRequestDTO.model';
import { DeleteLoginIdProjectAccessRequestDTO } from './dto/deleteLoginIdProjectAccessRequestDTO.model';
import { LoginIdProjectAccessResponseDTO } from './dto/loginIdProjectAccessResponseDTO.model';
import { LoginIdProgramCodeAccessResponseDTO } from './dto/loginIdProgramCodeAccessResponseDTO.model';
import { LoginIdProgramCodeAccessHistoryResponseDTO } from './dto/loginIdProgramCodeAccessHistoryResponseDTO.model';
import { LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO } from './dto/loginIdProgramCodeAccessAllBusinessUnitsResponseDTO.model';
import { LoginIdProgramCodeAccessSaveRequestDTO } from './dto/loginIdProgramCodeAccessSaveRequestDTO.model';
import { SecurityGroupAllBusinessUnitsRequestDTO } from './dto/securityGroupAllBusinessUnitsRequestDTO.model';
import { SecurityGroupAllBusinessUnitResponseDTO } from './dto/securityGroupAllBusinessUnitResponseDTO.model';
import { SecurityGroupAuditTrailResponseDTO } from './dto/securityGroupAuditTrailResponseDTO.model';
import { SaveLoginIdSecurityGroupRequest } from './dto/saveLoginIdSecurityGroupRequest.model';
import { SaveLoginIdSecurityGroupListResponseDTO } from './dto/saveLoginIdSecurityGroupListResponseDTO.model';
import { LoginIdExportLicenseResponseDTO } from './dto/loginIdExportLicenseResponseDTO.model';
import { DeleteLoginIdRequestDTO } from './dto/deleteLoginIdRequestDTO.model';
import { GtToolUseRequestDTO } from './dto/gtToolUseRequestDTO.model';
import { GtToolUseResponsetDTO } from './dto/gtToolUseResponseDTO.model';
import { GtIssuedToUpdateRequestDTO } from './dto/gtIssuedToUpdateRequestDTO.model';
import { GtIssuedToUpdateResponseDTO } from './dto/gtIssuedToUpdateResponseDTO.model';
import { ValidatePasswordRequestDTO } from './dto/validatePasswordRequestDTO.model';
import { ValidatePasswordResponseDTO } from './dto/validatePasswordResponseDTO.model';
import { DMTypeRespListResponseDTO } from './dto/dMTypeRespListResponseDTO.model';
import { DmTypeHistoryRequestDTO } from './dto/dmTypeHistoryRequestDTO.model';
import { DmTypeHistoryResponseDTO } from './dto/dmTypeHistoryResponseDTO.model';
import { DmProcessReport } from './domain/dmProcessReport.model';
import { DmTypePageHeaderRequestDTO } from './domain/dmTypePageHeaderRequestDTO.model';
import { DmTypeToAprovals } from './domain/dmTypeToAprovals.model';
import { DmTypeToCatRel } from './domain/dmTypeToCatRel.model';
import { DmProcessReportRequestDTO } from './dto/dmProcessReportRequestDTO.model';
import { DmProcessReportResponseDTO } from './dto/dmProcessReportResponseDTO.model';
import { DmTypeDeleteRequestDTO } from './dto/dmTypeDeleteRequestDTO.model';
import { DmTypeToAprovalsRequestDTO } from './dto/dmTypeToAprovalsRequestDTO.model';
import { DmTypeToAprovalsResponseDTO } from './dto/dmTypeToAprovalsResponseDTO.model';
import { DmTypeToCatRelRequestDTO } from './dto/dmTypeToCatRelRequestDTO.model';
import { DmTypeToCategoryRelRequestDTO } from './dto/dmTypeToCategoryRelRequestDTO.model';
import { StringListResponseDTO } from './dto/stringListResponseDTO.model';
import { GTaskLoadRequestDTO } from './dto/gTaskLoadRequestDTO.model';
import { GTaskLoadResponseDTO } from './dto/gTaskLoadResponseDTO.model';
import { GTaskPlanListDTO } from './dto/gTaskPlanListDTO.model';
import { GTaskPlanUpdateDTO } from './dto/gTaskPlanUpdateDTO.model';
import { GDmVendorRel } from './domain/gDmVendorRel.model';
import { DmDcoumentManagementResponseDTO } from './dto/dmDcoumentManagementResponseDTO.model';
import { DmDocumentCheckInOutRequestDTO } from './dto/dmDocumentCheckInOutRequestDTO.model';
import { DmDocumentSecondaryDocRequestDTO } from './dto/dmDocumentSecondaryDocRequestDTO.model';
import { DocumentFamilyViewRequestDTO } from './dto/documentFamilyViewRequestDTO.model';
import { DocumentFamilyViewResponseDTO } from './dto/documentFamilyViewResponseDTO.model';
import { GDmVendorRelRequestDTO } from './dto/gDmVendorRelRequestDTO.model';
import { GDmVendorRelResponseDTO } from './dto/gDmVendorRelResponseDTO.model';
import { GDmItemMasterRelResponseDTO } from './dto/gDmItemMasterRelResponseDTO.model';
import { GDmItemMasterRequestDTO } from './dto/gDmItemMasterRequestDTO.model';
import { GDmCustomerRelRequestDTO } from './domain/gDmCustomerRelRequestDTO.model';
import { GDmItemMasterRel } from './domain/gDmItemMasterRel.model';
import { GDmCustomerRelResponseDTO } from './dto/gDmCustomerRelResponseDTO.model';
import { GDmVendorRelationRequestDTO } from './dto/gDmVendorRelationRequestDTO.model';
import { GDmCustomerRel } from './domain/gDmCustomerRel.model';
import { DMRepositoryResultDTO } from './dto/dMRepositoryResultDTO.model';
import { DmApprovalsListRequestDTO } from './dto/dmApprovalsListRequestDTO.model';
import { DmCustomDataGetRequestDTO } from './dto/dmCustomDataGetRequestDTO.model';
import { DmCustomDataGetResponseDTO } from './dto/dmCustomDataGetResponseDTO.model';
import { DmCustomDataSaveRequestDTO } from './dto/dmCustomDataSaveRequestDTO.model';
import { DmDocumentHistoryResponseDTO } from './dto/dmDocumentHistoryResponseDTO.model';
import { DmDocumentManagementRequestDTO } from './dto/dmDocumentManagementRequestDTO.model';
import { DmDocumentSaveRequestDTO } from './dto/dmDocumentSaveRequestDTO.model';
import { DmSortApprovalRequestDTO } from './dto/dmSortApprovalRequestDTO.model';
import { DmChildDocs } from './domain/dmChildDocs.model';
import { DmApprRequestDTO } from './dto/dmApprRequestDTO.model';
import { DmApprResponseListDTO } from './dto/dmApprResponseListDTO.model';
import { DmChildDocsResponseDTO } from './dto/dmChildDocsResponseDTO.model';
import { DmDocumentNextStatusResponseDTO } from './dto/dmDocumentNextStatusResponseDTO.model';
import { DmNotificationsRequestDTO } from './dto/dmNotificationsRequestDTO.model';
import { DmNotificationsResponseDTO } from './dto/dmNotificationsResponseDTO.model';
import { DmChildDocsRequestDTO } from './dto/dmChildDocsRequestDTO.model';
import { DmChildListResponseDTO } from './dto/dmChildListResponseDTO.model';
import { DmGetDocumentSubscriptionRelRequestDTO } from './dto/dmGetDocumentSubscriptionRelRequestDTO.model';
import { DmGetDocumentSubscriptionRelResponseDTO } from './dto/dmGetDocumentSubscriptionRelResponseDTO.model';
import { DmUpdateSubscriptionRelRequestDTO } from './dto/dmUpdateSubscriptionRelRequestDTO.model';
import { DmDocumentReverseRequestDTO } from './dto/dmDocumentReverseRequestDTO.model';
import { DmRecordGetRequestDTO } from './dto/dmRecordGetRequestDTO.model';
import { ReassignDmRequestDTO } from './dto/reassignDmRequestDTO.model';
import { ReassignDmResponseDTO } from './dto/reassignDmResponseDTO.model';
import { DmAttachmentToRiLinkRequestDTO } from './dto/dmAttachmentToRiLinkRequestDTO.model';
import { DmCreateMultipleResponseDTO } from './dto/dmCreateMultipleResponseDTO.model';
import { DmCreateRequestDTO } from './dto/dmCreateRequestDTO.model';
import { DmDocumentRequestDTO } from './dto/dmDocumentRequestDTO.model';
import { DmLoadProcessedChildDocumentsRequestDTO } from './dto/dmLoadProcessedChildDocumentsRequestDTO.model';
import { DmLoadProcessedChildDocumentsResponseDTO } from './dto/dmLoadProcessedChildDocumentsResponseDTO.model';
import { DmRecordGetResponseDTO } from './dto/dmRecordGetResponseDTO.model';
import { DmValidateFilesRequestDTO } from './dto/dmValidateFilesRequestDTO.model';
import { DmCreateAttachmentWithoutContentDTO } from './dto/dmCreateAttachmentWithoutContentDTO.model';
import { GageRRAnalysisQueryRequestDTO } from './dto/gageRRAnalysisQueryRequestDTO.model';
import { GageRRAnalysisQueryResponseDTO } from './dto/GageRRAnalysisQueryResonseDTO.model';
import { GageRRDetailsRequestDTO } from './dto/gageRRDetailsRequestDTO.model';
import { GageRRDetailsResponseDTO } from './dto/gageRRDetailsResponseDTO.model';
import { GtRRValuesDTO } from './dto/gtRRValuesDTO.model';
import { AddOperationCodeToPlanRequestDTO } from './dto/addOperationCodeToPlanRequestDTO.model';
import { OperationCodeAuditTrailRequestDTO } from './dto/operationCodeAuditTrailRequestDTO.model';
import { AddOperationCodeToPlanResponseDTO } from './dto/addOperationCodeToPlanResponseDTO.model';
import { OperationCodeAuditTrailResponseDTO } from './dto/operationCodeAuditTrailResponseDTO.model';
import { CopyOperationCodeRequestDTO } from './dto/copyOperationCodeRequestDTO.model';
import { SaveOperationCodeResponseDTO } from './dto/saveOperationCodeResponseDTO.model';
import { SaveOperationCodeDataRequestDTO } from './dto/saveOperationCodeDataRequestDTO.model';
import { OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO } from './dto/openWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO.model';
import { RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO } from './dto/routeCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO.model';
import { RouteCodeTemplateListUpdateDTO } from './dto/routeCodeTemplateListUpdateDTO.model';
import { OpenWOWithWaitingOperationRoutingRecordsUpdateDTO } from './dto/openWOWithWaitingOperationRoutingRecordsUpdateDTO.model';
import { OpCriteriaReqToolListRequestDTO } from './dto/opCriteriaReqToolListRequestDTO.model';
import { OpCriteriaReqToolListResponseDTO } from './dto/opCriteriaReqToolListResponseDTO.model';
import { GetOperationTimeLapseRequestDTO } from './dto/getOperationTimeLapseRequestDTO.model';
import { CreateOperationTimeLapseResponseDTO } from './dto/createOperationTimeLapseResponseDTO.model';
import { OperationSkillAndDefectRelationRequestDTO } from './dto/operationSkillAndDefectRelationRequestDTO.model';
import { OperationSkillRelationListResponseDTO } from './dto/operationSkillRelationListResponseDTO.model';
import { ParentChileBuListResponseDTO } from './dto/parentChileBuListResponseDTO.model';
import { CreateOperationTimeLapseRequestDTO } from './dto/createOperationTimeLapseRequestDTO.model';
import { RoutingOpRequestDTO } from './dto/routingOpRequestDTO.model';
import { RoutingOpResponseDTO } from './dto/routingOpResponseDTO.model';
import { CustomElementCreateRequestDTO } from './dto/customElementCreateRequestDTO.model';
import { MfgPlanApplyRoutingStepsRequestDTO } from './dto/mfgPlanApplyRoutingStepsRequestDTO.model';
import { SavePlanApprovalCommentsRequestDTO } from './dto/savePlanApprovalCommentsRequestDTO.model';
import { OperationDefectRelationListResponseDTO } from './dto/operationDefectRelationListResponseDTO.model';
import { SaveUpdateRecordToolUsagesRequestDTO } from './dto/saveUpdateRecordToolUsagesRequestDTO.model';
import { IpCriteriaBaseRequestDTO } from './dto/ipCriteriaBaseRequestDTO.model';
import { IpSpecificCriteriaRequestDTO } from './dto/ipSpecificCriteriaRequestDTO.model';
import { IpSpecificCriteriaResponseDTO } from './dto/ipSpecificCriteriaResponseDTO.model';
import { SaveMultipleIpSpecCritRequestDTO } from './dto/saveMultipleIpSpecCritRequestDTO.model';
import { UploadIpCriteriaResponseDTO } from './dto/uploadIpCriteriaResponseDTO.model';
import { QIFUploadDTO } from './dto/qIFUploadDTO.model';
import { GetIpCriteriaHistAuditTrailResponseDTO } from './dto/getIpCriteriaHistAuditTrailResponseDTO.model';
import { SaveIpCriteriaRequestDTO } from './dto/saveIpCriteriaRequestDTO.model';
import { CriteriaUsageListRequestDTO } from './dto/criteriaUsageListRequestDTO.model';
import { CriteriaUsageListResponseDTO } from './dto/criteriaUsageListResponseDTO.model';
import { CorrectiveActionCleanupRequestDTO } from './dto/correctiveActionCleanupRequestDTO.model';
import { CaCustomDataSaveRequestDTO } from './dto/caCustomDataSaveRequestDTO.model';
import { ModelNumberInfoResponseDTO } from './dto/modelNumberInfoResponseDTO.model';
import { CmListResponseDTO } from './dto/cmListResponseDTO.model';
import { CmTypeHistListResponseDTO } from './dto/cmTypeHistListResponseDTO.model';
import { CmTypeRequestDTO } from './dto/cmTypeRequestDTO.model';
import { CmTypeSaveOrUpdateRequestDTO } from './dto/cmTypeSaveOrUpdateRequestDTO.model';
import { CmTypeSaveOrUpdateResponseDTO } from './dto/cmTypeSaveOrUpdateResponseDTO.model';
import { CmPwAdminRequestDTO } from './dto/cmPwAdminRequestDTO.model';
import { CmPwAdminResponseDTO } from './dto/cmPwAdminResponseDTO.model';
import { CmTypeApprGroupRelListResponseDTO } from './dto/cmTypeApprGroupRelListResponseDTO.model';
import { CmTypeApprGroupRelUpdateSaveRequestDTO } from './dto/cmTypeApprGroupRelUpdateSaveRequestDTO.model';
import { CmTypeApprGroupRelUpdateSaveResponseDTO } from './dto/cmTypeApprGroupRelUpdateSaveResponseDTO.model';
import { CmTypeTaskPlanTempRelListResponseDTO } from './dto/cmTypeTaskPlanTempRelListResponseDTO.model';
import { CmTypeTaskPlanTempRelUpdateSaveRequestDTO } from './dto/cmTypeTaskPlanTempRelUpdateSaveRequestDTO.model';
import { CmTypeTaskPlanTempRelUpdateSaveResponseDTO } from './dto/cmTypeTaskPlanTempRelUpdateSaveResponseDTO.model';
import { CmTypeReportTypeRelListResponseDTO } from './dto/cmTypeReportTypeRelListResponseDTO.model';
import { CmTypeReportTypeRelUpdateSaveRequestDTO } from './dto/cmTypeReportTypeRelUpdateSaveRequestDTO.model';
import { CmTypeReportTypeRelUpdateSaveResponseDTO } from './dto/cmTypeReportTypeRelUpdateSaveResponseDTO.model';
import { CmTypeCaTypeRelListResponseDTO } from './dto/cmTypeCaTypeRelListResponseDTO.model';
import { CmTypeCaTypeRelUpdateSaveRequestDTO } from './dto/cmTypeCaTypeRelUpdateSaveRequestDTO.model';
import { CmTypeCaTypeRelUpdateSaveResponseDTO } from './dto/cmTypeCaTypeRelUpdateSaveResponseDTO.model';
import { CmDeleteRequestDTO } from './dto/cmDeleteRequestDTO.model';
import { ChangeManagementRequestDTO } from './dto/changeManagementRequestDTO.model';
import { ChangeManagementResponseDTO } from './dto/changeManagementResponseDTO.model';
import { CmAuxiliaryDataResponseDTO } from './dto/cmAuxiliaryDataResponseDTO.model';
import { GenericCustomDataGetRequestDTO } from './dto/genericCustomDataGetRequestDTO.model';
import { GenericCustomDataGetResponseDTO } from './dto/genericCustomDataGetResponseDTO.model';
import { CustomDataSaveRequestDTO } from './dto/customDataSaveRequestDTO.model';
import { ReassignCmRequestDTO } from './dto/reassignCmRequestDTO.model';
import { CmCreateOrUpdateResponseDTO } from './dto/cmCreateOrUpdateResponseDTO.model';
import { CmEngChngReqRelListRequestDTO } from './dto/cmEngChngReqRelListRequestDTO.model';
import { CmEngChngReqRelListResponseDTO } from './dto/cmEngChngReqRelListResponseDTO.model';
import { CmEngChngReqRelSaveDeleteRequestDTO } from './dto/cmEngChngReqRelSaveDeleteRequestDTO.model';
import { CmEngChngReqRelSaveDeleteResponseDTO } from './dto/cmEngChngReqRelSaveDeleteResponseDTO.model';
import { CmTaskPlanListRequestDTO } from './dto/cmTaskPlanListRequestDTO.model';
import { CmTaskPlanListResponseDTO } from './dto/cmTaskPlanListResponseDTO.model';
import { CmCreateOrUpdateRequestDTO } from './dto/cmCreateOrUpdateRequestDTO.model';
import { CmTaskPlanSaveRequestDTO } from './dto/cmTaskPlanSaveRequestDTO.model';
import { CmProcessStatusRequestDTO } from './dto/cmProcessStatusRequestDTO.model';
import { CmTypeToRptTypeRelListResponseDTO } from './dto/cmTypeToRptTypeRelListResponseDTO.model';
import { CmApprovalCommentsAttachRequestDTO } from './dto/cmApprovalCommentsAttachRequestDTO.model';
import { CmApprovalCommentsAttachResponseDTO } from './dto/cmApprovalCommentsAttachResponseDTO.model';
import { CmApprovalsCreateOrUpdateRequestDTO } from './dto/cmApprovalsCreateOrUpdateRequestDTO.model';
import { CmApprovalsCreateOrUpdateResponseDTO } from './dto/cmApprovalsCreateOrUpdateResponseDTO.model';
import { CmApprovalsListRequestDTO } from './dto/cmApprovalsListRequestDTO.model';
import { CmApprovalsListResponseDTO } from './dto/cmApprovalsListResponseDTO.model';
import { CmApprovalsListSaveRequestDTO } from './dto/cmApprovalsListSaveRequestDTO.model';
import { CmSubscriptionListRequestDTO } from './dto/cmSubscriptionListRequestDTO.model';
import { CmSubscriptionListResponseDTO } from './dto/cmSubscriptionListResponseDTO.model';
import { CmSubscriptionSaveUpdateRequestDTO } from './dto/cmSubscriptionSaveUpdateRequestDTO.model';
import { CmSubscriptionSaveUpdateResponseDTO } from './dto/cmSubscriptionSaveUpdateResponseDTO.model';
import { CmSubscriptionDeleteRequestDTO } from './dto/cmSubscriptionDeleteRequestDTO.model';
import { CmReverseRequestDTO } from './dto/cmReverseRequestDTO.model';
import { CmActionHistoryListRequestDTO } from './dto/cmActionHistoryListRequestDTO.model';
import { CmActionHistoryListResponseDTO } from './dto/cmActionHistoryListResponseDTO.model';
import { CaCustomDataGetRequestDTO } from './dto/caCustomDataGetRequestDTO.model';
import { CaCustomDataGetResponseDTO } from './dto/caCustomDataGetResponseDTO.model';
import { ApprGroupsListResponseDTO } from './dto/apprGroupsListResponseDTO.model';
import { ApprovalGroupSuppRelRequestDTO } from './dto/approvalGroupSuppRelRequestDTO.model';
import { ApprovalGroupSuppRelResponseDTO } from './dto/approvalGroupSuppRelResponseDTO.model';
import { ApprGrSuppRelAddDeleteRequestDTO } from './dto/apprGrSuppRelAddDeleteRequestDTO.model';
import { ApprGroupsLoginRelationResponseDTO } from './dto/apprGroupsLoginRelationResponseDTO.model';
import { ApprGroupsRelUpdateRequestDTO } from './dto/apprGroupsRelUpdateRequestDTO.model';
import { removeApprGroupRelRequestDTO } from './dto/removeApprGroupRelRequestDTO.model';
import { CustomerSitesResponseDTO } from "./dto/customerSitesResponseDTO.model";
import { CustomerMasterQueryRequestDTO } from "./dto/customerMasterQueryRequestDTO.model";
import { CustomerMasterSaveContactRequestDTO } from "./dto/customerMasterSaveContactRequestDTO.model";
import { CustomerSiteContactResponseDTO } from "./dto/customerSiteContactResponseDTO.model";
import { CustomerMasterInactivateCustomerRequestDTO } from "./dto/customerMasterInactivateCustomerRequestDTO.model";
import { CustomerMasterSaveGeneralRequestDTO } from "./dto/customerMasterSaveGeneralRequestDTO.model";
import { CustomerMasterDeleteAddressRequestDTO } from "./dto/customerMasterDeleteAddressRequestDTO.model";
import { CustomerMasterSaveAddressRequestDTO } from "./dto/customerMasterSaveAddressRequestDTO.model";
import { CustomerSiteContactRequestDTO } from "./dto/customerSiteContactRequestDTO.model";
import { CustomerSitesRequestDTO } from "./dto/customerSitesRequestDTO.model";
import { CustomerMasterQueryResponseDTO } from "./dto/customerMasterQueryResponseDTO.model";
import { CustomerMasterDeleteContactRequestDTO } from "./dto/customerMasterDeleteContactRequestDTO.model";
import { CustomerMasterSaveAddressResponseDTO } from "./dto/customerMasterSaveAddressResponseDTO.model";
import { CustomerMasterSaveGeneralResponseDTO } from "./dto/customerMasterSaveGeneralResponseDTO.model";
import { CustomerMasterDeletePartNumberRelRequestDTO } from "./dto/customerMasterDeletePartNumberRelRequestDTO.model";
import { CustomerMasterSavePartNumberRelRequestDTO } from "./dto/customerMasterSavePartNumberRelRequestDTO.model";
import { SupplierPerformanceRequestDTO } from "./dto/supplierPerformanceRequestDTO.model";
import { SupplierPerformanceResponseDTO } from "./dto/supplierPerformanceResponseDTO.model";
import { RISetupVersionRequestDTO } from './dto/rISetupVersionRequestDTO.model';
import { RISetupRequestDTO } from './dto/rISetupRequestDTO.model';
import { RiSpecCritListResponseDTO } from './dto/riSpecCritListResponseDTO.model';
import { RiSpecCritQueryRequestDTO } from './dto/riSpecCritQueryRequestDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from './dto/saveDeleteRiSpecCritRequestDTO.model';
import { RiCriteriaReqToolListRequestDTO } from './dto/riCriteriaReqToolListRequestDTO.model';
import { RiCriteriaReqToolListResponseDTO } from './dto/riCriteriaReqToolListResponseDTO.model';
import { RiSpecCriteriaRequestDTO } from './dto/riSpecCriteriaRequestDTO.model';
import { ValidateRiSpecCritRequestDTO } from './dto/validateRiSpecCritRequestDTO.model';
import { SaveMultipleRiSpecCritRequestDTO } from './dto/saveMultipleRiSpecCritRequestDTO.model';
import { UploadRiCriteriaResponseDTO } from './dto/uploadRiCriteriaResponseDTO.model';
import { RiCriteriaUsageListRequestDTO } from './dto/riCriteriaUsageListRequestDTO.model';
import { RiCriteriaUsageListResponseDTO } from './dto/riCriteriaUsageListResponseDTO.model';
import { DmApprovalsListResponseDTO } from './dto/dmApprovalsListResponseDTO.model';
import { RiCustomDataGetRequestDTO } from "./dto/riCustomDataGetRequestDTO.model";
import { RiCustomDataGetResponseDTO } from "./dto/riCustomDataGetResponseDTO.model";
import { ChTypeSaveUpdateRequestDTO } from './dto/chTypeSaveUpdateRequestDTO.model';
import { ChTypeSaveUpdateResponseDTO } from './dto/chTypeSaveUpdateResponseDTO.model';
import { ChTypeToCaTypeListRequestDTO } from './dto/chTypeToCaTypeListRequestDTO.model';
import { ChTypeToCaTypeListResponseDTO } from './dto/chTypeToCaTypeListResponseDTO.model';
import { ChTypeToCaTypeSaveUpdateRequestDTO } from './dto/chTypeToCaTypeSaveUpdateRequestDTO.model';
import { ChTypeToCaTypeSaveUpdateResponseDTO } from './dto/chTypeToCaTypeSaveUpdateResponseDTO.model';
import { ChReverseRequestDTO } from './dto/chReverseRequestDTO.model';
import { ChSubscriptionListRequestDTO } from './dto/chSubscriptionListRequestDTO.model';
import { ChSubscriptionListResponseDTO } from './dto/chSubscriptionListResponseDTO.model';
import { ChSubscriptionUpdateRequestDTO } from './dto/chSubscriptionUpdateRequestDTO.model';
import { ChSubscriptionSaveRequestDTO } from './dto/chSubscriptionSaveRequestDTO.model';
import { ChSubscriptionDeleteRequestDTO } from './dto/chSubscriptionDeleteRequestDTO.model';
import { ComplaintCleanupRequestDTO } from './dto/complaintCleanupRequestDTO.model';
import { ChTypeReportListsResponseDTO } from './dto/chTypeReportListsResponseDTO.model';
import { ComplaintHandlingDTO } from './dto/complaintHandlingDTO.model';
import { ReassignChRequestDTO } from './dto/reassignChRequestDTO.model';
import { ReassignChResponseDTO } from './dto/reassignChResponseDTO.model';
import { ChProductComplaintListDTO } from './dto/chProductComplaintListDTO.model';
import { ChSerialEvaluationListResponseDTO } from './dto/chSerialEvaluationListResponseDTO.model';
import { ChEvaluationListDTO } from './dto/chEvaluationListDTO.model';
import { ChSerialProductDTO } from './dto/chSerialProductDTO.model';
import { ChSerialMasterListResponseDTO } from './dto/chSerialMasterListResponseDTO.model';
import { ChListResponseDTO } from './dto/chListResponseDTO.model';
import { ChCreateAndUpdateRequestDTO } from './dto/chCreateAndUpdateRequestDTO.model';
import { CustomerRequestDTO } from './dto/customerRequestDTO.model';
import { CustomerResponseDTO } from './dto/customerResponseDTO.model';
import { ChCustomDataSaveRequestDTO } from './dto/chCustomDataSaveRequestDTO.model';
import { ChSerialProductListResponseDTO } from './dto/chSerialProductListResponseDTO.model';
import { ChLetterListRequestDTO } from './dto/chLetterListRequestDTO.model';
import { ChLetterListResp } from './dto/chLetterListResp.model';
import { ChProcessToNextStatusRequestDTO } from './dto/chProcessToNextStatusRequestDTO.model';
import { ChSerialProductListDTO } from './dto/chSerialProductListDTO.model';
import { ChBaseDTO } from './dto/chBaseDTO.model';
import { ChProcessToNextStatusResponseDTO } from './dto/chProcessToNextStatusResponseDTO.model';
import { ChCcaListDTO } from './dto/chCcaListDTO.model';
import { ChTypeToCauseCodeDeleteDTO } from './dto/chTypeToCauseCodeDeleteDTO.model';
import { ChTypeToCauseCodeListRequestDTO } from './dto/chTypeToCauseCodeListRequestDTO.model';
import { ChTypeToCauseCodeListResponseDTO } from './dto/chTypeToCauseCodeListResponseDTO.model';
import { ChTypeToCauseCodeSaveRequestDTO } from './dto/chTypeToCauseCodeSaveRequestDTO.model';
import { ChTypeToSourceDeleteRequestDTO } from './dto/chTypeToSourceDeleteRequestDTO.model';
import { ChTypeToSourceListRequestDTO } from './dto/chTypeToSourceListRequestDTO.model';
import { ChTypeToSourceListResponseDTO } from './dto/chTypeToSourceListResponseDTO.model';
import { ChTypeToSourceSaveUpdateRequestDTO } from './dto/chTypeToSourceSaveUpdateRequestDTO.model';
import { ChTypeToComplaintDeleteRequestDTO } from './dto/chTypeToComplaintDeleteRequestDTO.model';
import { ChTypeToComplaintListRequestDTO } from './dto/chTypeToComplaintListRequestDTO.model';
import { ChTypeToComplaintListResponseDTO } from './dto/chTypeToComplaintListResponseDTO.model';
import { ChTypeToComplaintSaveUpdateRequestDTO } from './dto/chTypeToComplaintSaveUpdateRequestDTO.model';
import { ChTypeToProductGroupListRequestDTO } from './dto/chTypeToProductGroupListRequestDTO.model';
import { ChTypeToProductGroupDeleteRequestDTO } from './dto/chTypeToProductGroupDeleteRequestDTO.model';
import { ChTypeToProductGroupListResponseDTO } from './dto/chTypeToProductGroupListResponseDTO.model';
import { ChTypeToProductGroupSaveUpdateRequestDTO } from './dto/chTypeToProductGroupSaveUpdateRequestDTO.model';
import { ChTypeToProductSubgroupDeleteRequestDTO } from './dto/chTypeToProductSubgroupDeleteRequestDTO.model';
import { ChTypeToProductSubgroupListResponseDTO } from './dto/chTypeToProductSubgroupListResponseDTO.model';
import { ChTypeToProductSubgroupSaveUpdateRequestDTO } from './dto/chTypeToProductSubgroupSaveUpdateRequestDTO.model';
import { ChTypeToProductSubgroupListRequestDTO } from './dto/chTypeToProductSubgroupListRequestDTO.model';
import { ChTypeToProgramDeleteRequestDTO } from './dto/chTypeToProgramDeleteRequestDTO.model';
import { ChTypeToProgramListRequestDTO } from './dto/chTypeToProgramListRequestDTO.model';
import { ChTypeToProgramListResponseDTO } from './dto/chTypeToProgramListResponseDTO.model';
import { ChTypeToProgramSaveUpdateRequestDTO } from './dto/chTypeToProgramSaveUpdateRequestDTO.model';
import { ChTypeToApprovalGroupListRequestDTO } from './dto/chTypeToApprovalGroupListRequestDTO.model';
import { ChTypeToApprovalGroupListResponseDTO } from './dto/chTypeToApprovalGroupListResponseDTO.model';
import { ChTypeToApprovalGroupSaveUpdateRequestDTO } from './dto/chTypeToApprovalGroupSaveUpdateRequestDTO.model';
import { ChTypeToApprovalGroupDeleteRequestDTO } from './dto/chTypeToApprovalGroupDeleteRequestDTO.model';
import { ChTypeToProcessReportTypeDeleteRequestDTO } from './dto/chTypeToProcessReportTypeDeleteRequestDTO.model';
import { ChTypeToProcessReportTypeListRequestDTO } from './dto/chTypeToProcessReportTypeListRequestDTO.model';
import { ChTypeToProcessReportTypeListResponseDTO } from './dto/chTypeToProcessReportTypeListResponseDTO.model';
import { ChTypeToProcessReportTypeSaveUpdateRequestDTO } from './dto/chTypeToProcessReportTypeSaveUpdateRequestDTO.model';
import { ChTypeToProcessReportTypeSaveUpdateResponseDTO } from './dto/chTypeToProcessReportTypeSaveUpdateResponseDTO.model';
import { ChClosureListDTO } from './dto/chClosureListDTO.model';
import { Correct } from './domain/correct.model';
import { CaLinkedDocumentUpdateRequestDTO } from './dto/caLinkedDocumentUpdateRequestDTO.model';
import { CaLinkedDocumentDeleteRequestDTO } from './dto/caLinkedDocumentDeleteRequestDTO.model';
import { CHApprovalCommentsRequestDTO } from './dto/cHApprovalCommentsRequestDTO.model';
import { CHApprovalCommentsResponseDTO } from './dto/cHApprovalCommentsResponseDTO.model';
import { ChApprovalsListRequestDTO } from './dto/chApprovalsListRequestDTO.model';
import { ChApprovalsListResponseDTO } from './dto/chApprovalsListResponseDTO.model';
import { ChSortApprovalRequestDTO } from './dto/chSortApprovalRequestDTO.model';
import { ChActionHistoryResponseDTO } from './dto/chActionHistoryResponseDTO.model';
import { DateRequestDTO } from './dto/dateRequestDTO.model';
import { DateResponseDTO } from './dto/dateResponseDTO.model';
import { DmDocumentResultDTO } from './dto/dmDocumentResultDTO.model';
import { GetRiTransactListRequestDTO } from './dto/getRiTransactListRequestDTO.model';
import { GetRiTransactListResponseDTO } from './dto/getRiTransactListResponseDTO.model';
import { CaClsLetterRequestDTO } from './dto/caClsLetterRequestDTO.model';
import { CaClsLetterResponseDTO } from './dto/caClsLetterResponseDTO.model';
import { GProcessCodeByOperationRequestDTO } from './dto/gProcessCodeByOperationRequestDTO.model';
import { GProcessCodeResponseDTO } from './dto/gProcessCodeResponseDTO.model';
import { IpCheckSkipLotRecordRequestDTO } from './dto/ipCheckSkipLotRecordRequestDTO.model';
import { IpRecordDeleteRequestDTO } from './dto/ipRecordDeleteRequestDTO.model';
import { IPInspectionResponseDTO } from "./dto/iPInspectionResponseDTO.model";
import { IpFaiDetaillistRequestDTO } from "./dto/ipFaiDetaillistRequestDTO.model";
import { IpFaiDetaillistResponseDTO } from "./dto/ipFaiDetaillistResponseDTO.model";
import { InsertCommonCriteriaResponseDTO } from "./dto/insertCommonCriteriaResponseDTO.model";
import { DeleteInspectionRowRequestDTO } from "./dto/deleteInspectionRowRequestDTO.model";
import { ToolNumberEnteredValidateRequestDTO } from "./dto/toolNumberEnteredValidateRequestDTO.model";
import { IpToolUsageDTO } from "./dto/ipToolUsageDTO.model";
import { IpToolUsageSaveResponseDTO } from "./dto/ipToolUsageSaveResponseDTO.model";
import { SaveInspectionRowRequestDTO } from "./dto/saveInspectionRowRequestDTO.model";
import { SingleCommonCriteriaLookupRequestDTO } from "./dto/singleCommonCriteriaLookupRequestDTO.model";
import { SingleCommonCriteriaLookupResponseDTO } from "./dto/singleCommonCriteriaLookupResponseDTO.model";
import { AddCommonCriteriaRequestDTO } from "./dto/addCommonCriteriaRequestDTO.model";
import { GetCustomDataCalcRunTimeDataRequestDTO } from "./dto/getCustomDataCalcRunTimeDataRequestDTO.model";
import { GetCustomDataCalcRunTimeDataResponseDTO } from "./dto/getCustomDataCalcRunTimeDataResponseDTO.model";
import { SaveIpNumCustDataCalcHistRequestDTO } from "./dto/saveIpNumCustDataCalcHistRequestDTO.model";
import { SaveIpNumCustDataCalcHistResponseDTO } from "./dto/saveIpNumCustDataCalcHistResponseDTO.model";
import { IpBlankCritRequestDTO } from "./dto/ipBlankCritRequestDTO.model";
import { IpCriteriaListResponseDTO } from "./dto/ipCriteriaListResponseDTO.model";
import { InspectListRequestDTO } from "./dto/inspectListRequestDTO.model";
import { InspectListResponseDTO } from "./dto/inspectListResponseDTO.model";
import { GetTotalNcQtyForLinkedNCRequestDTO } from "./dto/getTotalNcQtyForLinkedNCRequestDTO.model";
import { GetTotalNcQtyForLinkedNCResponseDTO } from "./dto/getTotalNcQtyForLinkedNCResponseDTO.model";
import { IpNcHistoryRequestDTO } from "./dto/ipNcHistoryRequestDTO.model";
import { IpNcHistoryResponseDTO } from "./dto/ipNcHistoryResponseDTO.model";
import { NonconformListByWorkorderRequestDTO } from "./dto/nonconformListByWorkorderRequestDTO.model";
import { NonconformListRequestDTO } from "./dto/nonconformListRequestDTO.model";
import { UpperLowerPartRevRequestDTO } from "./dto/upperLowerPartRevRequestDTO.model";
import { NonconformListByWorkorderResponseDTO } from "./dto/nonconformListByWorkorderResponseDTO.model";
import { UpperLowerPartRevResponseDTO } from "./dto/upperLowerPartRevResponseDTO.model";
import { TcGetResponseDTO } from "./dto/tcGetResponseDTO.model";
import { TcGetLowerRequestDTO } from "./dto/tcGetLowerRequestDTO.model";
import { NonconformanceListRequestDTO } from "./dto/nonconformanceListRequestDTO.model";
import { NonconformanceListResponseDTO } from "./dto/nonconformanceListResponseDTO.model";
import { SpcSetupListRequestDTO } from "./dto/spcSetupListRequestDTO.model";
import { SpcSetupListResponseDTO } from "./dto/spcSetupListResponseDTO.model";
import { SpcNumResultsRegisterResponseDTO } from "./dto/spcNumResultsRegisterResponseDTO.model";
import { SpcNumResultRegisterResponseDTO } from "./dto/spcNumResultRegisterResponseDTO.model";
import { IPInspectionTraceHistListResponseDTO } from "./dto/iPInspectionTraceHistListResponseDTO.model";
import { SpcNumResultsRegisterRequestDTO } from "./dto/spcNumResultsRegisterRequestDTO.model";
import { SpcNumResultRegisterRequestDTO } from "./dto/spcNumResultRegisterRequestDTO.model";
import { IPInspectionTraceHistRequestDTO } from "./dto/iPInspectionTraceHistRequestDTO.model";
import { SpcSessionUpdateResponseDTO } from "./dto/spcSessionUpdateResponseDTO.model";
import { TcCreateResponseDTO } from "./dto/tcCreateResponseDTO.model";
import { TcCreateRequestDTO } from "./dto/tcCreateRequestDTO.model";
import { InspectListRequestForPartNumberDTO } from './dto/inspectListRequestForPartNumberDTO.model';
import { IPFaiRecordRequestDTO } from './dto/iPFaiRecordRequestDTO.model';
import { IPWorkOrderSerialListRequestDTO } from './dto/iPWorkOrderSerialListRequestDTO.model';
import { SerialMapDTO } from './dto/serialMapDTO.model';
import { WorkOrderSnOperationsListRequestDTO } from './dto/workOrderSnOperationsListRequestDTO.model';
import { WorkOrderSnOperationsListResponseDTO } from './dto/workOrderSnOperationsListResponseDTO.model';
import { SerialDispositionRequestDTO } from './dto/serialDispositionRequestDTO.model';
import { SerialListResponseDTO } from './dto/serialListResponseDTO.model';
import { IpCustomDataGetRequestDTO } from './dto/ipCustomDataGetRequestDTO.model';
import { IpCustomDataGetResponseDTO } from './dto/ipCustomDataGetResponseDTO.model';
import { IpCustomDataSaveRequestDTO } from './dto/ipCustomDataSaveRequestDTO.model';
import { AutoFillInspectionProcessCodeRequestDTO } from './dto/autoFillInspectionProcessCodeRequestDTO.model';
import { ItemMasterHoldListResponseDTO } from './dto/itemMasterHoldListResponseDTO.model';
import { firstValueFrom } from "../../utils/observableUtils";
import { IPInspectDetailRequestDTO } from './dto/iPInspectDetailRequestDTO.model';
import { IPInstructionsListRequestDTO } from './dto/iPInstructionsListRequestDTO.model';
import { IPInstructionsListResponseDTO } from './dto/iPInstructionsListResponseDTO.model';
import { NonconformanceLinkedCreateRequestDTO } from './dto/nonconformanceLinkedCreateRequestDTO.model';
import { TraceableElementDTO } from './dto/traceableElementDTO.model';
import { DefectDTO } from './dto/defectDTO.model';
import { UserSettingsRequestDTO } from './dto/userSettingsRequestDTO.model';
import { UserSettingsResponseDTO } from './dto/userSettingsResponseDTO.model';
import { SpcSessionUpdateRequestDTO } from './dto/spcSessionUpdateRequestDTO.model';
import { SpcCriteriaListRequestDTO } from './dto/spcCriteriaListRequestDTO.model';
import { SpcCriteriaListResponseDTO } from './dto/spcCriteriaListResponseDTO.model';
import { ValidateUserSkillsResponseDTO } from './dto/validateUserSkillsResponseDTO.model';
import { TestInspectListRequestDTO } from './dto/testInspectListRequestDTO.model';
import { SFEWitnessTransRequestDTO } from './dto/sFEWitnessTransRequestDTO.model';
import { SFEWitnessTransResponseDTO } from './dto/sFEWitnessTransResponseDTO.model';
import { SFEWitnessTransSaveRequestDTO } from './dto/sFEWitnessTransSaveRequestDTO.model';
import { WitnessCompletionResponseDTO } from './dto/witnessCompletionResponseDTO.model';
import { SFEUpdateOperationNotesRequestDTO } from './dto/sFEUpdateOperationNotesRequestDTO.model';
import { CustomElementGetSaveDataRequestDTO } from './dto/customElementGetSaveDataRequestDTO.model';
import { CustomElementGetSaveDataResponseDTO } from './dto/customElementGetSaveDataResponseDTO.model';
import { CustomElementSaveRequestDto } from './dto/customElementSaveRequestDto.model';
import { MinStepSnRequestDTO } from './dto/minStepSnRequestDTO.model';
import { MinStepSnResponseDTO } from './dto/minStepSnResponseDTO.model';
import { GWorkOrderOperationSteps } from './domain/gWorkOrderOperationSteps.model';
import { UpdateWorkOrderOperationStepsRequestDTO } from './dto/updateWorkOrderOperationStepsRequestDTO.model';
import { ReverseOpStatusResponseDTO } from './dto/reverseOpStatusResponseDTO.model';
import { SFEInstructionDataResponseDTO } from './dto/sFEInstructionDataResponseDTO.model';
import { TcConfigListResponseDTO } from './dto/tcConfigListResponseDTO.model';
import { TcListRequestDTO } from './dto/tcListRequestDTO.model';
import { DeletePieceDataRequestDTO } from './dto/deletePieceDataRequestDTO.model';
import { DeletePieceDataResponseDTO } from './dto/deletePieceDataResponseDTO.model';
import { ActionItemSaveUpdateRequestDTO } from './dto/actionItemSaveUpdateRequestDTO.model';
import { ActionItemSaveUpdateResponseDTO } from './dto/actionItemSaveUpdateResponseDTO.model';
import { ActionItemHistoryRequestDTO } from './domain/actionItemHistoryRequestDTO.model';
import { ActionItemHistoryResponseDTO } from './domain/actionItemHistoryResponseDTO.model';
import { TimeLapseOperationDataForAllBatchesResponseDTO } from './dto/timeLapseOperationDataForAllBatchesResponseDTO.model';
import { TimeLapseOperationDataRequestDTO } from './dto/timeLapseOperationDataRequestDTO.model';
import { TimeLapseWarningDataRequestDTO } from './dto/timeLapseWarningDataRequestDTO.model';
import { SFELowerLevelTransactMaterialGridDataRequestDTO } from './dto/sFELowerLevelTransactMaterialGridDataRequestDTO.model';
import { SFELowerLevelTransactMaterialGridDataResponseDTO } from './dto/sFELowerLevelTransactMaterialGridDataResponseDTO.model';
import { UpdateLotTransactionRecordRequestDTO } from './dto/updateLotTransactionRecordRequestDTO.model';
import { UpdateSnTransactionRecordRequestDTO } from './dto/updateSnTransactionRecordRequestDTO.model';
import { OutboundRecordCreationNonTcmReqDTO } from './dto/outboundRecordCreationNonTcmReqDTO.model';
import { UpdateGWorkOrdersPickListRequestDTO } from './dto/updateGWorkOrdersPickListRequestDTO.model';
import { GetSfeBatchRecordsResponseDTO } from './dto/getSfeBatchRecordsResponseDTO.model';
import { GetSfeBatchRecordsRequestDTO } from './dto/getSfeBatchRecordsRequestDTO.model';
import { DataSegmentOverrideRequestDTO } from './dto/dataSegmentOverrideRequestDTO.model';
import { DataSegmentOverrideResponseDTO } from './dto/dataSegmentOverrideResponseDTO.model';
import { WoBOMRequestDTO } from './dto/woBOMRequestDTO.model';
import { WoBOMResponseDTO } from './dto/woBOMResponseDTO.model';
import { GetCustomElementsInBatchRequestDTO } from './dto/getCustomElementsInBatchRequestDTO.model';
import { GetCustomElementsInBatchResponseDTO } from './dto/getCustomElementsInBatchResponseDTO.model';
import { ValidateInventoryForSingleUseItemNumberRequestDTO } from './dto/validateInventoryForSingleUseItemNumberRequestDTO.model';
import { ValidateInventoryForSingleUseItemNumberResponseDTO } from './dto/validateInventoryForSingleUseItemNumberResponseDTO.model';
import { WorkOrderOperationRequestDTO } from './dto/workOrderOperationRequestDTO.model';
import { WorkOrderOperationsListResponseDTO } from './dto/workOrderOperationsListResponseDTO.model';
import { AssignedSerialNumberForWorkOrderResponseDTO } from './dto/assignedSerialNumberForWorkOrderResponseDTO.model';
import { SnTransHistReponseDTO } from './dto/snTransHistReponseDTO.model';
import { SFEToolUsageResponseDTO } from './dto/sFEToolUsageResponseDTO.model';
import { SFEToolUsageRequestDTO } from './dto/sFEToolUsageRequestDTO.model';
import { ToolNumberEnteredValidateResponseDTO } from './dto/toolNumberEnteredValidateResponseDTO.model';
import { SFEToolUsageSaveResponseDTO } from './dto/sFEToolUsageSaveResponseDTO.model';
import { SFEToolUsageDTO } from './dto/sFEToolUsageDTO.model';
import { GetCustomDataCalcRunTimeDataForSnRequestDTO } from './dto/getCustomDataCalcRunTimeDataForSnRequestDTO.model';
import { GetCustomDataCalcRunTimeDataForSnResponseDTO } from './dto/getCustomDataCalcRunTimeDataForSnResponseDTO.model';
import { SFETraceabilityValidationRequestDTO } from './dto/sFETraceabilityValidationRequestDTO.model';
import { SFETraceabilityValidationResponseDTO } from './dto/sFETraceabilityValidationResponseDTO.model';
import { WoOperationStepUpdateRequestDTO } from './dto/woOperationStepUpdateRequestDTO.model';
import { WoOperationStepCompletionQtyUpdateResponseDTO } from './dto/woOperationStepCompletionQtyUpdateResponseDTO.model';
import { WoOperationStepCompletionQtyUpdateRequestDTO } from './dto/woOperationStepCompletionQtyUpdateRequestDTO.model';
import { WorkOrderCompleteRequest } from './dto/workOrderCompleteRequest.model';
import { WorkOrderCompleteResponse } from './dto/workOrderCompleteResponse.model';
import { GetGUiAssetSpecDataRequestDTO } from './dto/getGUiAssetSpecDataRequestDTO.model';
import { GetGUiAssetSpecDataResponseDTO } from './dto/getGUiAssetSpecDataResponseDTO.model';
import { CustomElementsSaveInBatchRequestDTO } from './dto/customElementsSaveInBatchRequestDTO.model';
import { CustomElementsSaveInBatchResponseDTO } from './dto/customElementsSaveInBatchResponseDTO.model';
import { GetSfeBatchesByPksRequestDTO } from './dto/getSfeBatchesByPksRequestDTO.model';
import { GetSfeBatchRecordsByPksResponseDTO } from './dto/getSfeBatchRecordsByPksResponseDTO.model';
import { ApplyCustomElementChangesToAllBatchInAGroupRequestDTO } from './dto/applyCustomElementChangesToAllBatchInAGroupRequestDTO.model';
import { GetMaterialAllocationListRequestDTO } from './dto/getMaterialAllocationListRequestDTO.model';
import { GetMaterialAllocationListResponseDTO } from './dto/getMaterialAllocationListResponseDTO.model';
import { CureMaterialAllocationRecordRequestDTO } from './dto/cureMaterialAllocationRecordRequestDTO.model';
import { SFEOperationNotesResponseDTO } from './dto/sFEOperationNotesResponseDTO.model';
import { SFEOperationNotesRequestDTO } from './dto/sFEOperationNotesRequestDTO.model';
import { SaveCustomDataCalcRunTimeForSnRequestDTO } from './dto/saveCustomDataCalcRunTimeForSnRequestDTO.model';
import { SaveCustomDataCalcRunTimeForSnResponseDTO } from './dto/saveCustomDataCalcRunTimeForSnResponseDTO.model';
import { TCMInventoryListDTO } from './dto/tCMInventoryListDTO.model';
import { TraceableConfigurationLotCodeResponseDTO } from './dto/traceableConfigurationLotCodeResponseDTO.model';
import { TraceableConfigurationLotCodeRequestDTO } from './dto/traceableConfigurationLotCodeRequestDTO.model';
import { RecordAssetNumberValidationRequestDTO } from './dto/recordAssetNumberValidationRequestDTO.model';
import { ValidateAllRecordAssetElementDataRequestDTO } from './dto/validateAllRecordAssetElementDataRequestDTO.model';
import { CommonBooleanResponseDTO } from './dto/commonBooleanResponseDTO.model';
import { MatAllocCureValidationForWoResponseDTO } from './dto/matAllocCureValidationForWoResponseDTO.model';
import { GetAllOpenGroupsResponseDTO } from './dto/getAllOpenGroupsResponseDTO.model';
import {GetEventSegmentRelPartsResponseDTO} from "./dto/getEventSegmentRelPartsResponseDTO.model";
import {GetEventSegmentRelPartsRequestDTO} from "./dto/getEventSegmentRelPartsRequestDTO.model";
import {GetEventSegmentRelListResponseDTO} from "./dto/getEventSegmentRelListResponseDTO.model";
import {SaveUpdateEventSegmentRelRequestDTO} from "./dto/saveUpdateEventSegmentRelRequestDTO.model";
import {GetEventSegmentRelListRequestDTO} from "./dto/getEventSegmentRelListRequestDTO.model";
import {EventUpdateResponseDTO} from "./dto/eventUpdateResponseDTO.model";
import {EventUpdateRequestDTO} from "./dto/eventUpdateRequestDTO.model";
import {GetEventPartNumberRelListRequestDTO} from "./dto/getEventPartNumberRelListRequestDTO.model";
import {GetEventPartNumberRelListResponseDTO} from "./dto/getEventPartNumberRelListResponseDTO.model";
import {SaveUpdateEventPartNumberRelRequestDTO} from "./dto/saveUpdateEventPartNumberRelRequestDTO.model";
import {EventAuditListResponseDTO} from "./dto/eventAuditListResponseDTO.model";
import { GetGroupManagementWoListRequestDTO } from './dto/getGroupManagementWoListRequestDTO.model';
import { GetGroupManagementWoListResponseDTO } from './dto/getGroupManagementWoListResponseDTO.model';
import { SfeInstructinoDataForGroupManagementResponseDTO } from './dto/sfeInstructinoDataForGroupManagementResponseDTO.model';
import { SfeInstructionDataForGroupManagementRequestDTO } from './dto/sfeInstructionDataForGroupManagementRequestDTO.model';
import { SfeSetWorkingQuantityRequestDTO } from './dto/sfeSetWorkingQuantityRequestDTO.model';
import { SfeSetWorkingQuantityResponseDTO } from './dto/sfeSetWorkingQuantityResponseDTO.model';
import { SfeWorkOrderGroupDeleteRequestDTO } from './dto/sfeWorkOrderGroupDeleteRequestDTO.model';
import { SfeWorkOrderGroupsCreateRequestDTO } from './dto/sfeWorkOrderGroupsCreateRequestDTO.model';
import { SfeWorkOrderGroupsCreateResponseDTO } from './dto/sfeWorkOrderGroupsCreateResponseDTO.model';
import { CustomElementGetSaveDataForMultipleStepsRequestDTO } from './dto/customElementGetSaveDataForMultipleStepsRequestDTO.model';
import { SaveSfeGroupNotesRequestDTO } from './dto/saveSfeGroupNotesRequestDTO.model';
import { GetCustomElementsFromBothOpAndSpecInstResponseDTO } from './dto/getCustomElementsFromBothOpAndSpecInstResponseDTO.model';
import { GetOpStepsInfoListForGroupCreationRequestDTO } from './dto/getOpStepsInfoListForGroupCreationRequestDTO.model';
import { GetOpStepsInfoListForGroupCreationResponseDTO } from './dto/getOpStepsInfoListForGroupCreationResponseDTO.model';
import { SfeBatchLockRequestDTO } from './dto/sfeBatchLockRequestDTO.model';
import { GetSfeMultipleOperarionClockWarningDataResponseDTO } from './dto/getSfeMultipleOperarionClockWarningDataResponseDTO.model';
import { SFEWorkOrderListResponseDTO } from './dto/sFEWorkOrderListResponseDTO.model';
import { BatchInformationForWorkOrdersRequestDTO } from './dto/batchInformationForWorkOrdersRequestDTO.model';
import { GetOperationRecordResponseDTO } from './dto/getOperationRecordResponseDTO.model';
import { RiskManagementRequestDTO } from './dto/riskManagementRequestDTO.model';
import { RiskManagementResponseDTO } from './dto/riskManagementResponseDTO.model';
import { RskAuxiliaryDataResponseDTO } from './dto/rskAuxiliaryDataResponseDTO.model';
import { RskCustomDataGetRequestDTO } from './dto/rskCustomDataGetRequestDTO.model';
import { RskCustomDataGetResponseDTO } from './dto/rskCustomDataGetResponseDTO.model';
import { RskCustomDataSaveRequestDTO } from './dto/rskCustomDataSaveRequestDTO.model';
import { RskTypeResponseDTO } from './dto/rskTypeResponseDTO.model';
import { RskProcessStatusRequestDTO } from './dto/rskProcessStatusRequestDTO.model';
import { RskCreateOrUpdateResponseDTO } from './dto/rskCreateOrUpdateResponseDTO.model';
import { RskCreateOrUpdateRequestDTO } from './dto/rskCreateOrUpdateRequestDTO.model';
import { RskReverseRequestDTO } from './dto/rskReverseRequestDTO.model';
import { RskTypeToRptTypeRelListResponseDTO } from './dto/rskTypeToRptTypeRelListResponseDTO.model';
import { ReassignRskRequestDTO } from './dto/reassignRskRequestDTO.model';
import { RskTaskPlanListRequestDTO } from './dto/rskTaskPlanListRequestDTO.model';
import { RskTaskPlanListResponseDTO } from './dto/rskTaskPlanListResponseDTO.model';
import { RskDeleteRequestDTO } from './dto/rskDeleteRequestDTO.model';
import { SFQuerySetupResponseDTO } from './dto/sFQuerySetupResponseDTO.model';
import { SFQueryGetSavedResponseDTO } from './dto/sFQueryGetSavedResponseDTO.model';
import { SFQuerySaveMachineRequestDTO } from './dto/sFQuerySaveMachineRequestDTO.model';
import { SFQueryMachineResponseDTO } from './dto/sFQueryMachineResponseDTO.model';
import { AllowedModulesRequestDTO } from './dto/allowedModulesRequestDTO.model';
import { AllowedModulesResponseDTO } from './dto/allowedModulesResponseDTO.model';
import { MenuItemAccessRequestDTO } from './dto/menuItemAccessRequestDTO.model';
import { MenuGtAccessListResponseDTO } from './dto/menuGtAccessListResponseDTO.model';
import { SecurityGroupListRequestDTO } from './dto/securityGroupListRequestDTO.model';
import { SecurityGroupListResponseDTO } from './dto/securityGroupListResponseDTO.model';
import { CopyMenuItemAccessRequestDTO } from './dto/copyMenuItemAccessRequestDTO.model';
import { AcMenuItemListResponseDTO } from './dto/acMenuItemListResponseDTO.model';
import { SaveModuleAccessRequestDTO } from './dto/saveModuleAccessRequestDTO.model';
import { MenuItemAccessSaveResponceDTO } from './dto/menuItemAccessSaveResponceDTO.model';
import { SaveUpdateManufacturingPlanRequestDTO } from './dto/saveUpdateManufacturingPlanRequestDTO.model';
import { SaveUpdateManufacturingPlanResponseDTO } from './dto/saveUpdateManufacturingPlanResponseDTO.model';
import { CancelManufacturingaPlanRequestDTO } from './dto/cancelManufacturingaPlanRequestDTO.model';
import { CancelManufacturingaPlanResponseDTO } from './dto/cancelManufacturingaPlanResponseDTO.model';
import { ApplyPriorManufacturingPlanRequestDTO } from './dto/applyPriorManufacturingPlanRequestDTO.model';
import { ApplyPriorManufacturingPlanResponseDTO } from './dto/applyPriorManufacturingPlanResponseDTO.model';
import { GetManufacturingPlanReportRequestDTO } from './dto/getManufacturingPlanReportRequestDTO.model';
import { GetRouteCodeByPlanRequestDTO } from './dto/getRouteCodeByPlanRequestDTO.model';
import { RoutingStepRelationResponseDTO } from './dto/routingStepRelationResponseDTO.model';
import { RoutingDataRequestDTO } from './dto/routingDataRequestDTO.model';
import { RoutingDataResponseDTO } from './dto/routingDataResponseDTO.model';
import { ManufacturingPlanQueryListResponseDTO } from './dto/manufacturingPlanQueryListResponseDTO.model';
import { GetSummeryChagesForPlanRequestDTO } from './dto/getSummeryChagesForPlanRequestDTO.model';
import { GetSummeryChagesForPlanResponseDTO } from './dto/getSummeryChagesForPlanResponseDTO.model';
import { ManufacturingPlanAuditTrailRequestDTO } from './dto/manufacturingPlanAuditTrailRequestDTO.model';
import { ManufacturingPlanAuditTrailResponseDTO } from './dto/manufacturingPlanAuditTrailResponseDTO.model';
import { CreateUpdatePlanApprovalRequestDTO } from './dto/createUpdatePlanApprovalRequestDTO.model';
import { UpdateReadyForApprovalStatusRequestDTO } from './dto/updateReadyForApprovalStatusRequestDTO.model';
import { UpdateReadyForApprovalStatusResponseDTO } from './dto/updateReadyForApprovalStatusResponseDTO.model';
import { CancelPlanApprovalRequestDTO } from './dto/cancelPlanApprovalRequestDTO.model';
import { GPlanApprListRequestDTO } from './dto/gPlanApprListRequestDTO.model';
import { GPlanApprListResponseDTO } from './dto/gPlanApprListResponseDTO.model';
import { RoutingUpdateRequestDTO } from './dto/routingUpdateRequestDTO.model';
import { RoutingUpdateResponseDTO } from './dto/routingUpdateResponseDTO.model';
import { RoutingListRequestDTO } from './dto/routingListRequestDTO.model';
import { RoutingAuditListResponseDTO } from './dto/routingAuditListResponseDTO.model';
import { AmAuditToCommSaveOrDeleteRequestDTO } from './dto/amAuditToCommSaveOrDeleteRequestDTO.model';
import { AmAuditToPartGroupSaveOrDeleteRequestDTO } from './dto/amAuditToPartGroupSaveOrDeleteRequestDTO.model';
import { AmAuditToPartNumberSaveOrDeleteRequestDTO } from './dto/amAuditToPartNumberSaveOrDeleteRequestDTO.model';
import { AmAuditToProcessCodeSaveOrDeleteRequestDTO } from './dto/amAuditToProcessCodeSaveOrDeleteRequestDTO.model';
import { AuditIdentificationResponseDTO } from './dto/auditIdentificationResponseDTO.model';
import { AuditInitiateRequestDTO } from './dto/auditInitiateRequestDTO.model';
import { CreateOrUpdateAuditRequestDTO } from './dto/createOrUpdateAuditRequestDTO.model';
import { AuditTypeHistoryRequestDTO } from './dto/auditTypeHistoryRequestDTO.model';
import { AuditTypesRequestDTO } from './dto/auditTypesRequestDTO.model';
import { AmTypeToCaTypeListResponseDTO } from './dto/amTypeToCaTypeListResponseDTO.model';
import { UpdateAmTypeToCaTypeRequestDTO } from './dto/updateAmTypeToCaTypeRequestDTO.model';
import { AmTypeToCaTypeListRequestDTO } from './dto/amTypeToCaTypeListRequestDTO.model';
import { AmApprovalRequestDTO } from './dto/amApprovalRequestDTO.model';
import { AmApprovalResponseDTO } from './dto/amApprovalResponseDTO.model';
import { AuditResultAddRequestDTO } from './dto/auditResultAddRequestDTO.model';
import { CreateLinkedCAFromAMRequestDTO } from './dto/createLinkedCAFromAMRequestDTO.model';
import { CriteriaDetailsResponseDTO } from './dto/criteriaDetailsResponseDTO.model';
import { DeleteBlankResultRequestDTO } from './dto/deleteBlankResultRequestDTO.model';
import { ReassignAuditRequestDTO } from './dto/reassignAuditRequestDTO.model';
import { SavedCriteriaListRequestDTO } from './dto/savedCriteriaListRequestDTO.model';
import { UpdateBlankResultRequestDTO } from './dto/updateBlankResultRequestDTO.model';
import { UpdateCriteriaRequestDTO } from './dto/updateCriteriaRequestDTO.model';
import { ReassignAuditResponseDTO } from './dto/reassignAuditResponseDTO.model';
import { SavedCriteriaListResponseDTO } from './dto/savedCriteriaListResponseDTO.model';
import { SupplierMonthlyResultRequestDTO } from './dto/supplierMonthlyResultRequestDTO.model';
import { SupplierMonthlyResultResponseDTO } from './dto/supplierMonthlyResultResponseDTO.model';
import { ReassignCaRequestDTO } from './dto/reassignCaRequestDTO.model';
import { ReassignCaResponseDTO } from './dto/reassignCaResponseDTO.model';
import { CaTaskPlanUpdateDTO } from './dto/caTaskPlanUpdateDTO.model';
import { CalineCaCoListDTO } from './dto/calineCaCoListDTO.model';
import { GtCommCritHistRequestDTO } from './dto/gtCommCritHistRequestDTO.model';
import { GtCommCritHistResponseListDTO } from './dto/gtCommCritHistResponseListDTO.model';
import { GtCriteriaReqToolListRequestDTO } from './dto/gtCriteriaReqToolListRequestDTO.model';
import { GtCriteriaReqToolListResponseDTO } from './dto/gtCriteriaReqToolListResponseDTO.model';
import { WorkOrderQueryResponseDTO } from './dto/workOrderQueryResponseDTO.model';
import { GetSfeWorkOrderPriorityListResponseDTO } from './dto/getSfeWorkOrderPriorityListResponseDTO.model';
import { SaveWorkOrderDataRequestDTO } from './dto/saveWorkOrderDataRequestDTO.model';
import { SaveWorkOrderResponseDTO } from './dto/saveWorkOrderResponseDTO.model';
import { WorkOrderPreQueryResponseDTO } from './dto/workOrderPreQueryResponseDTO.model';
import { WorkOrderAssociatedPlanRequestDTO } from './dto/workOrderAssociatedPlanRequestDTO.model';
import { WorkOrderAssociatedPlanResponseDTO } from './dto/workOrderAssociatedPlanResponseDTO.model';
import { MassUpdateOrSaveSfePriorityRequsetDTO } from './dto/massUpdateOrSaveSfePriorityRequsetDTO.model';
import { MassUpdateOrSaveSfePriorityResponseDTO } from './dto/massUpdateOrSaveSfePriorityResponseDTO.model';
import { WoPickListRequestDTO } from './dto/woPickListRequestDTO.model';
import { WoPickListResponseDTO } from './dto/woPickListResponseDTO.model';
import { UpdateOrSaveSfePriorityRequestDTO } from './dto/updateOrSaveSfePriorityRequestDTO.model';
import { SfePriorityResponseDTO } from './dto/sfePriorityResponseDTO.model';
import { WorkOrderApprovalValidationRequestDTO } from './dto/workOrderApprovalValidationRequestDTO.model';
import { WorkOrderApprovalValidationResponseDTO } from './dto/workOrderApprovalValidationResponseDTO.model';
import { WorkOrderNotesRequestDTO } from './dto/workOrderNotesRequestDTO.model';
import { WorkOrderNotesResponseDTO } from './dto/workOrderNotesResponseDTO.model';
import { WoOpStepRelRequestDTO } from './dto/woOpStepRelRequestDTO.model';
import { WoOpStepRelResponseDTO } from './dto/woOpStepRelResponseDTO.model';
import { validatePartNumAndPopulateRequestDTO } from './dto/validatePartNumAndPopulateRequestDTO.model';
import { validatePartNumAndPopulateResponseDTO } from './dto/validatePartNumAndPopulateResponseDTO.model';
import { GetSfePriorityRequestDTO } from './dto/getSfePriorityRequestDTO.model';
import { GetWorkOrderOperationStepsForMassUpdateRequestDTO } from './dto/getWorkOrderOperationStepsForMassUpdateRequestDTO.model';
import { SFETraceableItemListResponseDTO } from './dto/sFETraceableItemListResponseDTO.model';
import { WOStatusRequestDTO } from './dto/wOStatusRequestDTO.model';
import { WOStatusResponseDTO } from './dto/wOStatusResponseDTO.model';
import { GetTransactionInFromSupplierListRequestDTO } from './dto/getTransactionInFromSupplierListRequestDTO.model';
import { GetTransactionInFromSupplierListResponseDTO } from './dto/getTransactionInFromSupplierListResponseDTO.model';
import { GetTransactionInFromTransferListRequestDTO } from './dto/getTransactionInFromTransferListRequestDTO.model';
import { GetTransactionInFromTransferListResponseDTO } from './dto/getTransactionInFromTransferListResponseDTO.model';
import { GetTransactionInByEmployeeListRequestDTO } from './dto/getTransactionInByEmployeeListRequestDTO.model';
import { GetTransactionInByEmployeeListResponseDTO } from './dto/getTransactionInByEmployeeListResponseDTO.model';
import { GetTransactionInFromCustomerListRequestDTO } from './dto/getTransactionInFromCustomerListRequestDTO.model';
import { GetTransactionInFromCustomerListResponseDTO } from './dto/getTransactionInFromCustomerListResponseDTO.model';
import { SaveGtTransactionInFromSupplierRequestDTO } from './dto/saveGtTransactionInFromSupplierRequestDTO.model';
import { SaveGtTransactionInFromSupplierResponseDTO } from './dto/saveGtTransactionInFromSupplierResponseDTO.model';
import { SaveGtTransactionInFromCustomerRequestDTO } from './dto/saveGtTransactionInFromCustomerRequestDTO.model';
import { SaveGtTransactionInFromCustomerResponseDTO } from './dto/saveGtTransactionInFromCustomerResponseDTO.model';
import { GtTransactionInByEmployeeResponseDTO } from './dto/gtTransactionInByEmployeeResponseDTO.model';
import { SaveGtTransactionInByEmployeeRequestDTO } from './dto/saveGtTransactionInByEmployeeRequestDTO.model';
import { SaveGtTransactionInTransferInResponseDTO } from './dto/saveGtTransactionInTransferInResponseDTO.model';
import { SaveGtTransactionInTransferInRequestDTO } from './service/saveGtTransactionInTransferInRequestDTO.model';
import { ConsumableTransactionRequestDTO } from './dto/consumableTransactionRequestDTO.model';
import { ConsumableTransactionResponsetDTO } from './dto/consumableTransactionResponseDTO.model';
import { SaveSpecificInstructionRequestDTO } from './dto/saveSpecificInstructionRequestDTO.model';
import { SaveSpecificInstructionResponseDTO } from './dto/saveSpecificInstructionResponseDTO.model';
import { SFEInstructionDataRequestDTO } from './dto/sFEInstructionDataRequestDTO.model';
import { SpecificInstructionQueryResponseDTO } from './dto/specificInstructionQueryResponseDTO.model';
import { GetSpecificInstructiosForPlanRequestDTO } from './dto/getSpecificInstructiosForPlanRequestDTO.model';
import { GetSpecificInstructiosForPlanResponseDTO } from './dto/getSpecificInstructiosForPlanResponseDTO.model';
import { snSetupResponseDTO } from './dto/snSetupResponseDTO.model';
import { DeleteSpecificInstructionRequestDTO } from './dto/deleteSpecificInstructionRequestDTO.model';
import { GetSpecInstOperationInfoResponseDTO } from './dto/getSpecInstOperationInfoResponseDTO.model';
import { GetSpecInstOperationInfoRequestDTO } from './dto/getSpecInstOperationInfoRequestDTO.model';
import { GetCustomElementRequestDTO } from './dto/getCustomElementRequestDTO.model';
import { GetCustomElementsResponseDTO } from './dto/getCustomElementsResponseDTO.model';
import { InspectionMemoRequestDTO } from './dto/inspectionMemoRequestDTO.model';
import { IpReverseRequestDTO } from './dto/ipReverseRequestDTO.model';
import { IpModifyKeyDataRequestDTO } from './dto/ipModifyKeyDataRequestDTO.model';
import { CharManagementSaveRequestDTO } from './dto/charManagementSaveRequestDTO.model';
import { CharManagementActivePartNumRelListRequestDTO } from './dto/charManagementActivePartNumRelListRequestDTO.model';
import { CharManagementActivePartNumRelListResponseDTO } from './dto/charManagementActivePartNumRelListResponseDTO.model';
import { CharManagementBubblesDTO } from './dto/charManagementBubblesDTO.model';
import { CharManagementAllBubblesRequestDTO } from './dto/charManagementAllBubblesRequestDTO.model';
import { CharManagementQueryResponseDTO } from './dto/charManagementQueryResponseDTO.model';
import { CharManagementQueryRequestDTO } from './dto/charManagementQueryRequestDTO.model';
import { ServerIpResponseDTO } from './dto/serverIpResponseDTO.model';
import { CharManagementDataRequestDTO } from './dto/charManagementDataRequestDTO.model';
import { CharManagementPartNumbersDTO } from './dto/charManagementPartNumbersDTO.model';
import { FailureModeEffectsRequestDTO } from './dto/failureModeEffectsRequestDTO.model';
import { FailureModeEffectsResponseDTO } from './dto/failureModeEffectsResponseDTO.model';
import { FmeAuxiliaryDataResponseDTO } from './dto/fmeAuxiliaryDataResponseDTO.model';
import { FmeCreateOrUpdateRequestDTO } from './dto/fmeCreateOrUpdateRequestDTO.model';
import { FmeCreateOrUpdateResponseDTO } from './dto/fmeCreateOrUpdateResponseDTO.model';
import { FmeCustomDataGetRequestDTO } from './dto/fmeCustomDataGetRequestDTO.model';
import { FmeCustomDataGetResponseDTO } from './dto/fmeCustomDataGetResponseDTO.model';
import { FmeCustomDataSaveRequestDTO } from './dto/fmeCustomDataSaveRequestDTO.model';
import { FmeDeleteRequestDTO } from './dto/fmeDeleteRequestDTO.model';
import { FmeProcessStatusRequestDTO } from './dto/fmeProcessStatusRequestDTO.model';
import { FmeReverseRequestDTO } from './dto/fmeReverseRequestDTO.model';
import { FmeTypeHistResponseDTO } from './dto/fmeTypeHistResponseDTO.model';
import { FmeTypeRequestDTO } from './dto/fmeTypeRequestDTO.model';
import { FmeTypeResponseDTO } from './dto/fmeTypeResponseDTO.model';
import { ReassignFmeRequestDTO } from './dto/reassignFmeRequestDTO.model';
import { FmeTypeToRptTypeRelListResponseDTO } from './dto/fmeTypeToRptTypeRelListResponseDTO.model';
import { RITransactListResponseDTO } from './dto/rITransactListResponseDTO.model';
import { RICriteriaRequestDTO } from './dto/rICriteriaRequestDTO.model';
import { RiRecordDeleteRequestDTO } from './dto/riRecordDeleteRequestDTO.model';
import { RIFirstArticleResponseDTO } from './dto/rIFirstArticleResponseDTO.model';
import { RICriteriaAuxRequestDTO } from './dto/rICriteriaAuxRequestDTO.model';
import { RIFirstArticleRequestDTO } from './dto/rIFirstArticleRequestDTO.model';
import { RiResultSaveRequestDTO } from './dto/riResultSaveRequestDTO.model';
import { RiResultSaveResponseDTO } from './dto/riResultSaveResponseDTO.model';
import { RIPurchaseDetailResponseDTO } from './dto/rIPurchaseDetailResponseDTO.model';
import { SiCreateBeginResponseDTO } from './dto/siCreateBeginResponseDTO.model';
import { RIListResponseDTO } from './dto/rIListResponseDTO.model';
import { FmeTypeSaveOrUpdateResponseDTO } from './dto/fmeTypeSaveOrUpdateResponseDTO.model';
import { FmeTypeSaveOrUpdateRequestDTO } from './dto/fmeTypeSaveOrUpdateRequestDTO.model';
import { FmeTypeHistListResponseDTO } from './dto/fmeTypeHistListResponseDTO.model';
import { FmeTypeDeleteRequestDTO } from './dto/fmeTypeDeleteRequestDTO.model';
import { GetAlternatePartListRequestDTO } from "./dto/getAlternatePartListRequestDTO.model";
import { GetAlternatePartListResponseDTO } from "./dto/getAlternatePartListResponseDTO.model";
import { CreateOrUpdateOpportunityCountRequestDTO } from './dto/createOrUpdateOpportunityCountRequestDTO.model';
import { SaveItemMasterMassUpdateRequestDTO } from "./dto/saveItemMasterMassUpdateRequestDTO.model";
import { CreateOrUpdateItemMasterHoldRequestDTO } from "./dto/createOrUpdateItemMasterHoldRequestDTO.model";
import { SaveItemMasterMassUpdateResponseDTO } from "./dto/saveItemMasterMassUpdateResponseDTO.model";
import { GetPnToOpeationRelListRequestDTO } from "./dto/getPnToOpeationRelListRequestDTO.model";
import { GetPnToOpeationRelListResponseDTO } from "./dto/getPnToOpeationRelListResponseDTO.model";
import { GetRelatedSegmentListResponseDTO } from './dto/getRelatedSegmentListResponseDTO.model';
import { SaveUpdateRelatedSegmentRequestDTO } from './dto/saveUpdateRelatedSegmentRequestDTO.model';
import { GetRelatedSegmentListRequestDTO } from "./dto/getRelatedSegmentListRequestDTO.model";
import { getBUObjectRequestDTO } from "./dto/getBUObjectRequestDTO.model";
import { BusinessUnitDTO } from "./dto/businessUnitDTO.model";
import { GetItemMasterUiConfigRequestDTO } from './dto/getItemMasterUiConfigRequestDTO.model';
import { GetItemMasterUiConfigResponseDTO } from "./dto/getItemMasterUiConfigResponseDTO.model";
import { GetIntervalControlRequestDTO } from "./dto/getIntervalControlRequestDTO.model";
import { GetIntervalControlResponseDTO } from "./dto/getIntervalControlResponseDTO.model";
import { SaveUpdateIntervalControlRequestDTO } from "./dto/saveUpdateIntervalControlRequestDTO.model";
import { SaveItemMasterRequestDTO } from "./dto/saveItemMasterRequestDTO.model";
import { CriteriaBaseRequestDTO } from './dto/criteriaBaseRequestDTO.model';
import { RiCommonCritUsageListResponseDTO } from './dto/riCommonCritUsageListResponseDTO.model';
import { SaveDeleteRiCommonCritRequestDTO } from './dto/saveDeleteRiCommonCritRequestDTO.model';
import { SiCreateBeginRequestDTO } from './dto/siCreateBeginRequestDTO.model';
import { PurchasingDetailListRequestDTO } from './dto/purchasingDetailListRequestDTO.model';
import { PurchasingDetailListResponseDTO } from './dto/purchasingDetailListResponseDTO.model';
import { PurchasingDetailClauseListRequestDTO } from './dto/purchasingDetailClauseListRequestDTO.model';
import { PurchasingDetailMassUpdateResponseDTO } from './dto/purchasingDetailMassUpdateResponseDTO.model';
import { PurchasingDetailMassUpdateRequestDTO } from './dto/purchasingDetailMassUpdateRequestDTO.model';
import { GRouteCodeResponseDTO } from './dto/gRouteCodeResponseDTO.model';
import { MenuItemAccessMapRequestDTO } from './dto/menuItemAccessMapRequestDTO.model';
import { MenuItemAccessMapResponseDTO } from './dto/menuItemAccessMapResponseDTO.model'
import { PartGroupUpdateRequestDTO } from './dto/partGroupUpdateRequestDTO.model';
import { PartGroupUpdateResponseDTO } from './dto/partGroupUpdateResponseDTO.model';
import { PurchasingDetailClauseListResponseDTO } from './dto/purchasingDetailClauseListResponseDTO.model';
import { RskCaTypeRelListRequestDTO } from './dto/rskCaTypeRelListRequestDTO.model';
import { RskCaTypeRelListResponseDTO } from './dto/rskCaTypeRelListResponseDTO.model';
import { RskCaTypeRelSaveUpdateRequestDTO } from './dto/rskCaTypeRelSaveUpdateRequestDTO.model';
import { RskCaTypeRelSaveUpdateResponseDTO } from './dto/rskCaTypeRelSaveUpdateResponseDTO.model';
import { RskProcessReportTypeRelListRequestDTO } from './dto/rskProcessReportTypeRelListRequestDTO.model';
import { RskProcessReportTypeRelListResponseDTO } from './dto/rskProcessReportTypeRelListResponseDTO.model';
import { RskTypeApprGroupRelListResponseDTO } from './dto/rskTypeApprGroupRelListResponseDTO.model';
import { RskTypeApprGroupRelUpdateSaveRequestDTO } from './dto/rskTypeApprGroupRelUpdateSaveRequestDTO.model';
import { RskTypeApprGroupRelUpdateSaveResponseDTO } from './dto/rskTypeApprGroupRelUpdateSaveResponseDTO.model';
import { RskTypeDeleteRequestDTO } from './dto/rskTypeDeleteRequestDTO.model';
import { RskTypeHistListResponseDTO } from './dto/rskTypeHistListResponseDTO.model';
import { RskTypePotAreaOfImpactResponseDTO } from './dto/rskTypePotAreaOfImpactResponseDTO.model';
import { RskTypePotAreaOfImpactUpdateSaveRequestDTO } from './dto/rskTypePotAreaOfImpactUpdateSaveRequestDTO.model';
import { RskTypePotAreaOfImpactUpdateSaveResponseDTO } from './dto/rskTypePotAreaOfImpactUpdateSaveResponseDTO.model';
import { RskTypeRelProcessReportTypeDeleteRequestDTO } from './dto/rskTypeRelProcessReportTypeDeleteRequestDTO.model';
import { RskTypeRelProcessReportTypeSaveUpdateRequestDTO } from './dto/rskTypeRelProcessReportTypeSaveUpdateRequestDTO.model';
import { RskTypeRelProcessReportTypeSaveUpdateResponseDTO } from './dto/rskTypeRelProcessReportTypeSaveUpdateResponseDTO.model';
import { RskTypeRequestDTO } from './dto/rskTypeRequestDTO.model';
import { RskTypeSaveOrUpdateRequestDTO } from './dto/rskTypeSaveOrUpdateRequestDTO.model';
import { RskTypeSaveOrUpdateResponseDTO } from './dto/rskTypeSaveOrUpdateResponseDTO.model';
import { AgentLogListResponseDTO } from './dto/agentLogListResponseDTO.model';
import { AgentsAdministrationRequestDTO } from './dto/agentsAdministrationRequestDTO.model';
import { AgentsAdministrationResponseDTO } from './dto/agentsAdministrationResponseDTO.model';
import { BusinessUnitListResponseDTO } from './dto/businessUnitListResponseDTO.model';
import { CpwwsgenericmoduleServiceClientBaseResponseDTO } from './dto/cpwwsgenericmoduleServiceClientBaseResponseDTO.model';
import { D365RestConnectionRequestDTO } from './dto/d365RestConnectionRequestDTO.model';
import { DbConnectionRequestDTO } from './dto/dbConnectionRequestDTO.model';
import { GetAgentMaintenanceGridColumnsRequestDTO } from './dto/getAgentMaintenanceGridColumnsRequestDTO.model';
import { GetAgentMaintenanceGridColumnsresponseDTO } from './dto/getAgentMaintenanceGridColumnsresponseDTO.model';
import { GetAgentMaintenanceGridDataRequestDTO } from './dto/getAgentMaintenanceGridDataRequestDTO.model';
import { GetAgentMaintenanceGridDataResponseDTO } from './dto/getAgentMaintenanceGridDataResponseDTO.model';
import { getToolForBuCreateRequestDTO } from './dto/getToolForBuCreateRequestDTO.model';
import { GSetupDTO } from './dto/gSetupDTO.model';
import { GSetupHistDTO } from "./dto/gSetupHistDTO.model";
import { MrpTypesResponseDTO } from './dto/mrpTypesResponseDTO.model';
import { MrpVersionsRequestDTO } from './dto/mrpVersionsRequestDTO.model';
import { MrpVersionsResponseDTO } from './dto/mrpVersionsResponseDTO.model';
import { RefreshSendAndCompleteResponseAndBUDTO } from './dto/refreshSendAndCompleteResponseAndBUDTO.model';
import { ResponseDTO } from './dto/responseDTO.model';
import { RestConnectionRequestDTO } from './dto/restConnectionRequestDTO.model';
import { SaveAgentGridMaintenanceDataRequestDTO } from './dto/saveAgentGridMaintenanceDataRequestDTO.model';
import { SaveOrUpdateBusinessUnitRequestDTO } from './dto/saveOrUpdateBusinessUnitRequestDTO.model';
import { SmtpConnectionTestRequestDTO } from './dto/smtpConnectionTestRequestDTO.model';
import { SoapConnectionRequestDTO } from './dto/soapConnectionRequestDTO.model';
import { TimeZoneListDTO } from './dto/timeZoneListDTO.model';
import { VersionInfoResponse } from './dto/versionInfoResponse.model';
import { CorrectHistListRequestDTO } from './dto/correctHistListRequestDTO.model';
import { CorrectHistListResponseDTO } from './dto/correctHistListResponseDTO.model';
import { CaApprovalsListRequestDTO } from './dto/caApprovalsListRequestDTO.model';
import { CaApprovalsListResponseDTO } from './dto/caApprovalsListResponseDTO.model';
import { CASortApprovalRequestDTO } from './dto/cASortApprovalRequestDTO.model';
import { CASortApprovalResponseDTO } from './dto/cASortApprovalResponseDTO.model';
import { CAApprovalCommentsRequestDTO } from './dto/cAApprovalCommentsRequestDTO.model';
import { CAApprovalCommentsResponseDTO } from './dto/cAApprovalCommentsResponseDTO.model';
import { GtTransSaveRequestDTO } from './dto/gtTransSaveRequestDTO.model';
import { GtTransSaveResponseDTO } from './dto/gtTransSaveResponseDTO.model';
import { GtAssetTransactionsResponseDTO } from './dto/gtAssetTransactionsResponseDTO.model';
import { GtCustTransRequestDTO } from './dto/gtCustTransRequestDTO.model';
import { GtCustTransResposesListDTO } from './dto/gtCustTransResposesListDTO.model';
import { SupplierRecoveryRequestDTO } from './dto/supplierRecoveryRequestDTO.model';
import { SupplierRecoveryList } from './dto/supplierRecoveryList.model';
import { SupplierRecoveryDocTypeResponseDTO } from './dto/supplierRecoveryDocTypeResponseDTO.model';
import { TimeLapseWarningDataResponseDTO } from './dto/timeLapseWarningDataResponseDTO.model';
import { GtToolFamilyListResponseDTO } from './dto/gtToolFamilyListResponseDTO.model';
import { PurchasingDetailClauseDeleteResponseDTO } from './dto/purchasingDetailClauseDeleteResponseDTO.model';
import { PurchasingDetailClauseDeleteRequestDTO } from './dto/purchasingDetailClauseDeleteRequestDTO.model';
import { PurchasingDetailClauseCreateResponseDTO } from './dto/purchasingDetailClauseCreateResponseDTO.model';
import { PurchasingDetailClauseCreateRequestDTO } from './dto/purchasingDetailClauseCreateRequestDTO.model';
import { PurchasingDetailUpdateResponseDTO } from './dto/purchasingDetailUpdateResponseDTO.model';
import { PurchasingDetailUpdateRequestDTO } from './dto/purchasingDetailUpdateRequestDTO.model';
import { PurchasingDetailAuditTrailResponseDTO } from './dto/purchasingDetailAuditTrailResponseDTO.model';
import { InspectionPlanRequestDTO } from './dto/inspectionPlanRequestDTO.model';
import { InspectionPlanResponseDTO } from './dto/inspectionPlanResponseDTO.model';
import { ShopFloorWorkOrderItem, ShopFloorOperationInfo, ShopFloorWorkOrderStep } from '../../components/shopFloorExecution/shopFloorExecution.types';
import { SecurityGroupSaveRequestDTO } from './dto/securityGroupSaveRequestDTO.model';
import { SecurityGroupSaveResponseDTO } from './dto/securityGroupSaveResponseDTO.model';
import { UpdateItemMasterUiConfigRequestDTO } from './dto/updateItemMasterUiConfigRequestDTO.model';
import { SecurityGroupQueryResponseDTO } from './dto/securityGroupQueryResponseDTO.model';
import { GtTransactionOutToSupResponseDTO } from './dto/gtTransactionOutToSupResponseDTO.model';
import { SaveGtTransactionOutRequestDTO } from './dto/saveGtTransactionOutRequestDTO.model';
import { GtTransactionOutByEmployeeResponseDTO } from './dto/gtTransactionOutByEmployeeResponseDTO.model';
import { GtTransactionOutToCustResponseDTO } from './dto/gtTransactionOutToCustResponseDTO.model';
import { GtTransactionOutToTransResponseDTO } from './dto/gtTransactionOutToTransResponseDTO.model';
import { DateOfExpectedReturnForGtCheckOutRequestDTO } from './dto/dateOfExpectedReturnForGtCheckOutRequestDTO.model';
import { DateOfExpectedReturnForGtCheckOutResponseDTO } from './dto/dateOfExpectedReturnForGtCheckOutResponseDTO.model';
import { GetToolsForLabelRequestDTO } from './dto/getToolsForLabelRequestDTO.model';
import { GetToolsForLabelResponseDTO } from './dto/getToolsForLabelResponseDTO.model';
import { SecGrpRelListRequestDTO } from './dto/secGrpRelListRequestDTO.model';
import { SecGrpToRskTypeRelResponseDTO } from './dto/secGrpToRskTypeRelResponseDTO.model';
import { SecGrpToRskTypeRelSaveRequestDTO } from './dto/secGrpToRskTypeRelSaveRequestDTO.model';
import { GetActiveTypeListRequestDTO } from './dto/getActiveTypeListRequestDTO.model';
import { ObjectListResponseDTO } from './dto/objectListResponseDTO.model';
import { SecGrpToSprTypeRelResponseDTO } from './dto/secGrpToSprTypeRelResponseDTO.model';
import { SecGrpToSprTypeRelSaveRequestDTO } from './dto/secGrpToSprTypeRelSaveRequestDTO.model';
import { SecGrpToLoginIdListRequestDTO } from './dto/secGrpToLoginIdListRequestDTO.model';
import { SecGrpToLoginIdListResponseDTO } from './dto/secGrpToLoginIdListResponseDTO.model';
import { SecGrpToNcTypeRelResponseDTO } from './dto/secGrpToNcTypeRelResponseDTO.model';
import { SecGrpToNcTypeRelSaveRequestDTO } from './dto/secGrpToNcTypeRelSaveRequestDTO.model';
import { SecGrpToGtTypeRelResponseDTO } from './dto/secGrpToGtTypeRelResponseDTO.model';
import { SecGrpToGtTypeRelSaveRequestDTO } from './dto/secGrpToGtTypeRelSaveRequestDTO.model';
import { SecGrpToFmeTypeRelSaveRequestDTO } from './dto/secGrpToFmeTypeRelSaveRequestDTO.model';
import { SecGrpToFmeTypeRelResponseDTO } from './dto/secGrpToFmeTypeRelResponseDTO.model';
import { SecGrpToDmTypeRelResponseDTO } from './dto/secGrpToDmTypeRelResponseDTO.model';
import { SecGrpToDmTypeRelSaveRequestDTO } from './dto/secGrpToDmTypeRelSaveRequestDTO.model';
import { SecGrpToDispCdRelResponseDTO } from './dto/secGrpToDispCdRelResponseDTO.model';
import { SecGrpToDispCdRelSaveRequestDTO } from './dto/secGrpToDispCdRelSaveRequestDTO.model';
import { SecGrpToCmTypeRelResponseDTO } from './dto/secGrpToCmTypeRelResponseDTO.model';
import { SecGrpToCmTypeRelSaveRequestDTO } from './dto/secGrpToCmTypeRelSaveRequestDTO.model';
import { SecGrpToChTypeRelResponseDTO } from './dto/secGrpToChTypeRelResponseDTO.model';
import { SecGrpToChTypeRelSaveRequestDTO } from './dto/secGrpToChTypeRelSaveRequestDTO.model';
import { SecGrpToCaTypeRelResponseDTO } from './dto/secGrpToCaTypeRelResponseDTO.model';
import { SecGrpToCaTypeRelSaveRequestDTO } from './dto/secGrpToCaTypeRelSaveRequestDTO.model';
import { SecGrpToApqTypeRelResponseDTO } from './dto/secGrpToApqTypeRelResponseDTO.model';
import { SecGrpToApqTypeRelSaveRequestDTO } from './dto/secGrpToApqTypeRelSaveRequestDTO.model';
import { SecGrpToApprRelListResponseDTO } from './dto/secGrpToApprRelListResponseDTO.model';
import { SecGrpToApprRelSaveRequestDTO } from './dto/secGrpToApprRelSaveRequestDTO.model';
import { SecGrpToAmTypeRelResponseDTO } from './dto/secGrpToAmTypeRelResponseDTO.model';
import { SecGrpToAmTypeRelSaveRequestDTO } from './dto/secGrpToAmTypeRelSaveRequestDTO.model';
import { SpcSubgroupListRequestDTO } from './dto/spcSubgroupListRequestDTO.model';
import { SpcSubgroupListResponseDTO } from './dto/spcSubgroupListResponseDTO.model';
import { SpcPointListRequestDTO } from './dto/spcPointListRequestDTO.model';
import { SpcPointListResponseDTO } from './dto/spcPointListResponseDTO.model';
import { CustomElementGetSaveDataForMultipleStepsResponseDTO } from './dto/customElementGetSaveDataForMultipleStepsResponseDTO.model';
import { SaveRiCommentRequestDTO } from './dto/saveRiCommentRequestDTO.model';
import { SaveRiCommentResponseDTO } from './dto/saveRiCommentResponseDTO.model';
import { SrReceiverUpdateRequestDTO } from './dto/srReceiverUpdateRequestDTO.model';
import { SrReceiverUpdateResponseDTO } from './dto/srReceiverUpdateResponseDTO.model';
import { RiTransactUpdateRequestDTO } from './dto/riTransactUpdateRequestDTO.model';
import { RiTransactUpdateResponseDTO } from './dto/riTransactUpdateResponseDTO.model';
import { PortalRequestDTO } from './dto/portalRequestDTO.model';
import { ValidateFieldsResponseDTO } from './dto/validateFieldsResponseDTO.model';
import { PersonnelToDeptNumRequestDTO } from './dto/personnelToDeptNumRequestDTO.model';
import { PersonnelToDeptNumResponseDTO } from './dto/personnelToDeptNumResponseDTO.model';
import { SaveClassSchedulingRequestDTO } from './dto/saveClassSchedulingRequestDTO.model';
import { TmClassHistRequestDTO } from './dto/tmClassHistRequestDTO.model';
import { TmClassHistResponseDTO } from './dto/tmClassHistResponseDTO.model';
import { TmClassListResponseDTO } from './dto/tmClassListResponseDTO.model';
import { UpdatePersonnelToSkillRecordsRequestDTO } from './dto/updatePersonnelToSkillRecordsRequestDTO.model';
import { UpdatePersonnelToSkillRecordsResponseDTO } from './dto/updatePersonnelToSkillRecordsResponseDTO.model';
import { CalineClsListDTO } from './dto/calineClsListDTO.model';
import { CaRequestDTO } from './dto/caRequestDTO.model';
import { CaActionHistoryListResponseDTO } from './dto/caActionHistoryListResponseDTO.model';
import { CaActionHistoryRequestDTO } from './dto/caActionHistoryRequestDTO.model';
import { CustomDataGetRequestDTO } from "./dto/customDataGetRequestDTO.model";
import { ItemMasterCustomDataGetResponseDTO } from "./dto/itemMasterCustomDataGetResponseDTO.model";
import { GetTcBomRecordsRequestDTO } from "./dto/getTcBomRecordsRequestDTO.model";
import { LowerLevelListResponseDTO } from "./dto/lowerLevelListResponseDTO.model";
import { UpdateTcBomRecordsRequestDTO } from "./dto/updateTcBomRecordsRequestDTO.model";
import { TestInspectListResponseDTO } from './dto/testInspectListResponseDTO.model';
import { TestInspectCreateSetupRequestDTO } from './dto/testInspectCreateSetupRequestDTO.model';
import { TestInspectCreateSetupResponseDTO } from './dto/testInspectCreateSetupResponseDTO.model';
import { SerialReworkRequestDTO } from './dto/serialReworkRequestDTO.model';
import { SerialReworkResponseDTO } from './dto/serialReworkResponseDTO.model';
import { SupplierFromReceiverRequestDTO } from './dto/supplierFromReceiverRequestDTO.model';
import { SupplierFromReceiverResponseDTO } from './dto/supplierFromReceiverResponseDTO.model';
import { ComponentRefDesFromBOMRequestDTO } from './dto/componentRefDesFromBOMRequestDTO.model';
import { ComponentRefDesFromBOMResponseDTO } from './dto/componentRefDesFromBOMResponseDTO.model';
import { ComponentPartFromBOMRequestDTO } from './dto/componentPartFromBOMRequestDTO.model';
import { ComponentPartFromBOMResponseDTO } from './dto/componentPartFromBOMResponseDTO.model';
import { OpenNcSnListRequestDTO } from './dto/openNcSnListRequestDTO.model';
import { OpenNcSnListResponseDTO } from './dto/openNcSnListResponseDTO.model';
import { TestInspectValidationRequestDTO } from './dto/testInspectValidationRequestDTO.model';
import { TestInspectValidationResponseDTO } from './dto/testInspectValidationResponseDTO.model';
import { TestInspectSaveRequestDTO } from './dto/testInspectSaveRequestDTO.model';
import { TestInspectSaveResponseDTO } from './dto/testInspectSaveResponseDTO.model';
import { ValidatePNReqestDTO } from './dto/validatePNReqestDTO.model';
import { FmeTypeApprGroupRelUpdateSaveRequestDTO } from './dto/fmeTypeApprGroupRelUpdateSaveRequestDTO.model';
import { FmeTypeApprGroupRelUpdateSaveResponseDTO } from './dto/fmeTypeApprGroupRelUpdateSaveResponseDTO.model';
import { FmeTypeApprGroupRelListResponseDTO } from './dto/fmeTypeApprGroupRelListResponseDTO.model';
import { FmeCaTypeRelListRequestDTO } from './dto/fmeCaTypeRelListRequestDTO.model';
import { FmeCaTypeRelListResponseDTO } from './dto/fmeCaTypeRelListResponseDTO.model';
import { FmeCaTypeRelSaveUpdateResponseDTO } from './dto/fmeCaTypeRelSaveUpdateResponseDTO.model';
import { FmeCaTypeRelSaveUpdateRequestDTO } from './dto/fmeCaTypeRelSaveUpdateRequestDTO.model';
import { FmeProcessReportTypeRelSaveUpdateResponseDTO } from './dto/fmeProcessReportTypeRelSaveUpdateResponseDTO.model';
import { FmeProcessReportTypeRelSaveUpdateRequestDTO } from './dto/fmeProcessReportTypeRelSaveUpdateRequestDTO.model';
import { FmeProcessReportTypeRelListResponseDTO } from './dto/fmeProcessReportTypeRelListResponseDTO.model';
import { FmeProcessReportTypeRelListRequestDTO } from './dto/fmeProcessReportTypeRelListRequestDTO.model';
import { FmeListResponseDTO } from './dto/fmeListResponseDTO.model';
import { FmeSubscriptionListRequestDTO } from './dto/fmeSubscriptionListRequestDTO.model';
import { FmeSubscriptionListResponseDTO } from './dto/fmeSubscriptionListResponseDTO.model';
import { FmeSubscriptionSaveUpdateRequestDTO } from './dto/fmeSubscriptionSaveUpdateRequestDTO.model';
import { FmeSubscriptionSaveUpdateResponseDTO } from './dto/fmeSubscriptionSaveUpdateResponseDTO.model';
import { FmeSubscriptionDeleteRequestDTO } from './dto/fmeSubscriptionDeleteRequestDTO.model';
import { FmeApprovalCommentsAttachRequestDTO } from './dto/fmeApprovalCommentsAttachRequestDTO.model';
import { FmeApprovalCommentsAttachResponseDTO } from './dto/fmeApprovalCommentsAttachResponseDTO.model';
import { FmeApprovalsCreateOrUpdateRequestDTO } from './dto/fmeApprovalsCreateOrUpdateRequestDTO.model';
import { FmeApprovalsCreateOrUpdateResponseDTO } from './dto/fmeApprovalsCreateOrUpdateResponseDTO.model';
import { FmeApprovalsListResponseDTO } from './dto/fmeApprovalsListResponseDTO.model';
import { FmeApprovalsListRequestDTO } from './dto/fmeApprovalsListRequestDTO.model';
import { FmeApprovalsListSaveRequestDTO } from './dto/fmeApprovalsListSaveRequestDTO.model';
import { FmeTaskPlanListRequestDTO } from './dto/fmeTaskPlanListRequestDTO.model';
import { FmeTaskPlanListResponseDTO } from './dto/fmeTaskPlanListResponseDTO.model';
import { FmeActionHistoryListRequestDTO } from './dto/fmeActionHistoryListRequestDTO.model';
import { FmeActionHistoryListResponseDTO } from './dto/fmeActionHistoryListResponseDTO.model';
import { FmeTaskPlanSaveRequestDTO } from './dto/fmeTaskPlanSaveRequestDTO.model';
import { FmeSaveMemoRequestDTO } from './dto/fmeSaveMemoRequestDTO.model';
import { FmeSaveMemoResponseDTO } from './dto/fmeSaveMemoResponseDTO.model';
import { RskApprovalCommentsAttachRequestDTO } from './dto/rskApprovalCommentsAttachRequestDTO.model';
import { RskApprovalCommentsAttachResponseDTO } from './dto/rskApprovalCommentsAttachResponseDTO.model';
import { RskApprovalsCreateOrUpdateRequestDTO } from './dto/rskApprovalsCreateOrUpdateRequestDTO.model';
import { RskApprovalsCreateOrUpdateResponseDTO } from './dto/rskApprovalsCreateOrUpdateResponseDTO.model';
import { RskApprovalsListRequestDTO } from './dto/rskApprovalsListRequestDTO.model';
import { RskApprovalsListResponseDTO } from './dto/rskApprovalsListResponseDTO.model';
import { RskTaskPlanSaveRequestDTO } from './dto/rskTaskPlanSaveRequestDTO.model';
import { RskApprovalListSaveRequestDTO } from './dto/rskApprovalListSaveRequestDTO.model';
import { RskActionHistoryListRequestDTO } from './dto/rskActionHistoryListRequestDTO.model';
import { RskActionHistoryListResponseDTO } from './dto/rskActionHistoryListResponseDTO.model';
import { RskSubscriptionListRequestDTO } from './dto/rskSubscriptionListRequestDTO.model';
import { RskSubscriptionListResponseDTO } from './dto/rskSubscriptionListResponseDTO.model';
import { RskSubscriptionSaveUpdateRequestDTO } from './dto/rskSubscriptionSaveUpdateRequestDTO.model';
import { RskSubscriptionSaveUpdateResponseDTO } from './dto/rskSubscriptionSaveUpdateResponseDTO.model';
import { RskSubscriptionDeleteRequestDTO } from './dto/rskSubscriptionDeleteRequestDTO.model';
import { RskListResponseDTO } from './dto/rskListResponseDTO.model';
import { GCustomerPartRequestDTO } from './dto/gCustomerPartRequestDTO.model';
import { GCustomerPartResponseDTO } from './dto/gCustomerPartResponseDTO.model';
import { SerialAssignRequestDTO } from './dto/serialAssignRequestDTO.model';
import { SerialAssignResponseDTO } from './dto/serialAssignResponseDTO.model';
import { TcBOMLowerRequestDTO } from './dto/tcBOMLowerRequestDTO.model';
import { SerialAssignGetRequestDTO } from './dto/serialAssignGetRequestDTO.model';
import { SerialAssignGetResponseDTO } from './dto/serialAssignGetResponseDTO.model';
import { CharManagementCompleteResponseDTO } from './dto/charManagementCompleteResponseDTO.model';
import { CharManagementDrawingUploadRequestDTO } from './dto/charManagementDrawingUploadRequestDTO.model';
import { UpdateHostOrganizationRequestDTO } from './dto/updateHostOrganizationRequestDTO.model';
import { AgentsAdministrationSaveRequestDTO } from './dto/agentsAdministrationSaveRequestDTO.model';
import { ResendErroredEmailRequest } from './dto/resendErroredEmailRequest.model';
import { EmailMsgResponseDTO } from './dto/emailMsgResponseDTO.model';
import { EmailMsgRequestDTO } from './dto/emailMsgRequestDTO.model';
import { ActiveDirectoryConnectionTestReqDTO } from './dto/activeDirectoryConnectionTestReqDTO.model';
import { ActiveDirectoryStgTableMapRespDTO } from './dto/activeDirectoryStgTableMapRespDTO.model';
import { ActiveDirectoryStgTableMapReqDTO } from './dto/activeDirectoryStgTableMapReqDTO.model';
import { GetAgentOverwriteSettingsResponseDTO } from './dto/getAgentOverwriteSettingsResponseDTO.model';
import { GetAgentOverwriteSettingsRequestDTO } from './dto/getAgentOverwriteSettingsRequestDTO.model';
import { FaiDTO } from './dto/faiDTO.model';
import { FaiListDTO } from './dto/faiListDTO.model';
import { IpRecordRequestDTO } from './dto/ipRecordRequestDTO.model';
import { IpRecordResponseDTO } from './dto/ipRecordResponseDTO.model';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from './dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteriaSpecificCalibrationResponseDTO } from './dto/gtCalCriteriaSpecificCalibrationResponseDTO.model';
import { GtCalCriteriahstRequestDTO } from './dto/gtCalCriteriahstRequestDTO.model';
import { GtCalCriteriahstResponseListDTO } from './dto/gtCalCriteriahstResponseListDTO.model';
import { CaTaskPlanTemplateRequestDTO } from './dto/caTaskPlanTemplateRequestDTO.model';
import { ProgramNcrApprovalDataResponseDTO } from './dto/programNcrApprovalDataResponseDTO.model';
import { ProgramNcrApprovalRelDeleteRequestDTO } from './dto/programNcrApprovalRelDeleteRequestDTO.model';
import { ProgramNcrApprovalRelSaveRequestDTO } from './dto/programNcrApprovalRelSaveRequestDTO.model';
import { ProjectNcrApprovalDataResponseDTO } from './dto/projectNcrApprovalDataResponseDTO.model';
import { ProjectNcrApprovalRelDeleteRequestDTO } from './dto/projectNcrApprovalRelDeleteRequestDTO.model';
import { ProjectNcrApprovalRelSaveRequestDTO } from './dto/projectNcrApprovalRelSaveRequestDTO.model';
import { RoutingListResponseDTO } from './dto/routingListResponseDTO.model';
import { GetOpenWorkOrdersResponseDTO } from './dto/getOpenWorkOrdersResponseDTO.model';
import { GetWorkOrderOperationStepsForMassUpdateResponseDTO } from './dto/getWorkOrderOperationStepsForMassUpdateResponseDTO.model';
import { MassUpdateRoutingWorkOrderRequestDTO } from './dto/massUpdateRoutingWorkOrderRequestDTO.model';
import { RiCustomDataSaveRequestDTO } from './dto/riCustomDataSaveRequestDTO.model';
import { RiMasterSaveRequestDTO } from './dto/riMasterSaveRequestDTO.model';
import { AssociatedInventoryResponseDTO } from './dto/associatedInventoryResponseDTO.model';
import { PartStatusRequestDTO } from './dto/partStatusRequestDTO.model';
import { PartStatusResponseDTO } from './dto/partStatusResponseDTO.model';
import { UpdateAssociatedInventoriesRequestDTO } from './dto/updateAssociatedInventoriesRequestDTO.model';
import { UpdateSiRecordTotalQtyRequestDTO } from './dto/updateSiRecordTotalQtyRequestDTO.model';
import { RiSkipLotRequestDTO } from './dto/riSkipLotRequestDTO.model';
import { RiRecordAuditListRequestDTO } from './dto/riRecordAuditListRequestDTO.model';
import { RiRecordAuditListResponseDTO } from './dto/riRecordAuditListResponseDTO.model';
import { RiTransactHistListResponseDTO } from './dto/riTransactHistListResponseDTO.model';
import { RiTransactHistListRequestDTO } from './dto/riTransactHistListRequestDTO.model';
import { AssociatedInventoryRequestDTO } from './dto/associatedInventoryRequestDTO.model';
import { RiMasterRequestDTO } from './dto/riMasterRequestDTO.model';
import { RiMasterResponseDTO } from './dto/riMasterResponseDTO.model';
import { SaveRiSubTierAssociationRequestDTO } from './dto/saveRiSubTierAssociationRequestDTO.model';
import { ReprocessForAutomationReqDTO } from './dto/reprocessForAutomationReqDTO.model';
import { ReprocessForAutomationRespDTO } from './dto/reprocessForAutomationRespDTO.model';
import { RiMassReassignRequestDTO } from './dto/riMassReassignRequestDTO.model';
import { RiMassReassignResponseDTO } from './dto/riMassReassignResponseDTO.model';
import { RiFaiRequestDTO } from './dto/riFaiRequestDTO.model';
import { RiFaiTransactRequestDTO } from './dto/riFaiTransactRequestDTO.model';
import { RiFaiTransactResponseDTO } from './dto/riFaiTransactResponseDTO.model';
import { RiFaiSaveUpdateDTO } from './dto/riFaiSaveUpdateDTO.model';
import { RiFaiResultDTO } from './dto/riFaiResultDTO.model';
import { ManufacturerRequestDTO } from './dto/manufacturerRequestDTO.model';
import { SubtierSupplierListResponseDTO } from './dto/subtierSupplierListResponseDTO.model';
import { SupplierListRequestDTO } from './dto/supplierListRequestDTO.model';
import { RiNcHistoryRequestDTO } from './dto/riNcHistoryRequestDTO.model';
import { RiNcHistoryResponseDTO } from './dto/riNcHistoryResponseDTO.model';
import { SelectSiRecordResponseDTO } from './dto/selectSiRecordResponseDTO.model';
import { SelectSiRecordRequestDTO } from './dto/selectSiRecordRequestDTO.model';
import { RICriteriaAuxResponseDTO } from './dto/rICriteriaAuxResponseDTO.model';
import { RICriteriaInsertRequestDTO } from './dto/rICriteriaInsertRequestDTO.model';
import { RIBlankCritInsertRequestDTO } from './dto/rIBlankCritInsertRequestDTO.model';
import { RIBlankCritModRequestDTO } from './dto/rIBlankCritModRequestDTO.model';
import { RIDeleteCriteriaRequestDTO } from './dto/rIDeleteCriteriaRequestDTO.model';
import { SaveRiNumCustomDataCalcHistRequestDTO } from './dto/saveRiNumCustomDataCalcHistRequestDTO.model';
import { RITransactSplitRequestDTO } from './dto/rITransactSplitRequestDTO.model';
import { ViewDPMResultsQueryRequestDTO } from './dto/viewDPMResultsQueryRequestDTO.model';
import { ViewDpmResultsQueryResponseDTO } from './dto/viewDpmResultsQueryResponseDTO.model';
import { IpRecordListResponseDTO } from './dto/ipRecordListResponseDTO.model';
import { IpRecordsByDpmSnRequestDTO } from './dto/ipRecordsByDpmSnRequestDTO.model';
import { LoggedInUsersRequestDTO } from './dto/loggedInUsersRequestDTO.model';
import { LoggedInUsersHistResponseDTO } from './dto/loggedInUsersHistResponseDTO.model';
import { LoggedInUsersResponseDTO } from './dto/loggedInUsersResponseDTO.model';
import { TraceElemTransactionsQueryRequestDTO } from './dto/traceElemTransactionsQueryRequestDTO.model';
import { TraceElemTransactionsQueryResponseDTO } from './dto/traceElemTransactionsQueryResponseDTO.model';
import { SnTransactionsResponseDTO } from './dto/snTransactionsResponseDTO.model';
import { SnTransactionsRequestDTO } from './dto/snTransactionsRequestDTO.model';
import { SnSpecInstructionsResponseDTO } from './dto/snSpecInstructionsResponseDTO.model';
import { SnSpecInstructionsRequestDTO } from './dto/snSpecInstructionsRequestDTO.model';
import { SnTransHistUpdateDelRequestDTO } from './dto/snTransHistUpdateDelRequestDTO.model';
import { TraceElementStatusQueryRequestDTO } from './dto/traceElementStatusQueryRequestDTO.model';
import { TraceElementStatusQueryResponseDTO } from './dto/traceElementStatusQueryResponseDTO.model';
import { TraceElementStatusUpdateDeleteRequestDTO } from './dto/traceElementStatusUpdateDeleteRequestDTO.model';
import { ExistingCriteriaRequestDTO } from './dto/existingCriteriaRequestDTO.model';
import { ExistingCriteriaResponseDTO } from './dto/existingCriteriaResponseDTO.model';
import { CopyGtCalCritsRequestDTO } from './dto/copyGtCalCritsRequestDTO.model';
import { TcCheckUlValidationRequestDTO } from './dto/tcCheckUlValidationRequestDTO.model';
import { TcCheckUlValidationResponseDTO } from './dto/tcCheckUlValidationResponseDTO.model';
import { TcInventoryUpdateRequestDTO } from './dto/tcInventoryUpdateRequestDTO.model';
import { TcLatestInventoryShelfLifeDataRequestDTO } from './dto/tcLatestInventoryShelfLifeDataRequestDTO.model';
import { TcLatestInventoryShelfLifeDataResponseDTO } from './dto/tcLatestInventoryShelfLifeDataResponseDTO.model';
import { TcShelfLifeUpdateDataRequestDTO } from './dto/tcShelfLifeUpdateDataRequestDTO.model';
import { TcShelfLifeUpdateDataResponseDTO } from './dto/tcShelfLifeUpdateDataResponseDTO.model';
import { TcmInventoryListMassCompeletionRequestDTO } from './dto/tcmInventoryListMassCompeletionRequestDTO.model';
import { ConfigHistReportRequestDTO } from './dto/configHistReportRequestDTO.model';
import { TraceableConfigurationSetupRequestDTO } from './dto/traceableConfigurationSetupRequestDTO.model';
import { TraceableConfigurationSetupResponseDTO } from './dto/traceableConfigurationSetupResponseDTO.model';
import { SnUpperLevelListRepsonseDTO } from './dto/snUpperLevelListRepsonseDTO.model';
import { TcCompletionApprovalRecordsRequestDTO } from './dto/tcCompletionApprovalRecordsRequestDTO.model';
import { TcMassApproveRequestDTO } from './dto/tcMassApproveRequestDTO.model';
import { TcMassApproveCompleteResponseDTO } from './dto/tcMassApproveCompleteResponseDTO.model';
import { TcMassCompleteRequestDTO } from './dto/tcMassCompleteRequestDTO.model';
import { TcLowerLevelListsForMassCompleteResponseDTO } from './dto/tcLowerLevelListsForMassCompleteResponseDTO.model';
import { TcLowerLevelListsForMassCompleteRequestDTO } from './dto/tcLowerLevelListsForMassCompleteRequestDTO.model';
import { TcmInventoryListResponseDTO } from './dto/tcmInventoryListResponseDTO.tipqaservices.model';
import { TcFilterResponseDTO } from './dto/tcFilterResponseDTO.model';
import { TcFilterRequestDTO } from './dto/tcFilterRequestDTO.model';
import { TraceableConfigurationLowerLevelAuditTrailRequestDTO } from './dto/traceableConfigurationLowerLevelAuditTrailRequestDTO.model';
import { UpdateSnUpperLevelRequestDTO } from './dto/updateSnUpperLevelRequestDTO.model';
import { UpdateSnUpperLevelResponseDTO } from './dto/updateSnUpperLevelResponseDTO.model';
import { TraceableConfigCustomDataResponseDTO } from './dto/traceableConfigCustomDataResponseDTO.model';
import { CustomElementTraceableConfigReqDTO } from './dto/customElementTraceableConfigReqDTO.model';
import { TraceableConfigCustomDataRequestDTO } from './dto/traceableConfigCustomDataRequestDTO.model';
import { TcGetRequestDTO } from './dto/tcGetRequestDTO.model';
import { ValidateLowerLevelResponseDTO } from './dto/validateLowerLevelResponseDTO.model';
import { ValidateLowerLevelRequestDTO } from './dto/validateLowerLevelRequestDTO.model';
import { UlLlDupCheckResponseDTO } from './dto/ulLlDupCheckResponseDTO.model';
import { TraceableConfigurationGetRequestDTO } from './dto/traceableConfigurationGetRequestDTO.model';
import { LowerLevelRowValidationResponseDTO } from './dto/lowerLevelRowValidationResponseDTO.model';
import { TraceableConfigurationPickListRequestDTO } from './dto/traceableConfigurationPickListRequestDTO.model';
import { TraceableConfigurationLowerLevelAuditTrailRepsonseDTO } from './dto/traceableConfigurationLowerLevelAuditTrailRepsonseDTO.model copy';
import { TraceableConfigurationUpperLevelAuditTrailRequestDTO } from './dto/traceableConfigurationUpperLevelAuditTrailRequestDTO.model copy';
import { TcGetLowerAuditRequestDTO } from './dto/tcGetLowerAuditRequestDTO.model';
import { TraceableIndenturedViewRequestDTO } from './dto/traceableIndenturedViewRequestDTO.model';
import { TraceableIndenturedViewResponseDTO } from './dto/traceableIndenturedViewResponseDTO.model';
import { traceableConfigurationCompleteRequestDTO } from './dto/traceableConfigurationCompleteRequestDTO.model';
import { TraceableConfigurationUpdateLowerLevelRequestDTO } from './dto/traceableConfigurationUpdateLowerLevelRequestDTO.model';
import { StandaloneTcCreateRequestDTO } from './dto/standaloneTcCreateRequestDTO.model';
import { UpdateSnSetupRequestDTO } from './dto/updateSnSetupRequestDTO.model';
import { SnParamsHistListResponseDTO } from './dto/snParamsHistListResponseDTO.model';
import { NcSerialListRequestDTO } from './dto/ncSerialListRequestDTO.model';
import { NcSerialListResponseDTO } from './dto/ncSerialListResponseDTO.model';
import { ExportTypeListResponseDTO } from './dto/exportTypeListResponseDTO.model';
import { BaseCursorRequestDTO } from './dto/baseCursorRequestDTO.model';
import { ExportImportLogsResponseDTO } from './dto/exportImportLogsResponseDTO.model';
import { BidCalculatorRequestDTO } from './dto/bidCalculatorRequestDTO.model';
import { BidCalculatorResponseDTO } from './dto/bidCalculatorResponseDTO.model';
import { GItemMasterPartInfoRequestDTO } from './dto/gItemMasterPartInfoRequestDTO.model';
import { GItemMasterPartInfoResponseDTO } from './dto/gItemMasterPartInfoResponseDTO.model';
import { SiCreateRequestDTO } from './dto/siCreateRequestDTO.model';
import { SiCreateResponseDTO } from './dto/siCreateResponseDTO.model';
import { SiIdentificationResponseDTO } from './dto/siIdentificationResponseDTO.model';
import { SiIdentificationRequestDTO } from './dto/siIdentificationRequestDTO.model';
import { SiRecordsRequestDTO } from './dto/siRecordsRequestDTO.model';
import { SiRecordsResponseDTO } from './dto/siRecordsResponseDTO.model';
import { PoClauseDetailRequestDTO } from './dto/poClauseDetailRequestDTO.model';
import { PoClauseDetailResponseDTO } from './dto/poClauseDetailResponseDTO.model';
import { SaveSourceInspectionRowRequestDTO } from './dto/saveSourceInspectionRowRequestDTO.model';
import { SaveSourceInspectionRowResponseDTO } from './dto/saveSourceInspectionRowResponseDTO.model';
import { SiStdLinesRequestDTO } from './dto/siStdLinesRequestDTO.model';
import { SiStdLinesResponseDTO } from './dto/siStdLinesResponseDTO.model';
import { SiListResponseDTO } from './dto/siListResponseDTO.model';
import { SiInitiateRequestDTO } from './dto/siInitiateRequestDTO.model';
import { SiInitiateResponseDTO } from './dto/siInitiateResponseDTO.model';
import { ReassignSiRequestDTO } from './dto/reassignSiRequestDTO.model';
import { ReassignSiResponseDTO } from './dto/reassignSiResponseDTO.model';
import { GetAmCommodityCodeToCommonCritListRequestDTO } from './dto/getAmCommodityCodeToCommonCritListRequestDTO.model';
import { GetAmCommodityCodeToCommonCritListResponseDTO } from './dto/getAmCommodityCodeToCommonCritListResponseDTO.model';
import { AmCommToCritSaveOrUpdateRequestDTO } from './dto/amCommToCritSaveOrUpdateRequestDTO.model';
import { ActiveWorkOrderRequestDTO } from './dto/activeWorkOrderRequestDTO.model';
import { ActiveWorkOrderResponseDTO } from './dto/activeWorkOrderResponseDTO.model';
import { AddMaterialAllocationToGridRequestDTO } from './dto/addMaterialAllocationToGridRequestDTO.model';
import { AddMaterialAllocationToGridResponseDTO } from './dto/addMaterialAllocationToGridResponseDTO.model';
import { DeleteMaterialAllocationRequestDTO } from './dto/deleteMaterialAllocationRequestDTO.model';
import { SaveMaterialAllocationRequestDTO } from './dto/saveMaterialAllocationRequestDTO.model';
import { GtPwadminRequestDTO } from './dto/gtPwadminRequestDTO.model';
import { GtMenuItemAccessRequestDTO } from './dto/gtMenuItemAccessRequestDTO.model';
import { MenuItemAccessMapRespDTO } from './dto/menuItemAccessMapRespDTO.model';
import { UpdateLanguagePreferanceRequestDTO } from './dto/updateLanguagePreferanceRequestDTO.model';
import { UpdateLanguagePreferanceResponseDTO } from './dto/updateLanguagePreferanceResponseDTO.model';
import { GtIntervalResultRequestDTO } from './dto/gtIntervalResultRequestDTO.model';
import { GtIntervalResultResponseListDTO } from './dto/gtIntervalResultResponseListDTO.model';
import { SaveGtIntervalResultRequestDTO } from './dto/saveGtIntervalResultRequestDTO.model';
import { DMViewerBUResponseDTO } from './dto/dMViewerBUResponseDTO.model';
import { GetWarehouseItemRelationListRequestDTO } from './dto/getWarehouseItemRelationListRequestDTO.model';
import { GetWarehouseItemRelationListResponseDTO } from './dto/getWarehouseItemRelationListResponseDTO.model';
import { WarehouseMassUpdateRequestDTO } from './dto/warehouseMassUpdateRequestDTO.model';
import {CreateLogEventRequestDTO} from "./dto/createLogEventRequestDTO.model";
import {LogEventSummaryListRequestDTO} from "./dto/logEventSummaryListRequestDTO.model";
import {LogEventSummaryListResponseDTO} from "./dto/logEventSummaryListResponseDTO.model";
import {EventAuditAtRevisionRequestDTO} from "./dto/eventAuditAtRevisionRequestDTO.model";
import {EventAuditAtRevisionResponseDTO} from "./dto/eventAuditAtRevisionResponseDTO.model";
import {LogEventListRequestDTO} from "./dto/logEventListRequestDTO.model";
import {LogEventListResponseDTO} from "./dto/logEventListResponseDTO.model";
import { SupplierDashboardRequestDTO } from './dto/supplierDashboardRequestDTO.model';
import { SupplierDashboardReponseDTO } from './dto/supplierDashboardReponseDTO.model';
import { SFSWorkListQueryRequestDTO } from './dto/sFSWorkListQueryRequestDTO.model';
import { SFSWorkListQueryResponseDTO } from './dto/sFSWorkListQueryResponseDTO.model';
import { WorkOrderSerialsAndStatusRequestDTO } from './dto/workOrderSerialsAndStatusRequestDTO.model';
import { WorkOrderSerialsAndStatusResponseDTO } from './dto/workOrderSerialsAndStatusResponseDTO.model';
import { AllowedBusinessUnitList } from './dto/allowedBusinessUnitList.model';
import { ColumnListResponseDTO } from './dto/columnListResponseDTO.model';
import { DashboardQueryDTO } from './dto/dashboardQueryDTO.model';
import { ChartDTO } from './dto/chartDTO.model';
import { SQMDashboardPrefsDTO } from './dto/sQMDashboardPrefsDTO.model';
import { UserSavedQueryResponseDTO } from './dto/userSavedQueryResponseDTO.model';
import { DashboardCountRequestDTO } from './dto/dashboardCountRequestDTO.model';
import { DashboardCountResponseDTO } from './dto/dashboardCountResponseDTO.model';
import { DefaultDashboardNotificationTemplateDTO } from './dto/defaultDashboardNotificationTemplateDTO.model';
import { TestQueryRequestDTO } from './dto/testQueryRequestDTO.model';
import { TestQueryResponseDTO } from './dto/testQueryResponseDTO.model';
import { GDashboardConfigWebQuery } from './util/gDashboardConfigWebQuery.model';
import { DashboardResponseDTO } from './dto/dashboardResponseDTO.model';
import { DashboardDrillDownDTO } from './dto/dashboardDrillDownDTO.model';
import { SupervisedLoginIdRequestDTO } from './dto/supervisedLoginIdRequestDTO.model';
import { SupervisedLoginIdResponseDTO } from './dto/supervisedLoginIdResponseDTO.model';
import { DashboardTrendDataListResponseDTO } from './dto/dashboardTrendDataListResponseDTO.model';
import { DashboardUserTrendDeleteRequestDTO } from './dto/dashboardUserTrendDeleteRequestDTO.model';
import { DeviceApprovalRequestDTO } from './dto/deviceApprovalRequestDTO.model';
import { DeviceApprovalResponseDTO } from './dto/deviceApprovalResponseDTO.model';
import { ApproveDeviceApprovalRequestDTO } from './dto/approveDeviceApprovalRequestDTO.model';
import { UpdateDrillDownOperationsRequestDTO } from './dto/updateDrillDownOperationsRequestDTO.model';
import { CopyWizardGtmasterRecordsSaveRequestDTO } from './dto/copyWizardGtmasterRecordsSaveRequestDTO.model';
import { CopyWizardGtmasterRecordsSaveResponseDTO } from './dto/copyWizardGtmasterRecordsSaveResponseDTO.model';
import { GtCustomDataGetRequestDTO } from './dto/gtCustomDataGetRequestDTO.model';
import { GtCustomDataGetResponseDTO } from './dto/gtCustomDataGetResponseDTO.model';
import { GtCustomDataSaveRequestDTO } from './dto/gtCustomDataSaveRequestDTO.model';
import { GtMasterHistRequestDTO } from './dto/gtMasterHistRequestDTO.model';
import { GtMasterHistResponseListDTO } from './dto/gtMasterHistResponseListDTO.model';
import { GTMasterMassUpdateRequestDTO } from './dto/gTMasterMassUpdateRequestDTO.model';
import { GtAssetToStockRoomResponseDTO } from './dto/gtAssetToStockRoomResponseDTO.model';
import { GtTestStaionAuditTrailResponseDTO } from './dto/gtTestStaionAuditTrailResponseDTO.model';
import { GtTestStationAuditRequestDTO } from './dto/gtTestStationAuditRequestDTO.model';
import { GtTstStationRequestDTO } from './dto/gtTstStationRequestDTO.model';
import { GtTstStationResponseListDTO } from './dto/gtTstStationResponseListDTO.model';
import { GtTstStationRequestListDTO } from './dto/gtTstStationRequestListDTO.model';
import { GtStdUsedResponeListDTO } from './dto/gtStdUsedResponeListDTO.model';
import { GtStdUsedRequestListDTO } from './dto/gtStdUsedRequestListDTO.model';
import { GtStdUsedRequestDTO } from './dto/gtStdUsedRequestDTO.model';
import { GtMasterUsageResponseListDTO } from './dto/gtMasterUsageResponseListDTO.model';
import { GtMasterUsageRequestDTO } from './dto/gtMasterUsageRequestDTO.model';
import { RiCriteriaMultiReqToolListRequestDTO } from './dto/riCriteriaMultiReqToolListRequestDTO.model';
import { RiAssetUsageListSaveRequestDTO } from './dto/riAssetUsageListSaveRequestDTO.model';
import { RIAssetUsageListResponseDTO } from './dto/rIAssetUsageListResponseDTO.model';
import { IpAssetUsageListSaveRequestDTO } from './dto/ipAssetUsageListSaveRequestDTO.model';
import { IpAssetUsageListResponseDTO } from './dto/ipAssetUsageListResponseDTO.model';
import { GtAssetUsageListSaveDeleteRequestDTO } from './dto/gtAssetUsageListSaveDeleteRequestDTO.model';
import { GtAssetUsageListResponseDTO } from './dto/gtAssetUsageListResponseDTO.model';
import { DeleteMultipleAssetsRecordedRequestDTO } from './dto/deleteMultipleAssetsRecordedRequestDTO.model';
import { DeleteAssetsListRequestDTO } from './dto/deleteAssetsListRequestDTO.model';
import { GtResultToolUsageHistRequestDTO } from './dto/gtResultToolUsageHistRequestDTO.model';
import { GtResultToolUsageHistResponseDTO } from './dto/gtResultToolUsageHistResponseDTO.model';
import { IpResultToolUsageHistRequestDTO } from './dto/ipResultToolUsageHistRequestDTO.model';
import { IpResultToolUsageHistResponseDTO } from './dto/ipResultToolUsageHistResponseDTO.model';
import { RiResultToolUsageHistRequestDTO } from './dto/riResultToolUsageHistRequestDTO.model';
import { RiResultToolUsageHistResponseDTO } from './dto/riResultToolUsageHistResponseDTO.model';
import { GetInspToLotQtyListRequestDTO } from './dto/getInspToLotQtyListRequestDTO.model';
import { GetInspToLotQtyListResponseDTO } from './dto/getInspToLotQtyListResponseDTO.model';
import { InspToLotQtySaveOrUpdateRequestDTO } from './dto/inspToLotQtySaveOrUpdateRequestDTO.model';
import {TraceableIndenturedListsRequestDTO} from "./dto/traceableIndenturedListsRequestDTO.model";
import {updateGSerialAssignRequestDTO} from "./dto/updateGSerialAssignRequestDTO.model";
import {updateGSerialAssignResponse} from "./dto/updateGSerialAssignResponse.model";
import {TraceableIndenturedListsResponseDTO} from "./dto/traceableIndenturedListsResponseDTO.model";
import { DuplicateSrCategoryResponseDTO } from './dto/duplicateSrCategoryResponseDTO.model';
import { SrCategoryRequestDTO } from './dto/srCategoryRequestDTO.model';
import { SrCategoryResponseDTO } from './dto/srCategoryResponseDTO.model';
import { SrCategoryUpdateRequestDTO } from './dto/srCategoryUpdateRequestDTO.model';
import { SrCategoryUpdateResponseDTO } from './dto/srCategoryUpdateResponseDTO.model';
import { SupplierListResponseDTO } from './dto/supplierListResponseDTO.model';
import { SupplierSiteCodeRequestDTO } from './dto/supplierSiteCodeRequestDTO.model';
import { SupplierSiteCodeListDTO } from './dto/supplierSiteCodeListDTO.model';
import { BaseSupplierRequestDTO } from './dto/baseSupplierRequestDTO.model';
import { SmCreateOrUpdateResponseDTO } from './dto/smCreateOrUpdateResponseDTO.model';
import { SmCreateOrUpdateRequestDTO } from './dto/smCreateOrUpdateRequestDTO.model';
import { SrCustomDataGetResponseDTO } from './dto/srCustomDataGetResponseDTO.model';
import { SrCustomDataGetRequestDTO } from './dto/srCustomDataGetRequestDTO.model';
import { SubtierSupplierResponseDTO } from './dto/subtierSupplierResponseDTO.model';
import { SrQICRanksPreviewRequestDTO } from './dto/srQICRanksPreviewRequestDTO.model';
import { SrQICRanksPreviewResponseDTO } from './dto/srQICRanksPreviewResponseDTO.model';
import { SupplierStatusListResponseDTO } from './dto/supplierStatusListResponseDTO.model';
import { SupplierStatusUpdateRequestDTO } from './dto/supplierStatusUpdateRequestDTO.model';
import { GBusinessUnitResponseDTO } from './dto/gBusinessUnitResponseDTO.model';
import { GDmVendorRelResultDTO } from './dto/gDmVendorRelResultDTO.model';
import { GVendorRequestDTO } from './dto/gVendorRequestDTO.model';
import { GVendorResultDTO } from './dto/gVendorResultDTO.model';
import { PartStatusListResponseDTO } from './dto/partStatusListResponseDTO.model';
import { PartStatusMassUpdateRequestDTO } from './dto/partStatusMassUpdateRequestDTO.model';
import { PartStatusMassUpdateResponseDTO } from './dto/partStatusMassUpdateResponseDTO.model';
import { PartStatusSaveRequestDTO } from './dto/partStatusSaveRequestDTO.model';
import { PartValidateRequestDTO } from './dto/partValidateRequestDTO.model';
import { ProcessCapabilityUpdateRequestDTO } from './dto/processCapabilityUpdateRequestDTO.model';
import { ProcessCapabilityUpdateResponseDTO } from './dto/processCapabilityUpdateResponseDTO.model';
import { SrCommodityStatusListResponseDTO } from './dto/srCommodityStatusListResponseDTO.model';
import { SrCommodityStatusMassUpdateRequestDTO } from './dto/srCommodityStatusMassUpdateRequestDTO.model';
import { SrCommodityStatusMassUpdateResponseDTO } from './dto/srCommodityStatusMassUpdateResponseDTO.model';
import { SrCommodityStatusRequestDTO } from './dto/srCommodityStatusRequestDTO.model';
import { SrCommodityStatusSaveRequestDTO } from './dto/srCommodityStatusSaveRequestDTO.model';
import { SrCommodityStatusSaveResponseDTO } from './dto/srCommodityStatusSaveResponseDTO.model';
import { SrPnCertListDTO } from './dto/srPnCertListDTO.model';
import { SrPnCertParamsResponseDTO } from './dto/srPnCertParamsResponseDTO.model';
import { SrQICRanksAuditRequestDTO } from './dto/srQICRanksAuditRequestDTO.model';
import { SrQICRanksAuditResponseDTO } from './dto/srQICRanksAuditResponseDTO.model';
import { SrQICRanksRequestDTO } from './dto/srQICRanksRequestDTO.model';
import { SrQICRanksResponseDTO } from './dto/srQICRanksResponseDTO.model';
import { SrQICRanksSaveRequestDTO } from './dto/srQICRanksSaveRequestDTO.model';
import { SrQICRanksSaveResponseDTO } from './dto/srQICRanksSaveResponseDTO.model';
import { SupplierPartCertificationListDTO } from './dto/supplierPartCertificationListDTO.model';
import { SupplierProcessCapabilityListResponseDTO } from './dto/supplierProcessCapabilityListResponseDTO.model';
import { ResultAndMessage } from './util/resultAndMessage.model';
import { SubtierSupplierAddDTO } from './dto/subtierSupplierAddDTO.model';
import { SiteDetailsCreateOrUpdateRequestDTO } from './dto/siteDetailsCreateOrUpdateRequestDTO.model';
import { SiteDetailsCreateOrUpdateResponseDTO } from './dto/siteDetailsCreateOrUpdateResponseDTO.model';
import { SrCustomDataSaveRequestDTO } from './dto/srCustomDataSaveRequestDTO.model';
import { SiteDetailsRequestDTO } from './dto/siteDetailsRequestDTO.model';
import { SiteDetailsResultDTO } from './dto/siteDetailsResultDTO.model';
import { SiteDetailsListResultDTO } from './dto/siteDetailsListResultDTO.model';
import { SubtierSupplierDeleteDTO } from './dto/subtierSupplierDeleteDTO.model';
import { VendorReportSetupResponseDTO } from './dto/vendorReportSetupResponseDTO.model';
import { VendorReportSetupRequestDTO } from './dto/vendorReportSetupRequestDTO.model';
import { VendorReportSetupSaveRequestDTO } from './dto/vendorReportSetupSaveRequestDTO.model';
import { VendorReportSetupSaveResponseDTO } from './dto/vendorReportSetupSaveResponseDTO.model';
import { VendorSurveyRequestDTO } from './dto/vendorSurveyRequestDTO.model';
import { VendorSurveyResponseDTO } from './dto/vendorSurveyResponseDTO.model';
import { VendorSurveyCreateOrUpdateRequestDTO } from './dto/vendorSurveyCreateOrUpdateRequestDTO.model';
import { VendorSurveyCreateOrUpdateResponseDTO } from './dto/vendorSurveyCreateOrUpdateResponseDTO.model';
import { SupplierRatingDTO } from './dto/supplierRatingDTO.model';
import { SupplierRatingHistoryRequestDTO } from './dto/supplierRatingHistoryRequestDTO.model';
import { SupplierRatingListDTO } from './dto/supplierRatingListDTO.model';
import { BaseSupplierChildHistoryRequestDTO } from './dto/baseSupplierChildHistoryRequestDTO.model';
import { BaseSupplierHistoryListResponseDTO } from './dto/baseSupplierHistoryListResponseDTO.model';
import { BaseSupplierHistoryRequestDTO } from './dto/baseSupplierHistoryRequestDTO.model';
import { SiteDetailsReactivateRequestDTO } from './dto/siteDetailsReactivateRequestDTO.model';
import { Ca6MPopupDataDTO } from './dto/ca6MPopupDataDTO.model';
import { caSupplierRecoverySaveRequestDTO } from './dto/caSupplierRecoverySaveRequestDTO.model';
import { CaSupplierRecoveryDataDTO } from './dto/caSupplierRecoveryDataDTO.model';
import { GtProcessResponseDTO } from './dto/gtProcessResponseDTO.model';
import { SaveUpdateGtProcessRequestDTO } from './dto/saveUpdateGtProcessRequestDTO.model';
import { GtProcessSelectionValidationRequestDTO } from './dto/gtProcessSelectionValidationRequestDTO.model';
import { GtProcessSelectionValidationResponseDTO } from './dto/gtProcessSelectionValidationResponseDTO.model';
import { GtProcessRequestDTO } from './dto/gtProcessRequestDTO.model';
import { GtReverseRequestDTO } from './dto/gtReverseRequestDTO.model';
import { SkillLevelListByLogInIdRequestDTO } from './dto/skillLevelListByLogInIdRequestDTO.model';
import { SkillLevelListByLoginIdResponseDTO } from './dto/skillLevelListByLoginIdResponseDTO.model';
import { DeleteGtProcessRowRequestDTO } from './dto/deleteGtProcessRowRequestDTO.model';
import { GtProcessResponseListDTO } from './dto/gtProcessResponseListDTO.model';
import { GtStockRoomListResponse } from './dto/gtStockRoomListResponse.model';
import { GtCalResultRequestDTO } from './dto/gtCalResultRequestDTO.model';
import { GtCalResultResponseDTO } from './dto/gtCalResultResponseDTO.model';
import { StandardToolUsedResponseList } from './dto/standardToolUsedResponseList.model';
import { GtProcCalibPmResultsRequestDTO } from './dto/gtProcCalibPmResultsRequestDTO.model';
import { StandardToolUsedHistoryResponseDTO } from './dto/standardToolUsedHistoryResponseDTO.model';
import { GtCalibStdToolSaveUpdateRequestDTO } from './dto/gtCalibStdToolSaveUpdateRequestDTO.model';
import { GtUpdateCaliResultsRequestDTO } from './dto/gtUpdateCaliResultsRequestDTO.model';
import { GtProcCalibResultsResponseDTO } from './dto/gtProcCalibResultsResponseDTO.model';
import { GtPrevMaintSchedulingResponseDTO } from './dto/gtPrevMaintSchedulingResponseDTO.model';
import { TcmHostInventoryListResponseDTO } from './dto/tcmHostInventoryListResponseDTO.model';
import { PersonnelToSkillRelationQueryResponseDTO } from './dto/personnelToSkillRelationQueryResponseDTO.model';
import { PersonnelToSkillRelationSaveUpdateDelRequestDTO } from './dto/personnelToSkillRelationSaveUpdateDelRequestDTO.model';
import { SkillsTestResultsResponseDTO } from './dto/skillsTestResultsResponseDTO.model';
import { EmployeeToSkillRelationHistoryResponseDTO } from './dto/employeeToSkillRelationHistoryResponseDTO.model';
import { ServerLogResponseDTO } from './dto/serverLogResponseDTO.model';
import { ServerLogRequestDTO } from './dto/serverLogRequestDTO.model';
import { EmailWithAttachmentSendDTO } from './dto/emailWithAttachmentSendDTO.model';
import { TestInspectDefectCodeListRequestDTO } from './dto/testInspectDefectCodeListRequestDTO.model';
import { TestInspectDefectCodeResponseDTO } from './dto/testInspectDefectCodeResponseDTO.model';
import { TestInspectSerialResponseDTO } from './dto/testInspectSerialResponseDTO.model';
import { TestInspectSerialRequestDTO } from './dto/testInspectSerialRequestDTO.model';
import { CustomElementCreateResponseDTO } from './dto/customElementCreateResponseDTO.model';
import { CustomElementDeleteReactivateRequestDTO } from './dto/customElementDeleteReactivateRequestDTO.model';
import { CustomElementDeleteReactivateResponseDTO } from './dto/customElementDeleteReactivateResponseDTO.model';
import { CustomElementGetByPkDTO } from './dto/customElementGetByPkDTO.model';
import { CustomElementResponseDTO } from './dto/customElementResponseDTO.model';
import { CustomElementAuditTrailRequestDTO } from './dto/customElementAuditTrailRequestDTO.model';
import { DataSegmentAuditTrailDTO } from './dto/dataSegmentAuditTrailDTO.model';
import { SfeSpcDataEntryUpdateRequestDTO } from './dto/sfeSpcDataEntryUpdateRequestDTO.model';
import { SfeSpcDataEntryUpdateResponseDTO } from './dto/sfeSpcDataEntryUpdateResponseDTO.model';
import { QFieldDTO } from './dto/qFieldDTO.model';
import { GDashboardConfigListForCreateResponseDTO } from './dto/gDashboardConfigListForCreateResponseDTO.model';
import { DashboardUserTrendInsertRequestDTO } from './dto/dashboardUserTrendInsertRequestDTO.model';
import { RefreshDataRequestDTO } from './dto/refreshDataRequestDTO.model';
import { ReorderDashboardTrendRequestDTO } from './dto/reorderDashboardTrendRequestDTO.model';
import { SaveChartOrdersInGDashboardUserWebRequestDTO } from './dto/saveChartOrdersInGDashboardUserWebRequestDTO.model';
import { AccessControlModuleResponseDTO } from './dto/accessControlModuleResponseDTO.model';
import { AmPwadminResponseDTO } from './dto/amPwadminResponseDTO.model';
import { SaveTrainingManagementModuleDTO } from './dto/saveTrainingManagementModuleDTO.model';
import { SaveSupplierRatingModuleDTO } from './dto/saveSupplierRatingModuleDTO.model';
import { SaveStatisticalProcessControlModuleDTO } from './dto/saveStatisticalProcessControlModuleDTO.model';
import { FmePwAdminResponseDTO } from './dto/fmePwAdminResponseDTO.model';
import { GtPwadminResponseDTO } from './dto/gtPwadminResponseDTO.model';
import { MdPwadminResponseDTO } from './dto/mdPwadminResponseDTO.model';
import { SFEDashboardOperatorRequestDTO } from './dto/sFEDashboardOperatorRequestDTO.model';
import { SFEDashboardOperatorResponseDTO } from './dto/sFEDashboardOperatorResponseDTO.model';
import { SFEDashboardRecentActivityRequestDTO } from './dto/sFEDashboardRecentActivityRequestDTO.model';
import { SFEDashboardRecentActivityResponseDTO } from './dto/sFEDashboardRecentActivityResponseDTO.model';
import { SFEDashboardNcActivityResponseDTO } from './dto/sFEDashboardNcActivityResponseDTO.model';
import { SFEDashboardSkillsResponseDTO } from './dto/sFEDashboardSkillsResponseDTO.model';
import { SFEDashboardWorkAssignmentsResponseDTO } from './dto/sFEDashboardWorkAssignmentsResponseDTO.model';
import { SFEDashboardSaveOperatorRequestDTO } from './dto/sFEDashboardSaveOperatorRequestDTO.model';
import { RestService } from './restService.service';
import { UserLoginResponseDTO } from './dto/userLoginResponseDTO.model';
import { UserLoginRequestDTO } from './dto/userLoginRequestDTO.model';
import { setDefaultBURequestDTO } from './dto/setDefaultBURequestDTO.model';
import { setDefaultBUResponseDTO } from './dto/setDefaultBUResponseDTO.model';
import { UserChangePasswordRequestDTO } from './dto/userChangePasswordRequestDTO.model';
import { UserChangePasswordResponseDTO } from './dto/userChangePasswordResponseDTO.model';
import { OtherUserChangePasswordRequestDTO } from './dto/otherUserChangePasswordRequestDTO.model';
import { OtherUserChangePinRequestDTO } from './dto/otherUserChangePinRequestDTO.model';
import { User } from '../user/user';
import { SetGridLayoutResponseDTO } from './dto/setGridLayoutResponseDTO.model';
import { DMVoidDocumentRequestDTO } from './dto/dMVoidDocumentRequestDTO.model';
import { RiCritReqToolsValidationResponseDTO } from './dto/riCritReqToolsValidationResponseDTO.model';
import { RITransactInventoryRequestDTO } from './dto/rITransactInventoryRequestDTO.model';
import { NcCostPopup } from './domain/ncCostPopup.model';
import { AssociatedSubTierListRequestDTO } from './dto/associatedSubTierListRequestDTO.model';
import { AssociatedSubTierListResponseDTO } from './dto/associatedSubTierListResponseDTO.model';
import { ValidateGVendorsRequestDTO } from './dto/validateGVendorsRequestDTO.model';
import { ValidateGVendorsResponseDTO } from './dto/validateGVendorsResponseDTO.model';
import { isNullOrEmptyString, isObjectNullOrEmpty } from '../../utils/objectUtils';
import { ChangeBURequestDTO } from './dto/changeBURequestDTO.model';
import { ChangeBUResponseDTO } from './dto/changeBUResponseDTO.model';
import { AllocationStatusReasonCodeListDTO } from './dto/allocationStatusReasonCodeListDTO.model';
import { CopyStepsToWorkOrderRequestDTO } from './dto/copyStepsToWorkOrderRequestDTO.model';
import { GworkOrderOperationStepListResponseDTO } from './dto/gworkOrderOperationStepListResponseDTO.model';
import { SerialNumberAssignmentsQueryResultListResponseDTO } from './dto/serialNumberAssignmentsQueryResultListResponseDTO.model';
import { ModifyKeyDataSnAssignmentsRequestDTO } from './dto/modifyKeyDataSnAssignmentsRequestDTO.model';
import { DmNotificationListRequestDTO } from './service/dmNotificationListRequestDTO.model';
import { DmNotificationsListDTO } from './service/dmNotificationsListDTO.model';
import { MassUpdateWorkInstructionWorkOrderRequestDTO } from "./dto/massUpdateWorkInstructionWorkOrderRequestDTO.model";
import { SaveGSkillLevelOverrideRequestDTO } from './domain/SaveGSkillLevelOverrideRequestDTO.model';
import { UpdateTraceSplitResponseDTO } from './dto/updateTraceSplitResponseDTO.model';
import { AmTypeToPfCodeRelListRequestDTO } from './dto/amTypeToPfCodeRelListRequestDTO.model';
import { AmTypeToPfCodeRelListResponseDTO } from './dto/amTypeToPfCodeRelListResponseDTO.model';
import { SaveAmTypeToPfCodeRelRequestDTO } from './dto/saveAmTypeToPfCodeRelRequestDTO.model';
import { LocationFactoryRelDeleteRequestDTO } from './dto/locationFactoryRelDeleteRequestDTO.model';
import { LocationFactoryRelListResponseDTO } from './dto/locationFactoryRelListResponseDTO.model';
import { LocationFactoryRelSaveUpdateRequestDTO } from './dto/locationFactoryRelSaveUpdateRequestDTO.model';
import { LocationWorkCenterRelDeleteRequestDTO } from './dto/locationWorkCenterRelDeleteRequestDTO.model';
import { LocationWorkCenterRelListResponseDTO } from './dto/locationWorkCenterRelListResponseDTO.model';
import { LocationWorkCenterRelSaveUpdateRequestDTO } from './dto/locationWorkCenterRelSaveUpdateRequestDTO.model';
import { FindFormWorkCenterRequestDTO } from './dto/findFormWorkCenterRequestDTO.model';
import { FindFormFactoryCodeRequestDTO } from './dto/findFormFactoryCodeRequestDTO.model';
import { PartNumberInfoRequestDTO } from './dto/partNumberInfoRequestDTO.model';
import { Common5WhyPopupResponseDTO } from './dto/common5WhyPopupResponseDTO.model';
import { Get5WhyPopupRequestDTO } from './dto/get5WhyPopupRequestDTO.model';
import { Common5WhyPopupResponseListDTO } from './dto/common5WhyPopupResponseListDTO.model';
import { DmWhereUsedResponseDTO } from './dto/dmWhereUsedResponseDTO.model';
import { DmWhereUsedRequestDTO } from './dto/dmWhereUsedRequestDTO.model';
import { DmWhereUsedChangeRequestDTO } from './dto/dmWhereUsedChangeRequestDTO.model';
import { UserSettingsGenericRequestDTO } from './dto/userSettingsGenericRequestDTO.model';
import { CmProcessToNextStatusRequestDTO } from './dto/CmProcessToNextStatusRequestDTO.model';
import { FindFormIpTypeRequestDTO } from './dto/findFormIpTypeRequestDTO.model';
import { NcKeyTaskDataResponseDTO } from './dto/NcKeyTaskDataResponseDTO.model';
import { IpFaiReportRequestDTO } from './dto/ipFaiReportRequestDTO.model';
import { RiFaiReportRequestDTO } from './dto/riFaiReportRequestDTO.model';
import { GetLinkedNCCountResponseDTO } from './dto/getLinkedNCCountResponseDTO.model';
import { DmVendorRelValidationRequestDTO } from './dto/dmVendorRelValidationRequestDTO.model';
import { GDmVendorRelRequestFromSmDTO } from './dto/gDmVendorRelRequestFromSmDTO.model';
import { TipPopupRequestResponseDTO } from './dto/tipPopupRequestResponseDTO.model';
import { TipPopupRequestDTO } from './dto/tipPopupRequestDTO.model';
import { AllCombineAttachmentRequestDTO } from './dto/allCombineAttachmentRequestDTO.model';
import { CombineAttachmentResponseDTO } from './dto/combineAttachmentResponseDTO.model';
import { ManufacturingPlanResponseDTO } from './dto/manufacturingPlanResponseDTO.model';
import { ManufacturingPlanRequestDTO } from './dto/manufacturingPlanRequestDTO.model';
import { WorkInstChangeEventResponseDTO } from './dto/WorkInstChangeEventResponseDTO.model';
import { GetSplitterSettingsRequestDTO } from './dto/getSplitterSettingsRequestDTO.model';
import { SplitterSettingsDTO } from './dto/splitterSettingsDTO.model';
import { SetSplitterSettingsResponseDTO } from './dto/setSplitterSettingsResponseDTO.model';
import { TaskPlanEmailRequestDTO } from './dto/taskPlanEmailRequestDTO.model';
import { WorkInstructionListResponseDTO } from './dto/workInstructionListResponseDTO.model';
import { WorkInstructionListRequestDTO } from './dto/workInstructionListRequestDTO.model';
import { SerialNumberByStepRequestDTO } from './dto/serialNumberByStepRequestDTO.model';
import { WorkinstructionListForWorkOrderRequestDTO } from './dto/workinstructionListForWorkOrderRequestDTO.model';
import { SnToolUsageListDTO } from './dto/snToolUsageListDTO.model';
import { SupplierPartNumberRelResponseDTO } from './dto/supplierPartNumberRelResponseDTO.model';
import { CaTypesRequestDTO } from './dto/caTypesRequestDTO.model';
import { CheckSkillLevelActiveResponseDTO } from './dto/checkSkillLevelActiveResponseDTO.model';
import { CheckSkillLevelActiveRequestDTO } from './dto/checkSkillLevelActiveRequestDTO.model';

const HTTP = new WeakMap();
const Q = new WeakMap();
@Injectable({
    providedIn: 'root',
})

export class AngularDataService {
    serverIpAddress: string;
    gridLayoutConfigCache: any = {};
    xhr: number = 0;
    startMs: number;
    chData: ComplaintHandlingDTO = {};
    mruMapLoaded: boolean = false;
    mruMap: Map<string, string[]> = new Map();
    selectedWorkOrderData: ShopFloorWorkOrderItem;
    private preventionMessageForLessSerialCallback: (...args: any[]) => string;
    ncData: NonconformanceDTO;
    currentOperationInfo: ShopFloorOperationInfo;
    originalOperationGridData: ShopFloorWorkOrderStep[];
    sfeOperationQuickGridData: ShopFloorWorkOrderStep[];

    customElementIdCache: any;
    systemDelimiter: string;

    deleteOnUnload: boolean;
    readonly languageObject = signal<any>([{}]);

    loadingVisible: boolean;
    pollForLoggedInUsersTimeout: any;
    lastUserActivity: number;
    API_BASE_URL: string;
    sessionTimeout: any;
    dateCalibration: number;
    user: User;
    directoryHandle: any;
    savedFiles: any[] = [];
    editedFiles: any[] = [];
    lastUserActivityUpdated: number;
    listDelimiters: any = ',';
    caReturning: boolean;
    nonconformSavedData: any;
    specificInstructionScopeForRenderingDS: any;
    shadingColor: string;
    showIndicator: boolean;
    showPane: boolean;
    shading: boolean;
    messageOfLoad: string;
    lastApiCallTimeInMs: number;
    LOADING_WHEEL_PAUSE_LATENCY: number = 3000;
    isProcessingLogout: boolean = false;

    constructor(private http: HttpClient, private restService: RestService) {
        this.http = http;
        this.customElementIdCache = {};
        HTTP.set(this, http);
        this.systemDelimiter = '';
        this.deleteOnUnload = true;
        this.API_BASE_URL = restService.getUrl();
        this.nonconformSavedData = {
            "childNcCreating": false,
            "tempNcData": {},
            "previousState": null
        };
        this.setLoadPanelDefaultValues();
    }

    getBaseApiUrl() {
        return this.restService.getUrl();
    }

    getPollForLoggedInUsersTimeout() {
        return this.pollForLoggedInUsersTimeout;
    }

    enableLanguages(language: UpdateLanguagePreferanceRequestDTO) {
        return this.doPut<UpdateLanguagePreferanceResponseDTO>('setAvailableLanguages', language);
    }

    getEnabledLanguages(user: GetLanguagePreferanceRequestDTO) {
        return this.doPut<LanguageResponseDTO>('getLanguagePreferance', user);
    }

    updateLanguagePreferanceToDB(language: UpdateLanguagePreferanceRequestDTO) {
        let lang = {
            "language": language
        };
        let requestObj = { "loginId": this.getUser().getUserData().loginId, "language": JSON.stringify(lang) };
        return this.doPut<UpdateLanguagePreferanceResponseDTO>('updateLanguagePreferance', requestObj);
    }

    updateLanguage(changes) {
        if (changes && changes.length > 0) {
            this.languageObject.update(currentValue => {
                if (!currentValue?.[0]) return currentValue;

                // Create a shallow copy of the array
                const newArray = [...currentValue];
                // Create a shallow copy of the first element (the Map)
                const newLangProperties = { ...newArray[0] };

                // Apply changes to the copy
                changes.forEach(({ key, label }) => {
                    if (key && label) {
                        newLangProperties[key] = label;
                    }
                });

                // Update the first element with the new copy
                newArray[0] = newLangProperties;

                return newArray;
            });
        }
    }

    setLanguage(lang) {
        // alert("ds  "+lang);
        this.languageObject.set(lang);
    }

    getLanguageListFromServer() {
        return this.doPut<LanguageResponseDTO>('getLanguages', {});
    }

    returnLanguage() {
        return this.languageObject();
    }

    setUser(user: User) {
        this.user = user;
    }

    getUser() {
        return this.user;
    }

    getDefinedDownloadDirectoryHandle() {
        return this.directoryHandle;
    }

    setDefinedDownloadDirectoryHandle(directoryHandle) {
        return this.directoryHandle = directoryHandle;
    }

    getCaReturning() {
        return this.caReturning;
    }

    setCaReturning(caReturning) {
        this.caReturning = caReturning;
    }

    deleteFilesFromDirectory() {
        let savedFiles = this.savedFiles;
        this.savedFiles = [];
        this.editedFiles = [];
        if (savedFiles) {
            return Promise.all(savedFiles.map(item => {
                return this.directoryHandle.removeEntry(item.filename).then(() => {
                }, () => {
                });
            }));
        } else {
            return Promise.resolve();
        }
    }

    deleteEditedFilesFromDirectory() {
        let editedFiles = this.editedFiles;
        this.savedFiles = this.savedFiles.filter(aFile => editedFiles.findIndex(otherFile => otherFile.filename == aFile.filename) == -1);
        this.editedFiles = [];
        return Promise.all(editedFiles.map(item => {
            return this.directoryHandle.removeEntry(item.filename).then(() => {
            }, () => {
            });
        }));
    }

    getEditedFilesInDefinedDownloadDirectory() {
        return this.editedFiles;
    }

    getSavedFilesInDefinedDownloadDirectory() {
        return this.savedFiles;
    }

    setSavedFilesInDefinedDownloadDirectory(savedFiles) {
        this.savedFiles = savedFiles;
    }
    setEditedFilesInDefinedDownloadDirectory(editedFiles) {
        this.editedFiles = editedFiles;
    }
    setIsProcessingLogout(value: boolean) {
        this.isProcessingLogout = value;
    }

    preProcessPutRequest(queryData, hideLoadPanel: boolean) {
        let queryJson = JSON.stringify(queryData);
        this.updateLoggedInUsers();

        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();

        return queryJson;
    }

    processPutResponse<T>(observable: Observable<T>, hideLoadPanel: boolean, fromLastActivityTime: boolean, shouldUpdateSessionTimeout: boolean, preProcess?: (response: T) => any) {
        return observable.pipe(
            tap((response: any) => {
                if (preProcess) {
                    preProcess(response);
                }
                // Commented out condition in TWJ-9581 as this was stopping accessing AC > Logged In Users
                // if (response?.url && !response.url.includes("/getLoggedInUsersList")) {
                if (response?.url && !fromLastActivityTime) {
                    this.updateResponses(hideLoadPanel);
                }
                if (shouldUpdateSessionTimeout) {
                    this.updateSessionTimeout();
                }
                if (!this.getPollForLoggedInUsersTimeout()) {
                    this.pollForLoggedInUsers();
                }
                return response;
            }
            ),
            catchError((response: HttpErrorResponse) => {
                console.error('Server Request Error Response: ', response);
                console.info('response: ', response.statusText);
                if (response.status == 401 || response.statusText == 'Unauthorized') {
                    if (isObjectNullOrEmpty(this.returnLanguage()?.[0])) {
                        this.setLanguage([{ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" }]);
                    }
                    showModal('#loggedoutMessage'); //Modal will redirect user to home.html
                }
                this.updateResponses(hideLoadPanel);
                return throwError(response);
            }),
        );
    }

    getDummyObservable<T>() {
        return new Observable<HttpResponse<T>>((observer) => {
            observer.next(new HttpResponse<T>());
            observer.complete();
        });
    }
    //Make the put a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
    doSyncPut<T>(api: string, queryData?: any, hideLoadPanel: boolean = false) {
        const url = this.getBaseApiUrl() + api;
        const queryJson = JSON.stringify(queryData);
        $log.info('AngularDataService::doSyncPut Url and parameters: ', [url, queryData]);
        this.updateRequests(hideLoadPanel);
        $.ajax({
            "type": 'PUT',
            "async": true,
            "url": url,
            "dataType": 'json',
            "headers": {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            "xhrFields": {
                "withCredentials": true
            },
            "data": queryJson,
            "success": () => {
                this.updateResponses(hideLoadPanel);
                //return data;
            },
            "error": (xhr, status, error) => {
                $log.error('Server Request Error: ', error);
                this.updateResponses(hideLoadPanel);
                return error;
            }
        });
        return this.getDummyObservable<T>();
    }

    doPut<T>(api: string, queryData?: any, hideLoadPanel: any = null, customHeader: HttpHeaders = null) {
        return defer(() => {
            const url = this.getBaseApiUrl() + api;
            let ms = new Date().getTime();
            let queryJson = this.preProcessPutRequest(queryData, hideLoadPanel);

            if (!customHeader) customHeader = new HttpHeaders();
            const putObservable = this.http.put<T>(url, queryJson, { observe: 'response', headers: customHeader });
            return this.processPutResponse(putObservable, hideLoadPanel, false, true, () => {

            })
        });
    }

    doPost<T>(api: string, queryData?: any, hideLoadPanel: any = null, customHeader: HttpHeaders = null) {
        return defer(() => {
            const url = this.getBaseApiUrl() + api;
            let ms = new Date().getTime();
            let queryJson = this.preProcessPutRequest(queryData, hideLoadPanel);

            if (!customHeader) customHeader = new HttpHeaders();
            const postObservable = this.http.post<T>(url, queryJson, { observe: 'response', headers: customHeader });
            return this.processPutResponse(postObservable, hideLoadPanel, false, true, () => {

            })
        });
    }

    doGet<T>(api: string, hideLoadPanel: any = null, customHeader: HttpHeaders = null) {
        return defer(() => {
            const url = this.getBaseApiUrl() + api;

            if (!customHeader) customHeader = new HttpHeaders();
            const getObservable = this.http.get<T>(url, { observe: 'response', headers: customHeader });
            return this.processPutResponse(getObservable, hideLoadPanel, false, true, () => {

            })
        });
    }

    startApiTimer(): void {
        this.lastApiCallTimeInMs = this.lastApiCallTimeInMs ? this.lastApiCallTimeInMs : new Date().getTime();
    }

    endApiTimer(): void {
        this.lastApiCallTimeInMs = 0;
    }

    hideLoadPaneVisibility(): void {
        this.shadingColor = "rgba(0,0,0,0.0)";
        this.showIndicator = false;
        this.showPane = false;
        this.shading = true;
        this.messageOfLoad = "";
    }

    setLoadPanelDefaultValues(): void {
        this.shadingColor = "rgba(0,0,0,0.4)";
        this.showIndicator = true;
        this.showPane = true;
        this.shading = true;
        this.messageOfLoad = "Loading..";
    }

    doPutBlob(api: any, queryData: any, hideLoadPanel: any = null, customHeader: any = null) {
        return defer(() => {
            const url = this.getBaseApiUrl() + api;
            let ms = new Date().getTime();
            let queryJson = this.preProcessPutRequest(queryData, hideLoadPanel);

            if (!customHeader) customHeader = new HttpHeaders();

            const putObservable = this.http.put(url, queryJson, { observe: 'response', headers: customHeader, responseType: 'blob' });
            return this.processPutResponse(putObservable, hideLoadPanel, false, true, () => {

            })
        });
    }

    uploadFileMultipart<T>(api, file, additionalFormAttributes, fileAttributeName?: string, hideLoadPanel?: boolean) {
        const url = this.getBaseApiUrl() + api;
        this.updateLoggedInUsers();

        let ms = new Date().getTime();
        $log.info('AngularDataService::uploadFileMultipart Url and parameters: ', [url]);

        this.updateRequests(hideLoadPanel);
        this.detectNewUserLogin();
        fileAttributeName = fileAttributeName ? fileAttributeName : "file";
        let formData = new FormData();
        let ignoredFields = [fileAttributeName];
        if (file) { // only send file when file exist, otherwise sending null will give exception
            console.log("This is the file==>" + file.toBlob);
            formData.append(fileAttributeName, file);
        }

        if (additionalFormAttributes && Object.keys(additionalFormAttributes).length) {
            for (let key in additionalFormAttributes) {
                if (ignoredFields.indexOf(key) == -1 && additionalFormAttributes[key] != null) {
                    formData.append(key, additionalFormAttributes[key]);
                }
            }
        }

        const headers = new HttpHeaders({
            "Content-Type": ""
        });


        return this.http.post<T>(url, formData, { headers: headers, observe: "response" })
            .pipe(
                tap(data => {
                    $log.info('AngularDataService::uploadFileMultipart Url and ms: ', [url, new Date().getTime() - ms]);
                    this.updateResponses(hideLoadPanel);
                    return data;
                }),
                catchError((response) => {
                    $log.error('Server Request Error: ', response);
                    $log.info('response: ', response.statusText);
                    if (response.status == 401 || response.statusText == 'Unauthorized') {
                        showModal('#loggedoutMessage'); //Modal will redirect user to home.html
                    }
                    this.updateResponses(hideLoadPanel);
                    return throwError(response);
                })
            )
    }

    updateLoggedInUsers(api: string = "ServiceCall", bypassTime: boolean = false) {
        if (this.isProcessingLogout) {
            return;
        }
        this.getDateCalibration().then(dateCalibration => {
            this.lastUserActivity = dateCalibration + new Date().getTime();
            if ((this.lastUserActivity - this.lastUserActivityUpdated < this.getUserActivityCheckInterval()) && !bypassTime) {
                return;
            }
            if (this.getUser() == undefined) {
                return;
            }
            if (this.getUser().getUserData() == undefined) {
                return;
            }
            if (this.getUser().getUserData().loginId == undefined) {
                return;
            }
            if ((this.getUser().getUserData().businessUnit == undefined)) {
                return;
            } else {
                let loginId = this.getUser().getUserData().loginId;
                let businessUnit = this.getUser().getUserData().businessUnit;
                let workflow = this.getUser().getUserData().moduleId == "SFE" ? "TIPSFE" : "TIPQA";
                let readOnly = "T" == this.getUser().getUserData().consolidatedSecurityGroup.viewOnlySecurityGroup ? "T" : "F";
                let params: LoggedInUsersRequestDTO = {
                    "loginId": loginId,
                    "businessUnit": businessUnit,
                    "api": api,
                    "workflow": workflow,
                    "readOnly": readOnly,
                };
                if (isNullOrEmptyString(this.API_BASE_URL)) {
                    this.API_BASE_URL = this.getBaseApiUrl();
                }
                let queryUrl = this.API_BASE_URL + "saveOrUpdateLoggedInUsers";
                let queryParams = JSON.stringify(params);
                this.lastUserActivityUpdated = this.lastUserActivity;
                const putObservable = this.http.put<void>(queryUrl, queryParams);
                return firstValueFrom(this.processPutResponse(putObservable, false, false, false, () => { }).pipe(map(response => response))).then(() => {
                }, response => {
                    $log.error('Server Request Error: ', response);
                    $log.info('response: ', response.statusText);
                    if (response.status == 401 || response.statusText == 'Unauthorized') {
                        if (isObjectNullOrEmpty(this.returnLanguage()?.[0])) {
                            this.setLanguage([{ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" }]);
                        }
                        showModal('#loggedoutMessage'); //Modal will redirect user to home.html
                    }
                });
            }
        });
    }

    updateRequests(hideLoadPanel: boolean) {
        if (this.isUndefinedOrNull(hideLoadPanel) || hideLoadPanel == false) {
            this.xhr++;
            if (!this.lastApiCallTimeInMs) {
                this.hideLoadPaneVisibility();
            }
            this.startApiTimer();
            this.showLoadPanel();
            setTimeout(() => {
                this.setLoadPanelDefaultValues()
            }, this.LOADING_WHEEL_PAUSE_LATENCY);
        }
    }

    updateResponses(hideLoadPanel?: boolean) {
        if (this.isUndefinedOrNull(hideLoadPanel) || hideLoadPanel == false) {
            this.xhr--;
            if (this.xhr < 0) {
                this.xhr = 0;
            }
            if (this.xhr == 0) {
                this.hideLoadPanel();
                this.setLoadPanelDefaultValues();
                this.endApiTimer();
            }
        }
    }

    showLoadPanel(): void {
        this.loadingVisible = true;
    }

    hideLoadPanel(): void {
        this.loadingVisible = false;
    }

    forceHideLoadingModal(): void {
        this.xhr = 0;
        this.updateResponses(false);
    }

    detectNewUserLogin() {
        let firstLoginUser = window.localStorage.getItem('loginId');

        if (this.getUser() && firstLoginUser != this.getUser().getLoginId() && !this.isProcessingLogout) {
            showModal('#newuserDetectMessage');
        }
    }

    updateSessionTimeout(inactiveUserTime: any = null) {
        clearTimeout(this.sessionTimeout);
        if (this.getUser() && this.getUser().getUserData() && this.getUser().getUserData().setupObj) {
            if (inactiveUserTime == null) {
                inactiveUserTime = 1000 * 60 * (this.getInactiveUserTime() - .5);
            }
            this.sessionTimeout = setTimeout(() => {
                this.getLastActivityTime("ServiceCall").then(time => {
                    if (time == null || time <= (this.lastUserActivity + 1000)) {
                        showModal('#timeoutWarning');
                    } else if (time != null) {
                        this.lastUserActivity = time;
                        this.getDateCalibration().then(dateCalibration => {
                            let currentTime = new Date().getTime() + dateCalibration;
                            this.updateSessionTimeout((1000 * 60 * (this.getInactiveUserTime() - .5)) - (currentTime - time));
                        });
                    }
                });
            }, inactiveUserTime);
        }
    }

    getDateCalibration() {
        if (this.dateCalibration == null) {
            let url = this.getBaseApiUrl() + "getCurrentDBDate";
            let params = {};
            let queryJson = JSON.stringify(params);
            return this.http.put(url, queryJson).toPromise().then((data: any) => {
                this.dateCalibration = new Date(data.currentDate).getTime() - new Date().getTime();
                return this.dateCalibration;
            });
        } else {
            return Promise.resolve(this.dateCalibration);
        }
    }

    // If inactive user time is set to 0 in DB then get the default inactive user time (120 minutes)
    getInactiveUserTime() {
        let inactiveUserTime = 120;
        let dbInactiveUserTime = this.getUser().getUserData().setupObj.inactiveUserTime;
        if (dbInactiveUserTime && dbInactiveUserTime > 0) {
            inactiveUserTime = dbInactiveUserTime;
        }
        return inactiveUserTime;
    }

    pollForLoggedInUsers(api?: string) {
        this.pollForLoggedInUsersTimeout = setTimeout(() => {
            this.getLastActivityTime(api).then(time => {
                if (time != null) {
                    if (time > this.lastUserActivity) {
                        this.lastUserActivity = time;
                        this.updateSessionTimeout();
                    }
                    this.pollForLoggedInUsers(api);
                } else {
                    clearTimeout(this.pollForLoggedInUsersTimeout);
                    this.pollForLoggedInUsersTimeout = null;
                }
            });
        }, this.getUserActivityCheckInterval());
    }

    getUserActivityCheckInterval() {
        return 60 * 1000;
        // if (this.getUser() && this.getUser().getUserData() && this.getUser().getUserData().setupObj && this.getUser().getUserData().setupObj.inactiveUserTime < 25) {
        //     //If global product parameter timeout is less than 25 then reduce the activityCheckInterval
        //     this.activityCheckInterval = this.getUser().getUserData().setupObj.inactiveUserTime / 2;
        // }
        // return this.activityCheckInterval * 60 * 1000;
    }

    getLastActivityTime(api?: string) {
        let url = this.getBaseApiUrl() + "getLoggedInUsersList";
        if (this.getUser() && this.getUser().getUserData() && this.getUser().getUserData().loginId && this.getUser().getUserData().businessUnit) {
            let loginId = this.getUser().getUserData().loginId;
            let businessUnit = this.getUser().getUserData().businessUnit;
            let params: LoggedInUsersRequestDTO = {
                "loginId": loginId,
                "businessUnit": businessUnit,
                "api":          api,
                "showAllBu":    true,
                "lastActivity": true
            };
            let queryJson = JSON.stringify(params);
            const putObservable = this.http.put<LoggedInUsersResponseDTO>(url, queryJson, { observe: 'response' });
            return firstValueFrom(this.processPutResponse(putObservable, false, true, false, () => { }).pipe(map(response => response.body))).then(data => {
                let actualLastActive: number = this.lastUserActivity;
                data.loggedInUsersList.forEach(item => {
                    if (item.loginId == this.getUser().getUserData().loginId) {
                        let lastActive = new Date(item.lastActive).getTime();
                        if (lastActive > actualLastActive) {
                            actualLastActive = lastActive;
                        }
                    }
                });
                return actualLastActive;
            }, response => {
                $log.error('Server Request Error: ', response);
                $log.info('response: ', response.statusText);
                if (response.status == 401 || response.statusText == 'Unauthorized') {
                    if (isObjectNullOrEmpty(this.returnLanguage()?.[0])) {
                        this.setLanguage([{ "LOGIN_EXPIRED_RELOGIN": "Invalid login id or Password or Access" }]);
                    }
                    showModal('#loggedoutMessage'); //Modal will redirect user to home.html
                }
                return null;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    logout(loginId, businessUnit, loginSessionID, sync) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut<UserLoginResponseDTO>('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit, "loginSessionID": loginSessionID });
        } else {
            return this.doPut<UserLoginResponseDTO>('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit, "loginSessionID": loginSessionID });
        }
    }
    springLogout(sync?) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            this.doSyncPut<void>('j_spring_security_logout', {});
        } else {
            return this.doPut<void>('j_spring_security_logout', {});
        }
    }

    deleteLoggedInUsers(loginId, businessUnit, sync?) {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('userChanged');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        let params: LoggedInUsersRequestDTO = {
            "loginId": loginId,
            "businessUnit": businessUnit
        };
        //return this.doSyncPut('/deleteLoggedInUsers', params);
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut<void>('deleteLoggedInUsers', params);
        } else {
            return this.doPut<void>('deleteLoggedInUsers', params);
        }
    }

    isUndefinedOrNull(obj) {
        return lodash.isNil(obj);
    }

    /** Begin Date Services */
    /**
     *  @deprecated
     * Instead use the dateUtils method
    */
    //Convert date object into detailed date string (mm/dd/yyyy)
    dateToFrmtDate(dateObj: Date): string | undefined {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return undefined;
        }
    }


    /**
     *  @deprecated
     * Instead use the dateUtils method
    */
    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss am/pm)
    dateToFrmtDateDetailed(dateObj: Date): string | null {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = parseInt(hours) >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    /**
     *  @deprecated
     * Instead use the dateUtils method
    */
    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss)
    dateToFrmtDateDetailedWithoutAmPm(dateObj: Date): string | null {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }
    /** End Date Services */

    doGetFromExternalUrl(api?: string, queryData?: any, hideLoadPanel?: boolean) {
        if (api.includes('http://localhost:8080/TipQAWeb/')) {
            api = api.replace('http://localhost:8080/TipQAWeb/', this.getBaseApiUrl());
        }
        const url = api + '?' + $.param(queryData);
        $log.info('AngularDataService::doGet and parameters: ', [url, queryData]);
        this.updateRequests(hideLoadPanel);
        const queryJson = JSON.stringify(queryData);
        return firstValueFrom(HTTP.get(this).get(url, queryJson)).then(data => {
            this.updateResponses(hideLoadPanel);
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            $log.info('response: ', response.statusText);
            if (response.status == 401 || response.statusText == 'Unauthorized') {
                showModal('#loggedoutMessage') //Modal will redirect user to home.html
            }
            this.updateResponses(hideLoadPanel);
            return Q.get(this).reject(response);
        });
    }

    initStartMs() {
        this.startMs = new Date().getTime();
    }

    getStartMs() {
        return this.startMs;
    }

    getListDelimiters() {
        return this.listDelimiters;
    }


    // server calls
    getCountryCodeQueryResult(params: CountryCodeQueryRequestDTO) {
        return this.doPut<CountryCodeQueryResponseDTO>("cm/getCountryCodeQueryResult", params);
    }

    saveOrUpdateCountryCode(params: SaveCountryCodeRequestDTO) {
        return this.doPut<SaveCountryCodeResponseDTO>("cm/saveOrUpdateCountryCode", params);
    }

    saveOrUpdatePartCriticality(params: PartCriticalityUpdateRequestDTO) {
        return this.doPut<PartCriticalityUpdateResponseDTO>('cm/updateSavePartCriticality', params);
    }

    listPartCriticalities(params: PartCriticalityCodeListRequestDTO) {
        return this.doPut<PartCriticalityCodeListResponseDTO>('cm/listPartCriticalities', params);
    }

    listSpcMachines(params: SpcMachineListRequestDTO) {
        return this.doPut<SpcMachineListResponseDTO>('spc/listSpcMachines', params);
    }

    deleteOrReactivateActionCode(params: ActionCodeDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteOrReactivateActionCode', params);
    }

    listActionCodes(params: ActionCodeListRequestDTO) {
        return this.doPut<ActionCodeListResponseDTO>('cm/listActionCodes', params);
    }

    saveOrUpdateActionCode(params: ActionCodeUpdateRequestDTO) {
        return this.doPut<ActionCodeUpdateResponseDTO>('cm/updateSaveActionCode', params);
    }

    getBinLocationList(params: BinLocationListRequestDTO) {
        return this.doPut<BinLocationListResponseDTO>('cm/getBinLocationList', params);
    }

    saveUpdateBinLocation(params: BinLocationUpdateRequestDTO) {
        return this.doPut<BinLocationUpdateResponseDTO>('cm/updateSaveBinLocation', params);
    }

    saveOrUpdateSpcMachine(params: SpcMachinesUpdateRequestDTO) {
        return this.doPut<SpcMachinesUpdateResponseDTO>('spc/updateSaveSpcMachine', params);
    }
    getProductGroupList(params: ProductGroupListRequestDTO) {
        return this.doPut<ProductGroupListResponseDTO>('ch/getProductGroupList', params);
    }

    saveUpdateProductGroup(params: ProductGroupUpdateRequestDTO) {
        return this.doPut<ProductGroupUpdateResponseDTO>('ch/saveUpdateProductGroup', params);
    }
    getMemo(memoRequestDto: MemoRequestDTO, hideLoadPanel: boolean = true) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.rStatus)) {
            throw 'getMemo::memoRequestDto missing rStatus';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            memoRequestDto.mtsn = 0;
        }

        return this.doPut<MemoResponseDTO>('memo', memoRequestDto, hideLoadPanel);
    }
    getGCategoryList(params: MDCategoryCodeQueryRequestDTO) {
        return this.doPut<MDCategoryCodeQueryResponseDTO>("cm/getGCategoryList", params);
    }
    saveUpdateGCategory(params: GCategorySaveUpdateRequestDTO) {
        return this.doPut<GCategorySaveUpdateResponseDTO>("cm/saveUpdateGCategory", params);
    }
    getDefectCodesList(params: DefectCodeFindFormRequestDTO) {
        return this.doPut<DefectCodeListResponseDTO>('find/getDefectCodesList', params);
    }

    saveUpdateDefectCode(params: DefectCodeUpdateRequestDTO) {
        return this.doPut<DefectCodeUpdateResponseDTO>('cm/updateSaveDefectCode', params);
    }

    getFindingCodeList(params: FindingCodeListRequestDTO) {
        return this.doPut<FindingCodeListResponseDTO>('cm/listFindingCodes', params);
    }

    saveOrUpdateFindingCode(params: FindingCodeUpdateRequestDTO) {
        return this.doPut<FindingCodeUpdateResponseDTO>('cm/updateSaveFindingCode', params);
    }

    deleteOrReactivateFindingCode(params: FindingCodeDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteOrReactivateFindingCode', params);
    }
    deleteOrReactivateSpcMachine(params: SpcMachineDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('spc/deleteOrReactivateSpcMachine', params);
    }

    listFactoryCodes(params: FactoryCodeListRequestDTO) {
        return this.doPut<FactoryCodeListResponseDTO>("cm/listFactoryCodes", params);
    }

    saveUpdateFactoryCode(params: FactoryCodeUpdateRequestDTO) {
        return this.doPut<FactoryCodeUpdateResponseDTO>('cm/updateSaveFactoryCode', params);
    }


    getgFracasIdentifierList(params: FracasIdentifierListRequestDTO) {
        return this.doPut<FracasIdentifierListResponseDTO>('fracas/getFracasIdentifierList', params);
    }

    saveUpdateFracasIdentifier(params: FracasIdentifierRequestDTO) {
        return this.doPut<FracasIdentifierResponseDTO>('fracas/saveFracasIdentifier', params);
    }


    getComplaintCodeList(params: ComplaintCodeListRequestDTO) {
        return this.doPut<ComplaintCodeListResponseDTO>("cm/getComplaintCodeList", params);
    }

    saveUpdateComplaintCode(params: ComplaintCodeUpdateRequestDTO) {
        return this.doPut<ComplaintCodeUpdateResponseDTO>("cm/updateSaveComplaintCode", params);
    }

    saveUpdateDesignAuthority(params: DesignAuthorityUpdateRequestDTO) {
        return this.doPut<DesignAuthorityUpdateResponseDTO>('cm/updateSaveDesignAuthority', params);
    }

    getDesignAuthorityList(params: DesignAuthorityListRequestDTO) {
        return this.doPut<DesignAuthorityListResponseDTO>('cm/getDesignAuthorityList', params);
    }

    findWorkCenterList(params: WorkCenterListRequestDTO) {
        return this.doPut<WorkCenterListResponseDTO>('find/getWorkCenter', params);
    }

    saveUpdateWorkCenter(params: WorkCenterUpdateRequestDTO) {
        return this.doPut<WorkCenterUpdateResponseDTO>('cm/updateSaveWorkCenter', params);
    }

    getDefectLocationList(params: DefectLocationListRequestDTO) {
        return this.doPut<DefectLocationListResponseDTO>('cm/getDefectLocationList', params);
    }

    saveUpdateDefectLocation(params: DefectLocationUpdateRequestDTO) {
        return this.doPut<DefectLocationUpdateResponseDTO>('cm/updateSaveDefectLocation', params);
    }

    getProductSubgroupList(params: ProductSubgroupListRequestDTO) {
        return this.doPut<ProductSubgroupListResponseDTO>("ch/getProductSubgroupList", params);
    }

    saveUpdateProductSubgroup(params: ProductSubgroupUpdateRequestDTO) {
        return this.doPut<ProductSubgroupUpdateResponseDTO>("ch/saveUpdateProductSubgroup", params);
    }

    getPlanningApprovalTypeList(params: GPlanningApprovalTypeListRequestDTO) {
        return this.doPut<GPlanningApprovalTypeListResponseDTO>("cm/getPlanningApprovalTypeList", params);
    }

    deleteOrReactivateGPlanningApprovalType(params: DeleteOrReactivatePlannApprTypeRequestDTO) {
        return this.doPut<BaseDTO>("cm/deleteOrReactivateGPlanningApprovalType", params);
    }

    saveUpdateGPlanningApprovalType(params: SaveUpdateGPlanningApprovalTypeRequestDTO) {
        return this.doPut<SaveUpdateGPlanningApprovalTypeResponseDTO>("cm/saveUpdateGPlanningApprovalType", params);
    }

    deleteGPlanApprovalGroup(params: DeleteGPlanApprTypeApprGrpRequestDTO) {
        return this.doPut<BaseDTO>("cm/deleteGPlanApprovalGroup", params);
    }

    saveUpdateGPlanApprovalGroup(params: SaveUpdateGPlanApprTypeApprGrpRequestDTO) {
        return this.doPut<SaveUpdateGPlanningApprovalTypeRequestDTO>("cm/saveUpdateGPlanApprovalGroup", params);
    }

    getGPlanApprovalGroupList(params: GPlanApprTypeApprGrpListRequestDTO) {
        return this.doPut<GPlanApprTypeApprGrpListResponseDTO>("cm/getGPlanApprovalGroupList", params);
    }

    listPartGroups(params: PartGroupListRequestDTO) {
        return this.doPut<PartGroupListResponseDTO>('cm/listPartGroups', params);
    }

    listPartGroupClauseCodeRelations(params: PartGroupClauseCodeRelationListRequestDTO) {
        return this.doPut<PartGroupClauseCodeRelationListResponseDTO>('cm/listPartGroupClauseCodeRelations', params);
    }

    saveUpdatePartGroupClauseCodeRelation(params: PartGroupClauseCodeRelationUpdateRequestDTO) {
        return this.doPut<PartGroupClauseCodeRelationUpdateResponseDTO>('cm/updateSavePartGroupClauseCodeRelation', params);
    }

    listClauseCodes(params: ClauseCodeListRequestDTO) {
        return this.doPut<ClauseCodeListResponseDTO>('cm/listClauseCodes', params);
    }

    saveOrUpdatePlanningType(params: GPlanningTypeUpdateRequestDTO) {
        return this.doPut<GPlanningTypeResponseDTO>("gd/saveOrUpdateGPlanningType", params);
    }

    listPlanningTypes(params: GPlanningTypeRequestDTO) {
        return this.doPut<GPlanningTypeResponseListDTO>('gd/getGPlanningTypeList', params);
    }

    updateSaveEndUsePartModel(params: EndUsePartModelUpdateRequestDTO) {
        return this.doPut<EndUsePartModelUpdateResponseDTO>("cm/updateSaveEndUsePartModel", params);
    }

    getEndUsePartModelList(params: EndUsePartModelListRequestDTO) {
        return this.doPut<EndUsePartModelListResponseDTO>('cm/getEndUsePartModelList', params);
    }

    massUpdateEndUsePartModelLoginIdRel(params: MassUpdateEndUsePartModelLoginRelRequestDTO) {
        return this.doPut<MassUpdateEndUsePartModelLoginIdRelResponseDTO>('cm/massUdpateEndUsePartModelLoginIdRel', params);
    }

    getEndUsePartModelLoginIdRelationList(params: EndUsePartModelLoginIdRelationListingRequestDTO) {
        return this.doPut<EndUsePartModelLoginIdRelationListResponseDTO>('cm/listEndUsePartModelLoginIdRelations', params);
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.doPut<FindFormLoginIdResponseDTO>('find/getLoginIdList', params);
    }

    saveEndUsePartModelLoginIdRelation(params: EndUsePartModelLoginIdRelationUpdateRequestDTO) {
        return this.doPut<EndUsePartModelLoginIdRelationUpdateResponseDTO>('cm/updateSaveEndUsePartModelLoginIdRelation', params);
    }

    saveRiskAssessmentLevelData(params: RiskAssessmentLevelUpdateRequestDTO) {
        return this.doPut<RiskAssessmentLevelUpdateResponseDTO>('ca/updateRiskAssessmentLevel', params);
    }

    getRiskAssessmentLevelListByQuery(params: RiskAssessmentLevelListRequestDTO) {
        return this.doPut<RiskAssessmentLevelListResponseDTO>('ca/getRiskAssessmentLevelListByQuery', params);
    }

    retriveDMDocuments(params: DMDocumentQueryRequestDTO) {
        return this.doPut<DmDocumentListResultDTO>('dv/dmDocumentList', params);
    }

    applyDmTemplate(params: ApplyDMTemplateRequestDTO) {
        return this.doPut<ApplyDMTemplateResponseDTO>('dm/applyTemplate', params);
    }

    updateAttachmentWithMultipart(file, additionalAttributes: AttachmentUpdateRequestDTO, hideLoadPanel) {
        if (!additionalAttributes.attachmentGrp) {
            additionalAttributes.attachmentGrp = 0;
        }
        return this.uploadFileMultipart<AttachmentResponseDTO>('updateAttachmentWithMultipart', file, additionalAttributes, "attachmentFile", hideLoadPanel ? hideLoadPanel : false);
    }

    getClassCodeList(params: ClassCodeListRequestDTO) {
        return this.doPut<ClassCodeListResponseDTO>('cm/getClassCodeList', params);
    }

    updateSaveClassCode(params: ClassCodeUpdateRequestDTO) {
        return this.doPut<ClassCodeUpdateResponseDTO>('cm/updateSaveClassCode', params);
    }

    getApprRejectList(params: ApprRejectListRequestDTO) {
        return this.doPut<ApprRejectListResponseDTO>('cm/getApprRejectList', params);
    }

    updateSaveApprReject(params: ApprRejectUpdateRequestDTO) {
        return this.doPut<ApprRejectUpdateResponseDTO>('cm/updateSaveApprReject', params);
    }

    getWorkOrderTypeList(params: WorkOrderTypeListRequestDTO) {
        return this.doPut<WorkOrderTypeListResponseDTO>('cm/getWorkOrderTypeList', params);
    }

    saveUpdateWorkOrderType(params: WorkOrderTypeUpdateRequestDTO) {
        return this.doPut<WorkOrderTypeUpdateResponseDTO>('cm/updateSaveWorkOrderType', params);
    }

    saveUpdateProgramCode(params: ProgramCodeUpdateRequestDTO) {
        return this.doPut<ProgramCodeUpdateResponseDTO>('cm/updateSaveProgramCode', params);
    }

    getProgramCodeList(params: ProgramCodeListRequestDTO) {
        return this.doPut<ProgramCodeListResponseDTO>('cm/getProgramCodeList', params);
    }

    getCriteriaStatusList(params: CriteriaStatusListRequestDTO) {
        return this.doPut<CriteriaStatusListResponseDTO>('cm/getCriteriaStatusList', params);
    }

    updateSaveCriteriaStatus(params: CriteriaStatusUpdateRequestDTO) {
        return this.doPut<CriteriaStatusUpdateResponseDTO>('cm/updateSaveCriteriaStatus', params);
    }

    deleteOrReactivateCriteriaStatus(params: CriteriaStatusDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteOrReactivateCriteriaStatus', params);
    }

    getCriteriaStatusHist(params: CriteriaStatusHistRequestDTO) {
        return this.doPut<CriteriaStatusHistResponseDTO>('cm/getCriteriaStatusHist', params);
    }

    getProcessCodeList(params: ProcessCodeListRequestDTO) {
        return this.doPut<ProcessCodeListResponseDTO>('cm/getProcessCodeList', params);
    }

    saveUpdateProcessCode(params: ProcessCodeUpdateRequestDTO) {
        return this.doPut<ProcessCodeUpdateResponseDTO>('cm/updateSaveProcessCode', params);
    }

    getManufacturerListForCodeMaintenance(params: FindFormManufacturerRequestDTO) {
        return this.doPut<ManufacturerListResponseDTO>('cm/getManufacturerList', params);
    }

    saveOrUpdateManufacturer(params: ManufacturerUpdateRequestDTO) {
        return this.doPut<ManufacturerUpdateResponseDTO>('cm/updateSaveManufacturer', params);
    }

    getCaCategoryListByQuery(params: CaCategoryListRequestDTO) {
        return this.doPut<CaCategoryListResponseDTO>('ca/getCaCategoryListByQuery', params).pipe(map(response => response.body));
    }

    saveUpdateCorrectiveActionCode(params: CorrectiveActionCodeUpdateRequestDTO) {
        return this.doPut<CorrectiveActionCodeUpdateResponseDTO>('cm/updateSaveCorrectiveActionCode', params);
    }

    getCorrectiveActionCodeList(params: CorrectiveActionCodeListRequestDTO) {
        return this.doPut<CorrectiveActionCodeListResponseDTO>('cm/getCorrectiveActionCodeList', params);
    }

    getDayOfWeekData(params: DayOfWeekRequestDTO) {
        return this.doPut<DayOfWeekDataResponseDTO>('getDayOfWeekData', params);
    }

    deleteDayData(params: DeleteDayOfWeekRequestDTO) {
        return this.doPut<DayOfWeekDataResponseDTO>('deleteDayData', params);
    }

    saveDayData(params: SaveDayOfWeekRequestDTO) {
        return this.doPut<DayOfWeekDataResponseDTO>('saveDayData', params);
    }

    getExportClassificationForCodeMaintenance(params: AcExportClassificationRequestDTO) {
        return this.doPut<AcExportClassificationResponseDTO>('cm/getExportClassificationForCodeMaintenance', params);
    }

    saveOrUpdateExportClassificationForCodeMaintenance(params: AcExportClassificationSaveRequestDTO) {
        return this.doPut<AcExportClassificationSaveResponeDTO>('cm/saveOrUpdateExportClassificationForCodeMaintenance', params);
    }

    getCauseCodeList(params: CauseCodeListRequestDTO) {
        return this.doPut<CauseCodeListResponseDTO>('cm/getCauseCodeList', params);
    }

    saveUpdateCauseCode(params: CauseCodeUpdateRequestDTO) {
        return this.doPut<CauseCodeUpdateResponseDTO>('cm/updateSaveCauseCode', params);
    }

    getInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.doPut<InterfaceProfileListResponseDTO>('interface/getProfiles', params);
    }

    saveOrUpdateRecordLock(params: SaveRecordLockRequestDTO) {
        return this.doPut<SaveRecordLockResponseDTO>("saveOrUpdateRecordLock", params);
    }

    getRecordLockQueryResult(params: RecordLockQueryRequestDTO) {
        return this.doPut<RecordLockQueryResponseDTO>('getRecordLockQueryResult', params);
    }

    unlockRecordLocks(params: UnlockRecordLockRequestDTO) {
        return this.doPut<SuccessDTO>("unlockRecordLocks", params);
    }

    deleteRecordLock(params: SaveRecordLockRequestDTO) {
        return this.doPut<SaveRecordLockResponseDTO>("deleteRecordLock", params);
    }
    saveOrUpdateProject(params: ProjectUpdateRequestDTO) {
        return this.doPut<ProjectUpdateResponseDTO>("cm/updateSaveProject", params);
    }

    getProjectListForCodeMaintenance(params: GetContractRequestDTO) {
        return this.doPut<GetContractListRequestDTO>('find/contract', params);
    }

    saveUpdateTmJobCode(params: JobTypeUpdateRequestDTO) {
        return this.doPut<JobTypeUpdateResponseDTO>("cm/updateSaveJobType", params);
    }

    getTmJobTypeList(params: JobTypeListRequestDTO) {
        return this.doPut<JobTypeListResponseDTO>('cm/getJobTypeList', params);
    }

    saveUpdateTmPersonnelClass(params: PersonnelClassUpdateRequestDTO) {
        return this.doPut<PersonnelClassUpdateResponseDTO>("cm/updateSavePersonnelClass", params);
    }

    getTmPersonnelClassList(params: PersonnelClassListRequestDTO) {
        return this.doPut<PersonnelClassListResponseDTO>('cm/getPersonnelClassList', params);
    }

    getPersonnelTypeList(params: PersonnelTypeListRequestDTO) {
        return this.doPut<PersonnelTypeListResponseDTO>('cm/getPersonnelTypeList', params);
    }

    updateSavePersonnelType(params: PersonnelTypeUpdateRequestDTO) {
        return this.doPut<PersonnelTypeUpdateResponseDTO>('cm/updateSavePersonnelType', params);
    }


    getTaskCodeList(params: TaskCodeListRequestDTO) {
        return this.doPut<TaskCodeListResponseDTO>('cm/getTaskCodeList', params)
    }

    updateSaveTaskCode(params: TaskCodeUpdateRequestDTO) {
        return this.doPut<TaskCodeUpdateResponseDTO>('cm/updateSaveTaskCode', params)
    }
    saveOrUpdateSubscriptionIdentForCodeMaintenance(params: SubscriptionIdentifierUpdateRequestDTO) {
        return this.doPut<SubscriptionIdentifierUpdateResponseDTO>('cm/saveOrUpdateSubscriptionIdentForCodeMaintenance', params);
    }

    getSubscriptionIdentsForCodeMaintenance(params: SubscriptionIdentifierListRequestDTO) {
        return this.doPut<SubscriptionIdentifierListResponseDTO>('cm/getSubscriptionIdentsForCodeMaintenance', params);
    }

    saveOrUpdateDepartmentListForCodeMaintenance(params: SaveCodeMaintenanceDepartmentListRequestDTO) {
        return this.doPut<SaveCodeMaintenanceDepartmentListResponseDTO>('cm/saveOrUpdateDepartmentListForCodeMaintenance', params);
    }

    getDepartmentListForCodeMaintenance(params: CodeMaintenanceDepartmentListRequestDTO) {
        return this.doPut<CodeMaintenanceDepartmentListResponseDTO>('cm/getDepartmentListForCodeMaintenance', params);
    }

    getWorkShiftList(params: WorkShiftListRequestDTO) {
        return this.doPut<WorkShiftListResponseDTO>('cm/getWorkShiftsForCodeMaintenance', params);
    }

    saveOrUpdateWorkShiftForCodeMaintenance(params: WorkShiftUpdateRequestDTO) {
        return this.doPut<WorkShiftUpdateResponseDTO>('cm/saveOrUpdateWorkShiftForCodeMaintenance', params);
    }

    listAssetClassification(params: GtToolClassRequestDTO) {
        return this.doPut<GtToolClassResponseListDTO>('cm/getAssetClassification', params).pipe(map(response => response.body));
    }

    getChCustomerTypeList(params: CustomerTypeListRequestDTO) {
        return this.doPut<CustomerTypeListResponseDTO>('cm/getCustomerTypeList', params);
    }

    updateSaveCustomerType(params: CustomerTypeUpdateRequestDTO) {
        return this.doPut<CustomerTypeUpdateResponseDTO>('cm/updateSaveCustomerType', params);
    }

    getTitleOccupationQueryResult(params: TitleOccupationQueryRequestDTO) {
        return this.doPut<TitleOccupationQueryResponseDTO>('getTitleOccupationQueryResult', params);
    }

    saveOrUpdateTitleOccupationData(params: SaveOrUpdateTitleOccupationRequestDTO) {
        return this.doPut<GetPersonnelTitleDTO>('saveOrUpdateTitleOccupationData', params);
    }

    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.doPut<FindFormProjectListResponseDTO>('find/getProjectCodesPerModule', params).pipe(map(response => response.body));
    }

    getProjectListWithPagination(params: FindFormProjectListRequestDTO) {
        return this.doPut<FindFormProjectListResponseDTO>('find/getProjectCodesPerModuleWithPagination', params).pipe(map(response => response.body));
    }

    findCountryCodeList(params: FindFormCountryCodeListRequestDTO) {
        return this.doPut<FindFormCountryCodeListResponseDTO>('find/countryCode', params).pipe(map(response => response.body));
    }

    listAssetCriticality(params: GtToolCriticalityRequestDTO) {
        return this.doPut<GtToolCriticalityResponseListDTO>("cm/assetCriticality", params).pipe(map(response => response.body));
    }

    getTmCourseTemplateList(params: TmCourseTemplateListRequestDTO) {
        return this.doPut<TmCourseTemplateListResponseDTO>("find/getTmCourseTemplateList", params).pipe(map(response => response.body));
    }

    findAuditTypeList(params: AmTypeFindFormRequestDTO) {
        return this.doPut<AmTypeFindFormResponseDTO>('audit/amTypeFindForm', params).pipe(map(response => response.body));
    }

    findBinLocList(params: BinLocationDTO) {
        return this.doPut<FindFormBinLocationResponseDTO>('find/binLocationList', params).pipe(map(response => response.body));
    }

    getCaCodeList(params: CaCodeListRequestDTO) {
        return this.doPut<CaCodeListResponseDTO>('ca/getCaCodeList', params).pipe(map(response => response.body));
    }

    findSkillLevelList(params: FindFormSkillLevelRequestDTO) {
        return this.doPut<FindFormSkillLevelResponseDTO>('find/getSkillLevel', params).pipe(
            map(response => response.body)
        )
    }

    getAssetFamilyList(params: GtToolFamilyRequestDTO) {
        return this.doPut<GtToolFamilyResponseListDTO>('cm/getToolFamilyList', params).pipe(map(response => response.body));
    }

    getAssetFamilyListCM(params: GtToolFamilyRequestDTO) {
        return this.doPut<GtToolFamilyResponseListDTO>('cm/getToolFamilyList', params);
    }

    listAssetStatus(params: AssetStatusRequestDTO) {
        return this.doPut<AssetStatusResponseListDTO>("cm/assetStatusQueryScreen", params).pipe(map(response => response.body));
    }

    findSkillPersonnelList(params: FindFormSkillPersonnelRequestDTO) {
        return this.doPut<FindFormSkillPersonnelResponseDTO>('find/getSkillPersonnel', params).pipe(
            map(response => response.body)
        )
    }

    findSourceCodeList(params: SourceCodeFindFormRequestDTO) {
        return this.doPut<SourceCodeFindFormResponseDTO>('find/sourceCode', params).pipe(
            map(response => response.body)
        )

    }

    listAssetLimitation(params: AssetLimitationRequestDTO) {
        return this.doPut<AssetLimitationResponseListDTO>("cm/assetLimitation", params).pipe(map(response => response.body));
    }

    getPartNumberList(params: FindPartNumberRequestDTO) {
        return this.doPut<FindPartNumberResponseDTO>('find/partNumberList', params).pipe(map(response => response.body));
    }

    getPartNumberListWithPagination(params: FindPartNumberRequestDTO) {
        return this.doPut<FindPartNumberResponseDTO>('find/partNumberListWithPagination', params).pipe(map(response => response.body));
    }

    getPartNumberInfoList(params: PartNumberInfoRequestDTO) {
        return this.doPut<FindPartNumberResponseDTO>('itemMaster/getPartNumberInfoList', params).pipe(map(response => response.body));
    }

    findCauseCodeList(params: FindFormCauseCodeRequestDTO) {
        return this.doPut<FindFormCauseCodeResponseDTO>('find/getCauseCode', params).pipe(map(response => response.body));
    }

    getGCategoryListFindForm(params: MDCategoryCodeQueryRequestDTO) {
        return this.doPut<MDCategoryCodeQueryResponseDTO>("cm/getGCategoryList", params).pipe(map(response => response.body));
    }

    getClassCodeFindFormList(params: ClassCodeListRequestDTO) {
        return this.doPut<ClassCodeListResponseDTO>("cm/getClassCodeList", params).pipe(map(response => response.body));
    }

    getCustomerList(params: FindFormCustomerRequestDTO) {
        return this.doPut<FindFormCustomerListResponseDTO>("find/CustomerList", params).pipe(map(response => response.body));
    }

    findChangeManagement(params: FindFormChangeManagementListRequestDTO) {
        return this.doPut<FindFormChangeManagementListResponseDTO>('find/changeManagement', params).pipe(map(response => response.body));
    }

    getCommodityList(params: GetCommodityCodesRequestDTO) {
        return this.doPut<GetCommodityCodesResponseDTO>('audit/getCommodityList', params).pipe(map(response => response.body));
    }

    getCommodityToCommonCriteriaList(params: GetAmCommodityCodeToCommonCritListRequestDTO) {
        return this.doPut<GetAmCommodityCodeToCommonCritListResponseDTO>('audit/getAmCommtoCommonCritRelList', params);
    }

    saveCommodityToCommonCritData(params: AmCommToCritSaveOrUpdateRequestDTO) {
        return this.doPut<AmCommToCritSaveOrUpdateRequestDTO>('audit/amCommToCommonCritSaveOrUpdate', params);
    }

    findProductGroupList(params: FindFormProductGroupRequestDTO) {
        return this.doPut<FindFormProductGroupResponseDTO>('find/getProductGroupList', params).pipe(map(response => response.body));
    }

    findPartCriticality(params: FindFormPartCriticalityRequestDTO, hideLoadPanel?: any) {
        return this.doPut<FindFormPartCriticalityListResponseDTO>('find/partCriticality', params, hideLoadPanel).pipe(map(response => response.body));
    }

    getFactoryList(params: FindFormFactoryCodeRequestDTO) {
        return this.doPut<FactoryCodeListResponseDTO>('find/getFactoryCodesPerModule', params).pipe(map(response => response.body));
    }

    listStockRoomLocation(params: GtLocationRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<GtLocationResponseListDTO>("cm/getStockRoomLocation", params, hideLoadPanel).pipe(map(response => response.body));
    }

    listStockRoomLocationCM(params: GtLocationRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<GtLocationResponseListDTO>("cm/getStockRoomLocation", params, hideLoadPanel);
    }

    getCaTaskPlanTemplateList(params: CaTaskPlanTemplateListRequestDTO) {
        return this.doPut<CaTaskPlanTemplateDTO>('ca/getCaTaskPlanTemplateList', params).pipe(map(response => response.body));
    }

    getLocationList(params: FindFormLocationCodeRequestDTO) {
        return this.doPut<LocationCodeResponseListDTO>('find/getLocationCodesPerModule', params).pipe(map(response => response.body));
    }

    getLoginIdFindFormList(params: FindFormLoginIdRequestDTO) {
        return this.getLoginIdList(params).pipe(map(response => response.body));
    }

    getProgramList(params: FindFormProgramListRequestDTO) {
        return this.doPut<ProgramCodeListResponseDTO>('find/getProgramCodesPerModule', params).pipe(map(response => response.body));
    }

    getDepartmentList(params: FindFormDepartmentListRequestDTO) {
        return this.doPut<FindFormDepartmentListResponseDTO>('find/getDepartmentNumber', params).pipe(map(response => response.body));
    }

    getDesignAuthorityFindFormList(params: DesignAuthorityListRequestDTO) {
        return this.getDesignAuthorityList(params).pipe(map(response => response.body));
    }

    listSpcMachinesFindForm(params: SpcMachineListRequestDTO) {
        return this.listSpcMachines(params).pipe(map(response => response.body));
    }

    getDetectionControlList(params: DetectionControlListRequestDTO) {
        return this.doPut<DetectionControlListResponseDTO>('cm/getDetectionControlList', params).pipe(map(response => response.body));
    }

    saveUpdateDetectionControl(params: DetectionControlUpdateRequestDTO) {
        return this.doPut<DetectionControlUpdateResponseDTO>('cm/updateSaveDetectionControl', params);
    }

    findSupplierList(params: FindSupplierRequestDTO) {
        return this.doPut<FindSupplierResponseDTO>('find/supplierList', params).pipe(map(response => response.body));
    }

    findReceiverList(params: FindFormReceiverRequestDTO) {
        return this.doPut<FindFormReceiverResponseDTO>('find/getReceiverList', params).pipe(map(response => response.body));
    }

    getReceiverListWithPagination(params: FindFormReceiverRequestDTO) {
        return this.doPut<FindFormReceiverResponseDTO>('find/getReceiverListWithPagination', params).pipe(map(response => response.body));
    }

    getStandardDispositionList(params: StandardDispositionListRequestDTO): Observable<StandardDispositionListResponseDTO> {
        return this.doPut<StandardDispositionListResponseDTO>('cm/getStandardDispositionList', params).pipe(
            map(response => response.body)
        )
    }

    getGStandardText(params: StandardRemarkRequestDTO) {
        return this.doPut<StandardRemarkResponseDTO>('getStandardRemarks', params).pipe(
            map(response => response.body)
        );
    }

    listStockRoom(params: GtStockRoomRequestDTO) {
        return this.doPut<GtStockRoomResponseListDTO>("cm/getStockRoom", params).pipe(
            map(response => response.body)
        );
    }

    getCaVoidList(params: CaVoidDataRequestDTO) {
        return this.doPut<CaVoidDataResponseDTO>('ca/getCaVoidData', params);
    }

    getTmSkillClassificationList(params: SkillClassificationListRequestDTO) {
        return this.doPut<SkillClassificationListResponseDTO>('cm/getSkillClassificationList', params).pipe(
            map(response => response.body)
        );
    }

    findSecurityGroupList(params: SecurityGroupFindFormRequestDTO) {
        return this.doPut<SecurityGroupFindFormResponseDTO>('find/securityGroup', params).pipe(
            map(response => response.body)
        );
    }

    findSurveyApprovalList(params: FindFormSurveyApprovalListRequestDTO) {
        return this.doPut<FindFormSurveyApprovalListResponseDTO>('find/findSurveyApprovalList', params).pipe(
            map(response => response.body)
        );
    }

    getDmTypeList(params: DmTypeListRequestDTO): Observable<HttpResponse<DmTypeListResponseDTO>> {
        return this.doPut<DmTypeListResponseDTO>('dm/dmTypeList', params);
    }

    fetchDmVoidDocumentList(params: GEscalationDocumentQueryRequestDTO) {
        return this.doPut<GEscalationResponseDTO>('dm/fetchDmVoidDocumentList', params);
    }

    findDmTypeList(params: FindFormDmTypeRequestDTO) {
        return this.doPut<FindFormDmTypeResponseDTO>('find/getDmTypeList', params).pipe(map(response => response.body));
    }
    findComplaintCodeList(params: ComplaintCodeListRequestDTO) {
        return this.doPut<ComplaintCodeListResponseDTO>('find/complaintCodeList', params).pipe(map(response => response.body));
    }
    findDefectLocationList(params: FindFormDefectLocationRequestDTO) {
        return this.doPut<FindFormDefectLocationResponseDTO>('find/getDefectLocation', params).pipe(map(response => response.body));
    }
    getDmCategoryList(params: DMCategoryRequestDTO) {
        return this.doPut<DMCategoryListResponseDTO>('dm/getDMCategoryList', params).pipe(map(response => response.body));
    }
    findDmNumberList(params: FindFormDmNumberRequestDTO) {
        return this.doPut<FindFormDmNumberResponseDTO>('find/getDmNumberList', params).pipe(map(response => response.body));
    }
    getFailureModeList(params: FailureModeListRequestDTO) {
        return this.doPut<FailureModeListResponseDTO>('cm/getFailureModeList', params).pipe(map(response => response.body));
    }

    saveUpdateFailureMode(params: FailureModeUpdateRequestDTO) {
        return this.doPut<FailureModeUpdateResponseDTO>('cm/updateSaveFailureMode', params);
    }

    findWorkOrderList(params: SfeFindWorkOrderListRequestDTO) {
        return this.doPut<SfeFindWorkOrderListResponseDTO>('sf/findWorkOrderList', params).pipe(map(response => response.body));
    }

    getWorkOrderListWithPagination(params: SfeFindWorkOrderListRequestDTO) {
        return this.doPut<SfeFindWorkOrderListResponseDTO>('sf/workOrderListWithPagination', params).pipe(map(response => response.body));
    }


    getWorkOrderTypeListFindForm(params: WorkOrderTypeListRequestDTO) {
        return this.doPut<WorkOrderTypeListResponseDTO>('cm/getWorkOrderTypeList', params).pipe(map(response => response.body));
    }

    findWorkCenterListFindForm(params: FindFormWorkCenterRequestDTO) {
        return this.doPut<WorkCenterListResponseDTO>('find/getWorkCenter', params).pipe(map(response => response.body));
    }

    findWarehouseListFindForm(params: FindFormWarehouseRequestDTO) {
        return this.doPut<FindFormWarehouseResponseDTO>('find/getWarehouse', params).pipe(map(response => response.body));
    }

    findWorkShiftListFindForm(params: WorkShiftFindFormRequestDTO) {
        return this.doPut<WorkShiftFindFormResponseDTO>('find/workShift', params).pipe(map(response => response.body));
    }

    findManufacturerList(params: FindFormManufacturerRequestDTO) {
        return this.doPut<FindManufacturerResponseDTO>('find/manufacturer', params).pipe(map(response => response.body));
    }

    findModelNumberList(params: FindFormModelNumberRequestDTO) {
        return this.doPut<FindFormModelNumberResponseDTO>('find/getModelNumber', params).pipe(map(response => response.body));
    }

    getWorkOrderTypeFindFormList(params: WorkOrderTypeListRequestDTO) {
        return this.getWorkOrderTypeList(params).pipe(map(response => response.body));
    }

    getgFracasIdentifierFindFormList(params: FracasIdentifierListRequestDTO) {
        return this.getgFracasIdentifierList(params).pipe(map(response => response.body));
    }

    getProductSubGroupList(params: FindFormProductGroupRequestDTO) {
        return this.doPut<FindFormProductSubGroupResponseDTO>('find/getProductSubGroupList', params).pipe(map(response => response.body));
    }

    findProcessCodeList(params: GetProcessCodesRequestDTO) {
        return this.doPut<GetProcessCodesResponseDTO>('find/getProcessCodeListPerModule', params).pipe(map(response => response.body));
    }

    getPoNumberList(params: FindFormPoListRequestDTO) {
        return this.doPut<FindFormPoListResponseDTO>('find/getPoNumberPerModule', params).pipe(map(response => response.body));
    }

    getPoNumberListWithPagination(params: FindFormPoListRequestDTO) {
        return this.doPut<FindFormPoListResponseDTO>('find/getPoNumberPerModuleWithPagination', params).pipe(map(response => response.body));
    }

    getStandardTextListForCa(params: StandardTextListRequestDTO) {
        return this.doPut<StandardTextListResponseDTO>('cm/getStandardTextListForCa', params).pipe(map(response => response.body));
    }

    getPartFamilies(params: FindPartNumberRequestDTO) {
        return this.doPut<FindPartNumberResponseDTO>("itemMaster/getPartFamilies", params).pipe(map(response => response.body));
    }

    findPartGroupList(params: GetPartGroupForAMRequestDTO) {
        return this.doPut<GetPartGroupResponseDTO>('find/partGroup', params).pipe(map(response => response.body));
    }

    getGTaskPlanTemplates(params: GTaskPLanTemplateListRequestDTO) {
        return this.doPut<GTaskPlanTemplatesResponseDTO>("g/getGTaskPlanTemplates", params).pipe(
            map(response => response.body)
        );
    }

    getGTTypeList(params: GtTypeRequestDTO) {
        return this.doPut<GtTypeResponseDTO>('cm/getGtType', params).pipe(
            map(response => response.body)
        );
    }

    getGTTypeListCM(params: GtTypeRequestDTO) {
        return this.doPut<GtTypeResponseDTO>('cm/getGtType', params)
    }

    findCorrectiveAction(params: FindFormCorrectiveActionRequestDTO) {
        return this.doPut<FindFormCorrectiveActionListResponseDTO>('find/correctiveAction', params).pipe(map(response => response.body));
    }

    findWorkOrderOperationStepsListFormView(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.doPut<GetGWorkOrderOperationStepsListResponseDTO>('find/getWorkOrderOperationStepsListFindForm', params).pipe(map(response => response.body));
    }

    getTmJobCodeList(params: GetTmJobCodeListRequestDTO) {
        return this.doPut<GetTmJobCodeListResponseDTO>('tm/getTmJobCodeList', params).pipe(map(response => response.body));
    }
    getKeywordList(params: KeywordRequestDTO) {
        return this.doPut<KeywordResponseDTO>('dm/getGKeyword', params).pipe(map(response => response.body));
    }
    getTmPersonnelClassListFindForm(params: PersonnelClassListRequestDTO) {
        return this.doPut<PersonnelClassListResponseDTO>('cm/getPersonnelClassList', params).pipe(map(response => response.body));
    }

    getTmPersonnelTypeList(params: PersonnelTypeListRequestDTO) {
        return this.doPut<PersonnelTypeListResponseDTO>('cm/getPersonnelTypeList', params).pipe(map(response => response.body));
    }

    getPreventionControlList(params: PreventionControlListRequestDTO) {
        return this.doPut<PreventionControlListResponseDTO>('cm/getPreventionControlList', params).pipe(map(response => response.body));
    }

    saveUpdatePreventionControl(params: PreventionControlUpdateRequestDTO) {
        return this.doPut<PreventionControlUpdateResponseDTO>('cm/updateSavePreventionControl', params);
    }

    getInfoDrilldownData(params: InfoDrilldownRequestDTO) {
        return this.doPut<InfoDrilldownResponseDTO>('find/getInfoDrilldown', params).pipe(map(response => response.body));
    }

    getPotentialAreasOfImpactList(params: PotentialAreasOfImpactRequestDTO) {
        return this.doPut<PotentialAreasOfImpactResponseDTO>('rsk/getPotentialAreasOfImpactList', params).pipe(map(response => response.body));
    }

    findSubscriptionIdentifierList(params: SubscriptionIdentFindFormRequestDTO) {
        return this.doPut<SubscriptionIdentFindFormResponseDTO>('find/subscriptionIdent', params).pipe(map(response => response.body));
    }

    findWorkOrderOperationStepsList(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.doPut<GetGWorkOrderOperationStepsListResponseDTO>('find/getWorkOrderOperationStepsListFindForm', params).pipe(map(response => response.body));
    }
    findPersonnelTitleList(params: PersonnelTitleFindFormRequestDTO) {
        return this.doPut<PersonnelTitleFindFormResponseDTO>('find/personnelTitle', params).pipe(map(response => response.body));
    }
    findPersonnelIdList(params: PersonnelIdFindFormRequestDTO) {
        return this.doPut<PersonnelIdFindFormResponseListDTO>('find/getPersonnelIdList', params).pipe(map(response => response.body));
    }

    getConsumableInventoryList(params: GtInventoryListRequestDTO) {
        return this.doPut<GtInventoryListResponseDTO>('gt/getConsumableInventoryList', params).pipe(map(response => response.body));
    }

    getConsumableInventoryListCM(params: GtInventoryListRequestDTO) {
        return this.doPut<GtInventoryListResponseDTO>('gt/getConsumableInventoryList', params);
    }

    saveOrUpdateConsumableInventory(params: GtInventorySaveUpdateRequestDTO) {
        return this.doPut<GtInventorySaveUpdateResponseDTO>('gt/saveOrUpdateConsumableInventory', params);
    }

    getConsumableItemList(params: GtConsumablesListRequestDTO) {
        return this.doPut<GtConsumablesListResponseDTO>('gt/getConsumableItemList', params).pipe(map(response => response.body));
    }

    getConsumableItemListCM(params: GtConsumablesListRequestDTO) {
        return this.doPut<GtConsumablesListResponseDTO>('gt/getConsumableItemList', params);
    }

    findDispositionCodeList(params: FindFormDispositionCodeRequestDTO) {
        return this.doPut<FindFormDispositionResponseDTO>('find/getDispositionCode', params).pipe(map(response => response.body));
    }

    findRepairOrderList(params: FindFormRepairOrderRequestDTO) {
        return this.doPut<FindFormRepairOrderResponseDTO>('find/getRepairOrder', params).pipe(map(response => response.body));
    }

    getRiCommonCriteriaList(params: RiCommonCritQueryRequestDTO) {
        return this.doPut<RiCommonCritListResponseDTO>("ri/commonCriteriaQuery", params).pipe(map(response => response.body));
    }

    findCommonCriteriaAmList(params: FindFormCommonCriteriaRequestDTO) {
        return this.doPut<FindFormAmCommonCriteriaResponseDTO>('find/getAmCommonCriteriaList', params).pipe(map(response => response.body));
    }

    findCommonCriteriaIpList(params: FindFormIpCommonCriteriaRequestDTO) {
        return this.doPut<FindFormIpCommonCriteriaResponseDTO>('find/getIpCommonCriteriaList', params).pipe(map(response => response.body));
    }

    findCommonCriteriaList(params: GtCommCritRequestDTO) {
        return this.doPut<GtCommCritResponseDTO>('cm/getCommonCalibration', params).pipe(map(response => response.body));
    }

    getManufacturingPlanList(params: ManufacturingPlanListRequestDTO) {
        return this.doPut<ManufacturingPlanListResponseDTO>('gd/getManufacturingPlanList', params).pipe(map(response => response.body));
    }


    findNonconformanceListFindForm(params: FindFormNCRequestDTO) {
        return this.doPut<FindFormNCResponseDTO>('find/getNonconformanceList', params).pipe(map(response => response.body));
    }

    findFormGetComplaintList(params: ComplaintFindFormRequestDTO) {
        return this.doPut<ComplaintFindFormResponseDTO>('find/getComplaintList', params).pipe(map(response => response.body));
    }

    findRouteCodeList(params: FindFormRouteCodeRequestDTO) {
        return this.doPut<FindFormRouteCodeResponseDTO>('find/getRouteCodes', params).pipe(map(response => response.body));
    }

    getRouteOpStepRelForWorkInstrcutionMassUpdate(params: GetRouteOperationStepsForMassUpdateRequestDTO) {
        return this.doPut<GetRouteOperationStepsForMassUpdateReponseDTO>('getRouteOpStepRelForWorkInstrcutionMassUpdate', params).pipe(map(response => response.body));
    }

    findTaskCodeList(params: FindFormTaskCodeListRequestDTO) {
        return this.doPut<FindFormTaskCodeListResponseDTO>('find/getTaskCodeList', params).pipe(map(response => response.body));
    }

    getMDTaskCode(params: GTaskCodeRequestDTO) {
        return this.doPut<DmTaskCodeResponseDTO>("dm/getDMTaskCode", params).pipe(map(response => response.body));
    }

    getMDTaskCodeCM(params: GTaskCodeRequestDTO) {
        return this.doPut<DmTaskCodeResponseDTO>("dm/getDMTaskCode", params);
    }

    getAuditListFindForm(params: AuditFindFormRequestDTO) {
        return this.doPut<AuditFindFormResponseDTO>('find/getAuditListForFindForm', params).pipe(map(response => response.body));
    }

    getAmPassFailCodes(params: AmPassFailCodesRequestDTO) {
        return this.doPut<AmPassFailCodesResponseDTO>('audit/amPassFailCodes', params);
    }

    saveAmPassFailCode(params: AmPassFailCodeSaveRequestDTO) {
        return this.doPut<AmPassFailCodeSaveResponseDTO>('audit/saveAmPassFailCode', params);
    }

    findAssigneeList(params: FindAssigneeRequestDTO) {
        return this.doPut<FindAssigneeResponseDTO>('find/Assignee', params).pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO, hideLoadPanel?) {
        if (hideLoadPanel) {
            return this.doPut<ValidationAssignToDataResponseDTO>('nc/validateAssignTo', params, hideLoadPanel).pipe(map(response => response.body));
        } else {
            return this.doPut<ValidationAssignToDataResponseDTO>('nc/validateAssignTo', params).pipe(map(response => response.body));
        }
    }

    getDefaultContactsWithNames(params: SupplierDefaultContactRequestDTO) {
        return this.doPut<SupplierDefaultContactResponseDTO>('sm/getDefaultContactsWithNames', params).pipe(map(response => response.body));
    }

    getApprGroupsIds(params: ApprGroupsRequestDTO) {
        return this.doPut<ApprGroupsOverviewResponseDTO>('ac/getApprGroupsIds', params).pipe(map(response => response.body));
    }

    getObjectiveComments(params: AmObjectiveCommentsRequestDTO) {
        return this.doPut<AmObjectiveCommentsResponseDTO>('audit/amObjectiveComments', params);
    }

    saveAmObjectiveComment(params: AmObjectiveCommentSaveRequestDTO) {
        return this.doPut<AmObjectiveCommentSaveResponseDTO>('audit/saveAmObjectiveComment', params);
    }
    findDmDocumentList(params: ListDMDocumentsRequestDTO) {
        return this.doPut<ListDMDocumentsResponseDTO>('find/dmDocuments', params).pipe(map(response => response.body));
    }

    findMemoTextListAM(params: AmObjectiveCommentsRequestDTO) {
        return this.doPut<AmObjectiveCommentsResponseDTO>('audit/amObjectiveComments', params).pipe(map(response => response.body));
    }

    findStandardText(params: FindStandardTextRequestDTO) {
        return this.doPut<FindStandardTextResponseDTO>('find/findStandardText', params).pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.doPut<MemoResponseDTO>('getMemoText', params);
    }

    findCustomElement(params: FindCustomElementsRequestDTO) {
        return this.doPut<FindCustomElementsResponseDTO>('dataCapture/findElements', params).pipe(map(response => response.body));
    }

    findDataSegment(params: FindCustomElementsRequestDTO) {
        return this.doPut<FindCustomElementsResponseDTO>('find/dataSegment', params).pipe(map(response => response.body));
    }

    getCustomElementByPk(params: CustomElementGetByPkDTO) {
        return this.doPut<CustomElementResponseDTO>('dataCapture/getElementByPk', params);
    }
    createOrUpdateCustomElement(params: CustomElementCreateRequestDTO) {
        return this.doPut<CustomElementCreateResponseDTO>('dataCapture/createOrUpdateCustomElement', params);
    }
    deleteCustomElement(params: CustomElementDeleteReactivateRequestDTO) {
        return this.doPut<CustomElementDeleteReactivateResponseDTO>('dataCapture/deleteCustomElement', params);
    }
    reactivateCustomElement(params: CustomElementDeleteReactivateRequestDTO) {
        return this.doPut<CustomElementDeleteReactivateResponseDTO>('dataCapture/reactivateCustomElement', params);
    }
    customElementAuditTrail(params: CustomElementAuditTrailRequestDTO) {
        return this.doPut<DataSegmentAuditTrailDTO>('dataCapture/dataSegment/auditTrail', params);
    }
    updateSaveSfeSpcDataEntry(params: SfeSpcDataEntryUpdateRequestDTO) {
        return this.doPut<SfeSpcDataEntryUpdateResponseDTO>('dataCapture/updateSaveSfeSpcDataEntry', params);
    }
    getInventoryItemNumberRecords(params: GetInventoryRecordForTransactionOutRequestDTO) {
        return this.doPut<TCMInventoryListResponseDTO>('tcm/getInventoryItemNumberRecords', params);
    }

    getInspectionSkillLevelList(params: FindFormInspectionSkillLevelRequestDTO) {
        return this.doPut<InspectionSkillLevelResponseDTO>('find/getInspectionSkillLevelList', params).pipe(
            map(response => response.body)
        );
    }

    findSerialAssignList(params: FindFormSerialAssignRequestDTO) {
        return this.doPut<FindFormSerialAssignResponseDTO>('find/getSerialAssign', params).pipe(
            map(response => response.body)
        );
    }

    listProcedureCode(params: GtCommCodeRequestDTO) {
        return this.doPut<GtCommCodeReponseListDTO>("cm/getProcedureCode", params).pipe(
            map(response => response.body)
        );
    }

    findOperationList(params: FindOperationRequestDTO) {
        return this.doPut<FindOperationResponseDTO>('find/findOperationList', params).pipe(
            map(response => response.body)
        );
    }

    getTmTrainingTypeList(params: TrainingTypeListRequestDTO) {
        return this.doPut<TrainingTypeListResponseDTO>('cm/getTrainingTypeList', params).pipe(
            map(response => response.body)
        );
    }

    getStandardRemarkMemo(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.doPut<MemoResponseDTO>('memo', params, true).pipe(
            map(response => response.body)
        );
    }

    copyAttachments(params: AttachmentCopyRequestDTO): Observable<number> {
        return this.doPut<number>('copyAttachments', params).pipe(
            map(response => response.body),
        );
    }

    updateMDTaskCode(params: SaveOrUpdateDmTaskCodeRequestDTO) {
        return this.doPut<SaveOrUpdateDmTaskCodeResponseDTO>("dm/updateDMTaskCode", params);
    }

    getEnvironmentListForCodeMaintenance(params: EnvironmentListRequestDTO) {
        return this.doPut<EnvironmentListResponseDTO>('cm/getEnvironmentList', params);
    }

    saveOrUpdateEnvironment(params: EnvironmentUpdateRequestDTO) {
        return this.doPut<EnvironmentUpdateResponseDTO>('cm/updateSaveEnvironment', params);
    }

    listStockRoomCM(params: GtStockRoomRequestDTO) {
        return this.doPut<GtStockRoomResponseListDTO>("cm/getStockRoom", params);
    }

    saveUpdateStockRoom(params: GtStockRoomRequestDTO) {
        return this.doPut<GtStockRoomResponseDTO>("cm/saveOrUpdateStockRoom", params);
    }

    deleteStockRoom(params: GtStockRoomRequestDTO) {
        return this.doPut<GtStockRoomResponseDTO>("cm/deleteStockRoom", params);
    }

    saveUpdateStockRoomLocation(params: GtLocationRequestDTO) {
        return this.doPut<GtLocationResponseDTO>("cm/saveOrUpdateStockRoomLocation", params);
    }

    deleteStockRoomLocation(params: GtLocationRequestDTO) {
        return this.doPut<GtLocationResponseDTO>("cm/deleteStockRoomLocation", params);
    }

    saveOrUpdateAssetFamily(params: GtToolFamilyRequestDTO) {
        return this.doPut<GtToolFamilyResponseDTO>('cm/updateSaveToolFamily', params);
    }

    saveOrUpdateConsumableItem(params: GtConsumablesSaveUpdateRequestDTO) {
        return this.doPut<GtConsumablesSaveUpdateResponseDTO>('gt/saveOrUpdateConsumableItem', params);
    }

    updateGridLayoutConfig(user, gridName, gUserSettingsPk, configName, gridSetting, isPublic, securityGroups, whereFrom) {
        if (gridSetting.selectedRowKeys) {
            delete gridSetting.selectedRowKeys;
        }

        const settings = JSON.stringify(gridSetting);
        const params = {
            "loginId": user.getLoginId(),
            "businessUnit": user.getUserData().businessUnit,
            "screenName": gridName,
            "gUserSettingsPk": gUserSettingsPk,
            "configName": configName,
            "ldata": settings,
            "isPublic": isPublic,
            "securityGroups": securityGroups,
            "whereFrom": whereFrom
        };
        this.gridLayoutConfigCache = {};
        return this.doPut<GridConfigUpdateResponseDTO>('updateGridLayout', params, true).pipe(
            map(response => response.body)
        )
    }

    getGridLayout(user, gridName, configName) {
        if (gridName) {
            const params = {
                "loginId": user ? user.getLoginId() : null,
                "moduleId": 'WEB',
                "screenName": gridName,
                "configName": configName
            };

            return firstValueFrom(this.doPut<GridLayoutDTO>('getGridLayout', params, true).pipe(
                map(response => response.body))).
                then(data => {
                    if (data.ldata) return JSON.parse(data.ldata);
                    else return {};
                });
        } else {
            return Promise.resolve({});
        }
    }


    getGridLayoutConfigList(user, gridName: string, whereFrom?: string) {
        let params: GetGridLayoutRequestDTO = {
            "loginId": user ? user.getLoginId() : null,
            "moduleId": 'WEB',
            "screenName": gridName,
            "businessUnit": user ? user.getUserData().businessUnit : null,
            "whereFrom": whereFrom
        };
        if (gridName) {
            let key = JSON.stringify(params);
            if (this.gridLayoutConfigCache[key]) {
                return Promise.resolve(lodash.cloneDeep(this.gridLayoutConfigCache[key]));
            } else {
                return firstValueFrom(this.doPut<GridConfigListDTO>('getGridConfigList', params, true).pipe(map(response => response.body))).then(result => {
                    this.gridLayoutConfigCache[key] = result.gridConfigs;
                    return lodash.cloneDeep(result.gridConfigs);
                });
            }
        } else {
            return Promise.resolve(null);
        }
    }

    deleteGridLayoutCofig(params: GridConfigDeleteRequestDTO) {
        this.gridLayoutConfigCache = {};
        return this.doPut<GridConfigDeleteResponseDTO>('deleteGridConfig', params, true).pipe(
            map(response => response.body)
        );
    }

    getFindFormMemo(memoRequestDto: MemoRequestDTO) {
        return this.getMemo(memoRequestDto).pipe(map(response => response.body));
    }

    findAlternatePartList(params: FindFormAltItemRequestDTO) {
        return this.doPut<FindFormAltItemResponseDTO>('find/getAlternatePart', params).pipe(map(response => response.body));
    }

    findInventoryItemNumberList(params: TCMInventoryFindFormQueryRequestDTO) {
        return this.doPut<TCMInventoryListFindFormResponseDTO>('tcm/TcmInventoryListFindForm', params).pipe(map(response => response.body));
    }

    checkWorkOrderAllocationStatus(params: TcmInventoryWorkOrderDataDTO) {
        return this.doPut<BaseDTO>('tcm/checkWorkOrderAllocationStatus', params).pipe(map(response => response.body));
    }

    getInventoryStatusByStatusType(params: TcmInventoryStatusByStatusTypeRequestDTO) {
        return this.doPut<TcmInventoryStatusByStatusTypeResponseDTO>("tcm/getInventoryStatusByStatusType", params).pipe(map(response => response.body));
    }
    getNotificationTemplates(params: GetNotificationTemplateRequestDTO) {
        return this.doPut<GetNotificationTemplateResponseDTO>("notificationTemplate/getNotificationTemplates", params).pipe(map(response => response.body));
    }

    saveNotificationTemplate(params: SaveNotificationTemplateDTO) {
        return this.doPut<SaveNotificationTemplateDTO>("notificationTemplate/saveNotificationTemplate", params).pipe(map(response => response.body));
    }

    getItemMasterHold(params: ItemMasterHoldRequestDTO) {
        return this.doPut<ItemMasterHoldResponseDTO>('getItemMasterOnHold', params).pipe(map(response => response.body));
    }

    saveUpdateChangeClassification(params: ChangeClassificationUpdateRequestDTO) {
        return this.doPut<ChangeClassificationUpdateResponseDTO>('cm/updateSaveChangeClassification', params);
    }

    getChangeClassificationList(params: ChangeClassificationListRequestDTO) {
        return this.doPut<ChangeClassificationListResponseDTO>('cm/getChangeClassificationList', params);
    }
    saveUpdateChangePriority(params: ChangePriorityUpdateRequestDTO) {
        return this.doPut<ChangePriorityUpdateResponseDTO>('cm/updateSaveChangePriority', params);
    }

    getChangePriorityList(params: ChangePriorityListRequestDTO) {
        return this.doPut<ChangePriorityListResponseDTO>('cm/getChangePriorityList', params);
    }

    saveOrUpdateEventLocation(params: EventLocationUpdateRequestDTO) {
        return this.doPut<EventLocationUpdateResponseDTO>('cm/updateSaveEventLocation', params);
    }

    getEventLocationListForCodeMaintenance(params: EventLocationListRequestDTO) {
        return this.doPut<EventLocationListResponseDTO>('cm/getEventLocationList', params);
    }

    getManufacturerSiteListForCodeMaintenance(params: ManufacturerSiteListRequestDTO) {
        return this.doPut<ManufacturerSiteListResponseDTO>('cm/getManufacturerSiteList', params);
    }

    saveOrUpdateManufacturerSite(params: ManufacturerSiteUpdateRequestDTO) {
        return this.doPut<ManufacturerSiteUpdateResponseDTO>('cm/updateSaveManufacturerSite', params);
    }

    getSourceCodeList(params: SourceCodeListRequestDTO) {
        return this.doPut<SourceCodeListResponseDTO>('cm/getSourceCodeList', params);
    }

    updateSaveSourceCode(params: SourceCodeUpdateRequestDTO) {
        return this.doPut<SourceCodeUpdateResponseDTO>('cm/updateSaveSourceCode', params);
    }

    saveOrUpdateClauseCode(params: ClauseCodeUpdateRequestDTO) {
        return this.doPut<ClauseCodeUpdateResponseDTO>('cm/updateSaveClauseCode', params);
    }

    deleteOrReactivateClauseCode(params: ClauseCodeDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteOrReactivateClauseCode', params);
    }
    getCaHumanFactoryCategoryListByQuery(params: CaHumanFactoryCategoryListRequestDTO) {
        return this.doPut<CaHumanFactoryCategoryListResponseDTO>('ca/getCaHumanFactoryCategoryListByQuery', params);
    }

    saveCaHumanFactoryCategoryData(params: CAHumanFactoryCategorySaveUpdateRequestDTO) {
        return this.doPut<ResultDTO>('ca/updateCaHumanFactoryCategory', params);
    }

    getCostWorkTypeList(params: CostWorkTypeListRequestDTO) {
        return this.doPut<CostWorkTypeListResponseDTO>('cm/getCostWorkTypeList', params);
    }

    updateSaveCostWorkType(params: CostWorkTypeUpdateRequestDTO) {
        return this.doPut<CostWorkTypeUpdateResponseDTO>('cm/updateSaveCostWorkType', params);
    }

    deleteAssetLimitation(params: AssetLimitationRequestDTO) {
        return this.doPut<AssetLimitationResponseDTO>("cm/deleteAssetLimitation", params);
    }

    getAssetLimitationList(params: AssetLimitationRequestDTO) {
        return this.doPut<AssetLimitationResponseListDTO>("cm/assetLimitation", params);
    }

    saveUpdateAssetLimitation(params: AssetLimitationRequestDTO) {
        return this.doPut<AssetLimitationResponseDTO>("cm/saveOrUpdateAssetLimitation", params);
    }

    listFederalSupplyClassification(params: GtFedSupplyClassRequestDTO) {
        return this.doPut<GtFedSupplyClassResponseListDTO>("cm/getFederalSupplyClassification", params);
    }

    saveUpdateFederalSupplyClassification(params: GtFedSupplyClassRequestDTO) {
        return this.doPut<GtFedSupplyClassResponseDTO>("cm/saveOrUpdateFederalSupplyClassification", params);
    }

    findRecordLockList(params: RecordLockFindFormRequestDTO) {
        return this.doPut<RecordLockFindFormResponseDTO>('find/recordLock', params).pipe(
            map(response => response.body)
        );
    }

    updateSaveStandardText(params: StandardTextUpdateRequestDTO) {
        return this.doPut<StandardTextUpdateResponseDTO>('cm/updateSaveStandardText', params);
    }

    getStandardTextList(params: StandardTextListRequestDTO) {
        return this.doPut<StandardTextListResponseDTO>('cm/getStandardTextList', params);
    }

    saveUpdateTmSkillClassification(params: SkillClassificationUpdateRequestDTO) {
        return this.doPut<SkillClassificationUpdateResponseDTO>('cm/updateSaveSkillClassification', params);
    }

    getTmSurveyFollowUpFreqList(params: SurveyFollowUpListRequestDTO) {
        return this.doPut<SurveyFollowUpListResponseDTO>('cm/getSurveyFollowUpList', params);
    }

    saveUpdateTmSurveyFollowUpFreq(params: SurveyFollowUpUpdateRequestDTO) {
        return this.doPut<SurveyFollowUpUpdateResponseDTO>('cm/updateSaveSurveyFollowUp', params);
    }

    getTmTrainingMethodList(params: TrainingMethodListRequestDTO) {
        return this.doPut<TrainingMethodListResponseDTO>('cm/getTrainingMethodList', params);
    }

    saveUpdateTmTrainingMethod(params: TrainingMethodUpdateRequestDTO) {
        return this.doPut<TrainingMethodUpdateResponseDTO>('cm/updateSaveTrainingMethod', params);
    }

    getTmRoomSetupList(params: RoomSetupListRequestDTO) {
        return this.doPut<RoomSetupListResponseDTO>('cm/getRoomSetupList', params);
    }

    saveUpdateTmRoomSetup(params: RoomSetupUpdateRequestDTO) {
        return this.doPut<RoomSetupUpdateResponseDTO>('cm/updateSaveRoomSetup', params);
    }

    saveUpdateTmTrainingType(params: TrainingTypeUpdateRequestDTO) {
        return this.doPut<TrainingTypeUpdateResponseDTO>('cm/updateSaveTrainingType', params);
    }

    getAssetStatusList(params: GetAssetStatusListRequestDTO) {
        return this.doPut<GetAssetStatusListResponseDTO>('gt/getAssetStatusList', params).pipe(map(response => response.body));
    }

    findAssetNumberList(params: FindFormAssetNumberRequestDTO) {
        return this.doPut<FindFormAssetNumberResponseDTO>('find/getAssetNumberList', params).pipe(map(response => response.body));
    }

    getTmEscalationList(params: TmEscalationRequestDTO) {
        return this.doPut<TmEscalationResponseDTO>('tm/getTmEscalationList', params);
    }

    AmTypeToCommCritAuditList(params: AmTypeToCommCritAuditListRequestDTO) {
        return this.doPut<AmTypeToCommCritAuditListResponseDTO>('audit/AmTypeToCommCritAuditList', params);
    }

    updateTmEscalation(params: TmEscalationUpdateRequestDTO) {
        return this.doPut<BaseDTO>('tm/updateTmEscalation', params);
    }
    deleteAssetCategory(params: GtCategoryRequestDTO) {
        return this.doPut<GtCategoryResponseDTO>("cm/deleteOrReActivateAssetCategory", params);
    }
    saveUpdateChangeDisposition(params: ChangeDispositionUpdateRequestDTO) {
        return this.doPut<ChangeDispositionUpdateResponseDTO>('cm/updateSaveChangeDisposition', params);
    }

    getChangeDispositionList(params: ChangeDispositionListRequestDTO) {
        return this.doPut<ChangeDispositionListResponseDTO>('cm/getChangeDispositionList', params);
    }

    getMassDocReassignmentQueryList(params: MassDocReassignQueryRequestDTO) {
        return this.doPut<MassDocReassignQueryResponseDTO>('getMassDocsReassignmentQueryResult', params);
    }

    updateMassRecReassignment(params: MassDocumentReassignmentUpdateRequestDTO) {
        return this.doPut<MassDocumentReassignmentUpdateRequestDTO>('updateMassDocReassignment', params);
    }

    deleteWorkDay(params: WorkDayRequestDTO) {
        return this.doPut<SuccessDTO>('workday/deleteWorkDay', params);
    }

    saveWorkDay(params: WorkDayRequestDTO) {
        return this.doPut<SuccessDTO>('workday/saveWorkDay', params);
    }

    listAssetCategory(params: GtCategoryRequestDTO) {
        return this.doPut<GtCategoryResponseListDTO>("cm/assetCategory", params);
    }

    newWorkDays(params: WorkDaysNewRequestDTO) {
        return this.doPut<WorkDaysResponseDTO>('workday/newWorkDays', params);
    }

    saveUpdateAssetCategory(params: GtCategoryRequestDTO) {
        return this.doPut<GtCategoryResponseDTO>('cm/saveOrUpdateAssetCategory', params);
    }

    getAcWorkDays(params: DateRangeRequestDTO) {
        return this.doPut<WorkDaysResponseDTO>('workday/getWorkDays', params);
    }

    deleteAssetClassification(params: GtToolClassRequestDTO) {
        return this.doPut<GtToolClassResponseDTO>("cm/deleteAssetClassification", params);
    }

    saveUpdateAssetClassification(params: GtToolClassRequestDTO) {
        return this.doPut<GtToolClassResponseDTO>("cm/saveOrUpdateAssetClassification", params);
    }

    deleteAssetCriticality(params: GtToolCriticalityRequestDTO) {
        return this.doPut<GtToolCriticalityResponseDTO>("cm/deleteAssetCriticality", params);
    }

    saveUpdateAssetCriticality(params: GtToolCriticalityRequestDTO) {
        return this.doPut<GtToolCriticalityResponseDTO>("cm/saveOrUpdateAssetCriticalityCodes", params);
    }

    deleteFederalSupplyCode(params: GtFedSupplyCodeRequestDTO) {
        return this.doPut<GtFedSupplyCodeResponseDTO>("cm/deleteFederalSupplyCode", params);
    }

    saveOrUpdateFederalSupplyCode(params: GtFedSupplyCodeRequestDTO) {
        return this.doPut<GtFedSupplyCodeResponseDTO>("cm/saveOrUpdateFederalSupplyCode", params);
    }

    getGTransactLog(params: GTransactLogRequestDTO) {
        return this.doPut<GTransactLogResponseListDTO>('cm/getGTransactLog', params);
    }

    listFederalSupplyCode(params: GtFedSupplyCodeRequestDTO) {
        return this.doPut<GtFedSupplyCodeResponseListDTO>("cm/getFederalSupplyCode", params);
    }
    listIntervalType(params: GtIntervalRequestDTO) {
        return this.doPut<GtIntervalResponseListDTO>("cm/getIntervalType", params);
    }
    saveUpdateIntervalType(params: GtIntervalRequestDTO) {
        return this.doPut<GtIntervalResponseDTO>("cm/saveOrUpdateIntervalType", params);
    }

    deleteIntervalType(params: GtIntervalRequestDTO) {
        return this.doPut<GtIntervalResponseDTO>("cm/deleteIntervalType", params);
    }

    saveUpdateProcedureCode(params: GtCommCodeRequestDTO) {
        return this.doPut<GtCommCodeReponseDTO>("cm/saveOrUpdateProcedureCode", params);
    }

    getInspectionLevelListForCodeMaintenance(params: InspectionLevelListRequestDTO) {
        return this.doPut<InspectionLevelListResponseDTO>('cm/getInspectionLevelList', params);
    }

    saveOrUpdateInspectionLevel(params: InspectionLevelUpdateRequestDTO) {
        return this.doPut<InspectionLevelUpdateResponseDTO>('cm/updateSaveInspectionLevel', params);
    }

    deleteProcedureCode(params: GtCommCodeRequestDTO) {
        return this.doPut<GtCommCodeReponseDTO>("cm/deleteProcedureCode", params);
    }

    saveOrUpdateSfeWorkOrderPriority(params: SfeWorkOrderPriorityUpdateRequestDTO) {
        return this.doPut<SfeWorkOrderPriorityUpdateResponseDTO>('cm/saveOrUpdateSfeWorkOrderPriority', params);
    }

    getSfeWorkOrderPriorityListResult(params: SfeWorkOrderPriorityListRequestDTO) {
        return this.doPut<SfeWorkOrderPriorityListResponseDTO>('cm/getSfeWorkOrderPriorityList', params);
    }

    updateSaveRskPotentialAreasOfImpactRecord(params: PotentialAreasOfImpactSaveUpdateRequestDTO) {
        return this.doPut<PotentialAreasOfImpactSaveUpdateResponseDTO>('rsk/saveUpdateRskPotentialAreasOfImpactRecord', params);
    }

    getQICCodesList(params: CodeRequestDTO) {
        return this.doPut<SrQICCodeListingResponseDTO>('configuration/qicCodes/list', params);
    }

    createQICCode(params: CodeCreateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/qicCodes/create', params);
    }

    getFactoryOperationData(params: FactoryListRequestDTO) {
        return this.doPut<FactoryOperationDataResponseDTO>('ncGeneral/getFactoryOperationData', params);
    }

    deleteFactoryToOperationCode(params: FactoryOperationRelDeleteRequest) {
        return this.doPut<FactoryOperationDataResponseDTO>('ncGeneral/deleteFactoryToOperationCode', params);
    }

    saveFactoryToOperationCode(params: FactoryOperationRelSaveRequestDTO) {
        return this.doPut<FactoryOperationDataResponseDTO>('ncGeneral/saveFactoryToOperationCode', params);
    }

    updateQICCode(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/qicCodes/update', params);
    }

    reactivateQICCode(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/qicCodes/reactivate', params);
    }

    deleteQICCodes(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/qicCodes/delete', params);
    }

    createCapability(params: CodeCreateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/capability/create', params);
    }

    getCapabilityCodeList(params: CapabilityCodesListRequestDTO) {
        return this.doPut<CapabilityCodesListResponseDTO>('cm/getCapabilityCodeList', params);
    }

    updateCapability(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/capability/update', params);
    }

    deleteCapability(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/capability/delete', params);
    }

    reactivateCapability(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/capability/reactivate', params);
    }

    chGetVoidComplaintList(params: GetChVoidComplaintRequestDTO) {
        return this.doPut<GetChVoidComplaintResponsetDTO>('ch/getVoidComplaintList', params);
    }

    getSupplierTypeList(params: CodeRequestDTO) {
        return this.doPut<SupplierTypeListingResponseDTO>('configuration/supplierType/list', params);
    }

    voidCorrectiveAction(params: CaVoidDTO) {
        return this.doPut<ResultDTO>('ca/voidCorrectiveAction', params);
    }

    createSupplierType(params: CodeCreateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierType/create', params);
    }

    updateSupplierType(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierType/update', params);
    }

    reactivateSupplierType(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierType/reactivate', params);
    }

    deleteSupplierType(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierType/delete', params);
    }

    getSurveyApprovalClass(params: CodeRequestDTO) {
        return this.doPut<SurveyApprovalListingResponseDTO>('configuration/surveyApproval/list', params);
    }

    updateSurveyApprovalClass(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/surveyApproval/update', params);
    }

    getNcFactoryList(params: FactoryListRequestDTO) {
        return this.doPut<FactoryListResponseDTO>('ncGeneral/getFactoryList', params);
    }

    createSurveyApprovalClass(params: CodeCreateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/surveyApproval/create', params);
    }

    chVoidChIdentificationStatus(params: VoidChIdentificationStatusRequestDTO) {
        return this.doPut<BaseDTO>('ch/voidChIdentificationStatus', params);
    }

    reactivateSurveyApprovalClass(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/surveyApproval/reactivate', params);
    }

    deleteSurveyApprovalClass(params: CodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/surveyApproval/delete', params);
    }

    deleteOrReactivateAssetFamilyRecord(params: GtToolFamilyRequestDTO) {
        return this.doPut<GtToolFamilyResponseDTO>('cm/deleteGtToolFamily', params);
    }

    getGSkillLevelOverrideList(params: GSkillLevelOverrideListRequestDTO) {
        return this.doPut<GSkillLevelOverrideListResponseDTO>('cm/getGSkillLevelOverrideList', params);
    }
    emailReport(params: BaseReportDTO) {
        return this.doPut<BaseDTO>('emailReport', params);
    }

    saveUpdateStandardClosure(params: StandardClosureUpdateRequestDTO) {
        return this.doPut<StandardClosureUpdateResponseDTO>('cm/updateSaveStandardClosure', params);
    }

    getStandardClosureList(params: StandardClosureListRequestDTO) {
        return this.doPut<StandardClosureListResponseDTO>('cm/getStandardClosureList', params);
    }

    listIndustrialSecurityClassification(params: GtIndustrialSecClassRequestDTO) {
        return this.doPut<GtIndustrialSecClassResponseListDTO>("cm/getIndustrialSecurityClassification", params);
    }

    saveUpdateIndustrialSecurityClassification(params: GtIndustrialSecClassRequestDTO) {
        return this.doPut<GtIndustrialSecClassResponseDTO>("cm/saveOrUpdateIndustrialSecurityClassification", params);
    }

    deleteIndustrialSecurityClassification(params: GtIndustrialSecClassRequestDTO) {
        return this.doPut<GtIndustrialSecClassResponseDTO>("cm/deleteIndustrialSecurityClassification", params);
    }

    saveUpdateStandardDisposition(params: StandardDispositionUpdateRequestDTO) {
        return this.doPut<StandardDispositionUpdateResponseDTO>('cm/updateSaveStandardDisposition', params);
    }

    getRiSkipLotTmplList(params: RiSkipLotTmplListRequestDTO) {
        return this.doPut<RiSkipLotTmplListResponseDTO>("ri/getRiSkipLotTmplList", params);
    }

    updateSaveRiSkipLotTmpl(params: RiSkipLotTmplUpdateRequestDTO) {
        return this.doPut<RiSkipLotTmplUpdateResponseDTO>("ri/updateSaveRiSkipLotTmpl", params);
    }

    getRiPriorityList(params: RiPriorityListRequestDTO) {
        return this.doPut<RiPriorityListResponseDTO>("ri/getRiPriorityList", params);
    }

    saveOrUpdateRiPriority(params: RiPriorityUpdateRequestDTO) {
        return this.doPut<RiPriorityUpdateResponseDTO>("ri/updateSaveRiPriority", params);
    }

    updateRiRecordsPriority(params: RiPriorityUpdateRequestDTO) {
        return this.doPut<RiPriorityUpdateResponseDTO>("ri/updateRiRecordsPriority", params);
    }

    deleteRiPriority(params: RiPriorityDeleteRequestDTO) {
        return this.doPut<BaseDTO>("ri/deleteRiPriority", params);
    }

    getRiCritRequiredToolsValidationData(params: RICriteriaRequestDTO) {
        return this.doPut<RiCritReqToolsValidationResponseDTO>("ri/getRiCritRequiredToolsValidationData", params);
    }

    getTcmInventoryListForRiTransacts(params: RITransactInventoryRequestDTO) {
        return this.doPut<TcmInventoryListResponseDTO>("ri/getTcmInventoryListForRiTransacts", params).pipe(map(response => response.body));
    }

    getToolTypeToStockRoom(params: BaseRequestDTO) {
        return this.doPut<GtStockRoomListResponse>("gt/toolTypeStockRoomRel", params).pipe(map(response => response.body));
    }

    loadUILayout(params: LoadLayoutRequestDTO) {
        return this.doPut<LoadLayoutResponseDTO>('uiLayout/loadLayout', params);
    }

    saveUILayout(params: SaveLayoutRequestDTO) {
        return this.doPut<SaveLayoutResponseDTO>('uiLayout/saveLayout', params);
    }

    getSkillLevelValidation(params: SkillLevelValidationRequestDTO) {
        return this.doPut<SkillLevelValidationResponseDTO>('skillValidation/getSkillLevelValidation', params).pipe(map(response => response.body));
    }

    checkSkillOverride(params: SkillLevelOverrideDTO) {
        return this.doPut<GSkillLevelOverrideListResponseDTO>('skillValidation/checkSkillOverride', params).pipe(map(response => response.body));
    }

    checkSkillLevelActive(params: CheckSkillLevelActiveRequestDTO) {
        return this.doPut<CheckSkillLevelActiveResponseDTO>('skillValidation/checkSkillLevelActive', params).pipe(map(response => response.body));
    }

    supervisorAuthenticate(params: SupervisorAuthenticateRequestDTO) {
        return this.doPut<SupervisorAuthenticateResponseDTO>('sf/supervisorValidate', params).pipe(map(response => response.body));
    }

    getViewConsumableTransactionsList(params: GtInventoryTransListRequestDTO) {
        return this.doPut<GtInventoryTransListResponseDTO>('gt/getViewConsumableTransactionsList', params);
    }

    getPersonnelIdWithExpiredSkill(params: PersonnelIdWithExpiredSkillRequestDTO) {
        return this.doPut<ExpiredSkillPersonnelIdResponseDTO>("tm/getPersonnelIdWithExpiredSkill", params).pipe(map(response => response.body));
    }

    listRepair(params: GtRepairCdRequestDTO) {
        return this.doPut<GtRepairCdResponseListDTO>("cm/getRepair", params);
    }
    saveUpdateRepair(params: GtRepairCdRequestDTO) {
        return this.doPut<GtRepairCdResponseDTO>("cm/saveOrUpdateRepair", params);
    }

    deleteRepair(params: GtRepairCdRequestDTO) {
        return this.doPut<GtRepairCdResponseDTO>("cm/deleteRepair", params);
    }

    getRiPriorityByInspList(params: RiPriorityByInspListRequestDTO) {
        return this.doPut<RiPriorityByInspListResponseDTO>('ri/getRiPriorityByInspList', params);
    }

    getSupplierName(params: SupplierNameRequestDTO) {
        return this.doPut<SupplierNameResponseDTO>('SupplierPerformance/validateSupplier', params, true);
    }

    updateRiRecordPriority(params: RiRecordPriorityUpdateRequestDTO) {
        return this.doPut<RiRecordPriorityUpdateResponseDTO>('ri/updateRiRecordPriority', params);
    }
    getApqVoidList(params: ApqVoidDataRequestDTO) {
        return this.doPut<ApqVoidDataResponseDTO>('apq/getApqVoidData', params);
    }

    getChTypes(params: ChTypeListRequestDTO) {
        return this.doPut<ChTypeListResponseDTO>('ch/getChTypeList', params);
    }
    getAuditTrail(params: AuditTrailRequestDTO) {
        return this.doPut<AuditTrailResponseDTO>('getAuditTrail', params);
    }

    getChTypeList(params: ChTypeRequestDTO) {
        return this.doPut<ChTypeListResponseDTO>('ch/getChTypes', params);
    }

    getChEscalationList(params: ChEscalationListRequestDTO) {
        return this.doPut<ChEscalationListResponseDTO>('ch/getChEscalationList', params);
    }

    chEscalationUpdate(params: ChEscalationUpdateRequestDTO) {
        return this.doPut<ChEscalationUpdateResponseDTO>('ch/chEscalationUpdate', params);
    }

    getRskTypeListforCurrentBu(params: BaseRequestDTO) {
        return this.doPut<RskTypeListResponseDTO>('rsk/getRskTypeListForEscRsk', params);
    }

    getRskListForEscRsk(params: RskListForEscRequestDTO) {
        return this.doPut<RskListForEscResponseDTO>('rsk/getRskListForEscRsk', params);
    }

    saveRskEscalationData(params: SaveRskEscalationDataRequestDTO) {
        return this.doPut<RskListForEscResponseDTO>('rsk/saveRskEscalationData', params);
    }
    voidApq(params: ApqVoidRequestDTO) {
        return this.doPut<ResultDTO>('apq/voidApqDocument', params);
    }

    getNcVoidList(params: NcVoidDataRequestDTO) {
        return this.doPut<NcVoidDataResponseDTO>('nc/getNcVoidData', params);
    }

    nonconformanceGetNcType(request: NcTypeRequestDTO) {
        return this.doPut<NcTypeRecResponseDTO>('Nonconformances/getNcType', request);
    }

    getApqSubscriptionList(params: ApqSubscriptionListRequestDTO) {
        return this.doPut<ApqSubscriptionListResponseDTO>('subscription/getApqSubscriptionList', params);
    }

    updateSaveApqSubscriptionRelation(params: ApqSubscriptionSaveUpdateRequestDTO) {
        return this.doPut<ApqSubscriptionSaveUpdateResponseDTO>('subscription/updateSaveApqSubscriptionRelation', params);
    }

    deleteApqSubscriptionRelation(params: ApqSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>('subscription/deleteApqSubscriptionRelation', params);
    }
    getFmeVoidList(params: FmeVoidDataRequestDTO) {
        return this.doPut<FmeVoidDataResponseDTO>('fme/getFmeVoidData', params);
    }

    getApqAuxiliaryData(params: BaseRequestDTO) {
        return this.doPut<ApqAuxiliaryDataResponseDTO>('apq/getApqAuxiliaryData', params);
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.doPut<CustomElementGetResponseDTO>('dataCapture/getAllElements', params);
    }

    getSavedCustomElementDataForApq(params: ApqCustomDataGetRequestDTO) {
        return this.doPut<ApqCustomDataGetResponseDTO>('apq/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForApq(params: ApqCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('apq/dataCapture/saveData', params);
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.doPut<CustomElementActivationResponseDTO>('dataCapture/updateRecordsToElementsRelation', params);
    }

    getApqTypesToCreate(params: BaseRequestDTO) {
        return this.doPut<ApqTypeResponseDTO>('apq/getApqTypesToCreate', params);
    }

    processToNextAPQStatus(params: ApqProcessStatusRequestDTO) {
        return this.doPut<ApqCreateOrUpdateResponseDTO>('apq/processToNextStatus', params);
    }

    reverseApqRecord(params: ApqReverseRequestDTO) {
        return this.doPut<ApqCreateOrUpdateResponseDTO>('apq/reverseApqRecord', params);
    }

    getApqTypeHist(params: ApqTypeRequestDTO) {
        return this.doPut<ApqTypeHistResponseDTO>('apq/getApqTypeHist', params);
    }

    saveOrUpdateApqRecord(params: ApqCreateOrUpdateRequestDTO) {
        return this.doPut<ApqCreateOrUpdateResponseDTO>('apq/createOrUpdate', params);
    }

    getApqProcessReportList(params: BaseRequestDTO) {
        return this.doPut<ApqProcessReportListResponseDTO>('apq/getApqProcessReportList', params);
    }

    getApqTypeToRptTypeRelList(params: BaseRequestDTO) {
        return this.doPut<ApqTypeToRptTypeRelListResponseDTO>('apq/getApqTypeToRptTypeRelList', params);
    }

    reassignApqRecord(params: ReassignApqRequestDTO) {
        return this.doPut<ApqCreateOrUpdateResponseDTO>('apq/reassignApqRecord', params);
    }

    getApqTaskPlanList(params: ApqTaskPlanListRequestDTO) {
        return this.doPut<ApqTaskPlanListResponseDTO>('apq/getApqTaskPlanList', params);
    }

    getDmEscalationList(params: GetDmEscalationListRequestDTO) {
        return this.doPut<GetDmEscalationListResponseDTO>('dm/getDmEscalationList', params);
    }

    updateDmEscalationRecord(params: UpdateDmEscalationRequestDTO) {
        return this.doPut<UpdateDmEscalationResponseDTO>('dm/updateDmEscalationRecord', params);
    }
    voidFme(params: FmeVoidRequestDTO) {
        return this.doPut<ResultDTO>('fme/voidFmeDocument', params);
    }

    saveUpdateDispositionCode(params: DispositionCodeUpdateRequestDTO) {
        return this.doPut<DispositionCodeUpdateResponseDTO>('cm/updateSaveDispositionCode', params);
    }

    getNcTypeListForCodeMaintenance(params: NcTypeRequestDTO) {
        return this.doPut<NcTypeListResponseDTO>('maint/getNcTypeListForBU', params);
    }

    getNcListForEsca(params: NcListEscalationRequestDTO) {
        return this.doPut<NonconformListResponseDTO>('ncGeneral/getNcListForEsca', params);
    }

    saveEscalationData(params: SaveEscalationDataRequestDTO) {
        return this.doPut<NonconformListResponseDTO>('ncGeneral/saveEscalationData', params);
    }

    getCmTypeListforCurrentBu(params: BaseRequestDTO) {
        return this.doPut<CmTypeListResponseDTO>('cm/getCmTypeListForEscCm', params);
    }

    getCmListForEscCm(params: CmListEscalationRequestDTO) {
        return this.doPut<CmListForEscResponseDTO>('cm/getCmListForEscCm', params);
    }

    saveCmEscalationData(params: SaveCmEscalationDataRequestDTO) {
        return this.doPut<CmListForEscResponseDTO>('cm/saveCmEscalationData', params);
    }

    getGSerialAssignRecords(params: GetGSerialAssignRecordsRequestDTO) {
        return this.doPut<GetGSerialAssignRecordsResponseDTO>('getGSerialAssignRecords', params).pipe(map(response => response.body)); // returns 0-n records
    }

    getCurrentDBTime() {
        return this.doPut<CurrentDateResponseDTO>('getCurrentDBDate', {}).pipe(map(response => response.body));
    }

    externalClockInOut(params: ExternalClockDataRequestDTO) {
        return this.doPut<BaseDTO>('sf/externalClockInOut', params).pipe(map(response => response.body));
    }

    saveMultiClockOffRecords(params: SaveClockOffRequestDTO) {
        return this.doPut<SfeClockOnOffResponseDTO>('sf/saveMultiClockOffRecords', params).pipe(map(response => response.body));
    }

    saveClockOnClockOffData(params: SaveDataClockOnClockOffRequestDTO) {
        return this.doPut<SfeClockOnOffResponseDTO>('sf/saveClockOnClockOffRecord', params).pipe(map(response => response.body));
    }

    loginAuthenticate(params: SupervisorAuthenticateRequestDTO) {
        return this.doPut<SupervisorAuthenticateResponseDTO>('sfe/loginValidate', params).pipe(map(response => response.body));
    }

    getSfeClockState(params?: SFEClockRequestDTO) {//can grab other loginId clock states, ex: witnesses.
        if (params) {
            return this.doPut<SFEClockDTO>('sf/getClockState', params).pipe(map(response => response.body));
        } else {
            return this.doPut<SFEClockDTO>('sf/getClockState', {}).pipe(map(response => response.body));
        }
    }

    getExtClockedInDataForCurrentLoggedInUser(params: BaseRequestDTO) {
        return this.doPut<ExternalClockDataResponseDTO>('sf/getExternalClockedInData', params).pipe(map(response => response.body));
    }

    getClockedInForWOStep(params: SFEClockedInForWOStepRequestDTO) {
        return this.doPut<SFEClockResponseDTO>('sfe/getClockedInForWOStep', params).pipe(map(response => response.body));
    }

    getClockStateForMultipleStep(params: SFEClockStateForMultipleStepRequestDTO) {
        return this.doPut<SFEClockStateForMultipleStepResponseDTO>('sf/getClockStateForMultipleStep', params).pipe(map(response => response.body));
    }

    saveMultipleClockOnClockOffData(params: SaveMultipleDataClockOnClockOffRequestDTO) {
        return this.doPut<SfeMultipleClockOnOffResponseDTO>('sf/saveMultipleClockOnClockOffRecord', params).pipe(map(response => response.body));
    }

    clockOnValidation(params: SFEClockOnValidationsRequestDTO) {
        return this.doPut<SFEClockOnValidationsResponseDTO>('sf/clockOnValidation', params).pipe(map(response => response.body));
    }

    queryApqList(params: QueryRequestDTO) {
        return this.doPut<ApqListResponseDTO>('apq/queryApqList', params);
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.doPut<SaveRecordLockResponseDTO>("updateRecordLockWithNewSession", params);
    }

    lockRecord(qryParams: RecordLockingRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('lockRecord', qryParams, true);
    }

    lockRecordWithValue(qryParams: RecordLockingRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('lockRecordWithValue', qryParams, true);
    }

    unLockRecord(qryParams: RecordLockingRequestDTO, sync: boolean) {
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut<RecordLockingResponseDTO>('unLockRecord', qryParams, false);
        } else {
            return this.doPut<RecordLockingResponseDTO>('unLockRecord', qryParams);
        }
    }

    recordLockStatus(recordLockRequestDto: RecordLockingRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<RecordLockStatusDTO>('recordLockStatus', recordLockRequestDto, hideLoadPanel);
    }

    deleteApq(params: ApqDeleteRequestDTO) {
        return this.doPut<BaseDTO>('apq/delete', params);
    }

    getSupplierStatusList(params: CodeRequestDTO) {
        return this.doPut<SupplierStatusCodesListResponseDTO>('configuration/supplierStatus/list', params);
    }

    createSupplierStatus(params: SupplierStatusCreateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierStatus/create', params);
    }

    updateSupplierStatus(params: SupplierStatusCodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierStatus/update', params);
    }

    reactivateSupplierStatus(params: SupplierStatusCodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierStatus/reactivate', params);
    }

    deleteSupplierStatus(params: SupplierStatusCodeUpdateRequestDTO) {
        return this.doPut<CodeUpdateResponseDTO>('configuration/supplierStatus/delete', params);
    }

    deleteOrReactivateKeywordRecord(params: KeywordRequestDTO) {
        return this.doPut<KeywordResponseDTO>('dm/deleteKeywordRecord', params);
    }

    saveKeywodFormView(params: KeywordRequestDTO) {
        return this.doPut<KeywordResponseDTO>('dm/updateKeyword', params);
    }

    saveUpdateAssetStatus(params: AssetStatusRequestDTO) {
        return this.doPut<AssetStatusResponseDTO>('cm/saveOrUpdateAssetStatusQueryScreen', params);
    }

    deleteAssetStatus(params: AssetStatusRequestDTO) {
        return this.doPut<AssetStatusResponseDTO>("cm/deleteAssetStatusQueryScreen", params);
    }

    getApqData(params: AdvProductQualityRequestDTO) {
        return this.doPut<AdvProductQualityResponseDTO>('apq/getApqData', params);
    }

    voidNonconformance(params: NcVoidDTO) {
        return this.doPut<ResultDTO>('nc/voidNonconformance', params);
    }
    deactivateOrActivateAllocationStatus(params: TCMAllocationStatusDTO) {
        return this.doPut<TCMAllocationStatusResponseDTO>("tcm/cm/allocationStatus/activateOrDeactivateAllocationStatus", params);
    }

    getAllInventoryStatusData(params: TCMInventoryStatusListRequestDTO) {
        return this.doPut<TCMInventoryStatusListResponseDTO>('tcm/cm/inventoryStatus/getStatusList', params);
    }

    createInventoryStatus(param: TCMInventoryStatusDTO) {
        return this.doPut<TCMInventoryStatusResponseDTO>('tcm/cm/inventoryStatus/createInventoryStatus', param);
    }

    updateInventoryStatus(param: TCMInventoryStatusDTO) {
        return this.doPut<TCMInventoryStatusResponseDTO>('tcm/cm/inventoryStatus/updateInventoryStatus', param);
    }

    activateOrDeactivateInventoryStatus(param: TCMInventoryStatusDTO) {
        return this.doPut<TCMInventoryStatusResponseDTO>('tcm/cm/inventoryStatus/activateOrDeactivateInventoryStatus', param);
    }

    saveOrUpdateAllocationStatus(params: TCMAllocationStatusDTO) {
        if (params.tcmAllocStatPk != null) {
            return this.doPut<TCMAllocationStatusResponseDTO>("tcm/cm/allocationStatus/updateAllocationStatus", params);
        } else {
            return this.doPut<TCMAllocationStatusResponseDTO>("tcm/cm/allocationStatus/createAllocationStatus", params);
        }
    }

    getAllocationStatusList(params: TCMAllocationStatusListRequestDTO) {
        return this.doPut<TCMAllocationStatusListResponseDTO>('tcm/cm/allocationStatus/getStatusList', params);
    }

    saveSampleAdjustDetail(params: SampleAdjustRequestDTO) {
        return this.doPut<SampleAdjustListResponseDTO>('cm/saveSampleAdjustDetail', params);
    }

    getSampleAdjustList(params: SampleAdjustRequestDTO) {
        return this.doPut<SampleAdjustListResponseDTO>('cm/getSampleAdjustList', params);
    }

    getSampleAdjustSetup(params: SampleAdjustRequestDTO) {
        return this.doPut<SampleAdjustSetupReponseDTO>('cm/getSampleAdjustSetup', params);
    }

    deleteSampleAdjustDetail(params: SampleAdjustRequestDTO) {
        return this.doPut<SuccessDTO>('cm/deleteSampleAdjustDetail', params);
    }
    voidRsk(params: RskVoidRequestDTO) {
        return this.doPut<ResultDTO>('rsk/voidRskDocument', params);
    }

    getRskVoidList(params: RskVoidDataRequestDTO) {
        return this.doPut<RskVoidDataResponseDTO>('rsk/getRskVoidData', params);
    }

    getFmeTypeListforCurrentBu(params: BaseRequestDTO) {
        return this.doPut<FmeTypeListResponseDTO>('fme/getFmeTypeListForEscFme', params);
    }

    getFmeListForEscFme(params: FmeListEscalationRequestDTO) {
        return this.doPut<FmeListForEscResponseDTO>('fme/getFmeListForEscFme', params);
    }

    saveFmeEscalationData(params: SaveFmeEscalationDataRequestDTO) {
        return this.doPut<FmeListForEscResponseDTO>('fme/saveFmeEscalationData', params);
    }

    getAmEscalationList(params: AmEscalationListRequestDTO) {
        return this.doPut<AmEscalationListResponseDTO>('audit/getEscalationList', params);
    }

    updateAmEscalation(params: AmEscalationRequestDTO) {
        return this.doPut<SuccessDTO>('audit/updateEscalation', params);
    }

    saveApqEscalationData(params: SaveApqEscalationDataRequestDTO) {
        return this.doPut<ApqListForEscResponseDTO>('apq/saveApqEscalationData', params)
    }

    getApqListForEscApq(params: ApqListEscalationRequestDTO) {
        return this.doPut<ApqListForEscResponseDTO>('apq/getApqListForEscApq', params)
    }

    getApqTypeListforCurrentBu(params: BaseRequestDTO) {
        return this.doPut<ApqTypeListResponseDTO>('apq/getApqTypeListForEscApq', params);
    }

    getCaTypeCurrentList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeListResponseDTO>('ca/getCaTypeList', params);
    }

    getCaListForEsca(params: CaListEscalationRequestDTO) {
        return this.doPut<CorrectListResponseDTO>('caGeneral/getCaListForEsca', params);
    }

    getCaClsLetter(params: CaClsLetterRequestDTO) {
        return this.doPut<CaClsLetterResponseDTO>('ca/getClsLetter', params);
    }

    saveCaEscalationData(params: SaveCaEscalationDataRequestDTO) {
        return this.doPut<CorrectListResponseDTO>('caGeneral/saveCaEscalationData', params);
    }

    getCaTaskPlans(params: CaTaskPlanRequestDTO) {
        return this.doPut<CaTaskPlanListDTO>('ca/getCaTaskPlan', params);
    }

    isTaskPlansCompleted(params: Correct) {
        return this.doPut<ResponseDTO>('ca/isTaskPlansCompleted', params);
    }

    getCaActionHistoryList(params: CaRequestDTO) {
        return this.doPut<CaActionHistoryListResponseDTO>('ca/getCaActionHistoryList', params);
    }

    updateCaActionHistory(params: CaActionHistoryRequestDTO) {
        return this.doPut<CaActionHistoryListResponseDTO>('ca/updateActionHistory', params);
    }

    getContractLocationData(params: ContractListRequestDTO) {
        return this.doPut<ContractLocationDataResponseDTO>('ncGeneral/getContractLocationData', params);
    }

    getContractList(params: ContractListRequestDTO) {
        return this.doPut<ContractListResponseDTO>('ncGeneral/getContractList', params);
    }

    saveContractToLocationCode(params: ContractLocationRelSaveRequestDTO) {
        return this.doPut<ContractLocationDataResponseDTO>('ncGeneral/saveContractToLocationCode', params);
    }

    deleteContractToLocationCode(params: ContractLocationRelDeleteRequestDTO) {
        return this.doPut<ContractLocationDataResponseDTO>('ncGeneral/deleteContractToLocationCode', params);
    }
    getCmVoidList(params: CmVoidListRequestDTO) {
        return this.doPut<CmVoidListResponseDTO>('cm/getCmVoidList', params);
    }

    voidCm(params: CmVoidRequestDTO) {
        return this.doPut<ResultDTO>('cm/voidCmDocument', params);
    }

    getContractProgramData(params: ContractListRequestDTO) {
        return this.doPut<ContractProgramDataResponseDTO>('ncGeneral/getContractProgramData', params);
    }

    saveContractToProgramCode(params: ContractProgramRelSaveRequestDTO) {
        return this.doPut<ContractProgramDataResponseDTO>('ncGeneral/saveContractToProgramCode', params);
    }

    deleteContractToProgramCode(params: ContractProgramRelDeleteRequestDTO) {
        return this.doPut<ContractProgramDataResponseDTO>('ncGeneral/deleteContractToProgramCode', params);
    }

    getItemMasterList(params: GetItemMasterQueryRequestDTO, hideLoadPanel?) {
        return this.doPut<GetItemMasterQueryResponseDTO>('itemMaster/getItemMasterList', params, hideLoadPanel);
    }

    getGtEscalationResultList(params: GtListEscalationRequestDTO) {
        return this.doPut<GtMasterResponseListDTO>("gt/getGtListForEsc", params);
    }

    saveGtEscalationData(params: SaveGtEscalationDataRequestDTO) {
        return this.doPut<GtEscalationResponseDTO>("gt/saveGtEscalationData", params);
    }

    getGtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO) {
        return this.doPut<GtPreventMaintenanceResponseListDTO>("gt/getGtPreventMaintenance", params);
    }

    getNcDefectLocationList(params: MdDefectLocationListRequestDTO) {
        return this.doPut<DefectLocationListResponseDTO>('ncGeneral/getDefectLocationList', params);
    }

    getDefectLocationDefectData(params: MdDefectLocationListRequestDTO) {
        return this.doPut<DefectLocationDefectDataResponseDTO>('ncGeneral/getDefectLocationDefectData', params);
    }

    saveDefectLocationToDefectCode(params: DefectLocationDefectRelSaveRequestDTO) {
        return this.doPut<DefectLocationDefectDataResponseDTO>('ncGeneral/saveDefectLocationToDefectCode', params);
    }

    deleteDefectLocationToDefectCode(params: DefectLocationDefectRelDeleteRequestDTO) {
        return this.doPut<DefectLocationDefectDataResponseDTO>('ncGeneral/deleteDefectLocationToDefectCode', params);
    }

    getItemMaster(params: ItemMasterRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<ItemMasterResponseDTO>('itemMaster/getItemMaster', params, hideLoadPanel);
    }

    getDefectList(params: DefectListRequestDTO) {
        return this.doPut<DefectListResponseDTO>('ncGeneral/getDefectList', params);
    }

    getDefectFactoryData(params: DefectListRequestDTO) {
        return this.doPut<DefectFactoryDataResponseDTO>('ncGeneral/getDefectFactoryData', params);
    }

    saveDefectToFactoryCode(params: DefectFactoryRelSaveRequestDTO) {
        return this.doPut<DefectFactoryDataResponseDTO>('ncGeneral/saveDefectToFactoryCode', params);
    }

    deleteDefectToFactoryCode(params: DefectFactoryRelDeleteRequestDTO) {
        return this.doPut<DefectFactoryDataResponseDTO>('ncGeneral/deleteDefectToFactoryCode', params);
    }

    getDmTaskCodeList(params: GTaskCodeRequestDTO) {
        return this.doPut<DmTaskCodeResponseDTO>("dm/getDmTaskCodeList", params);
    }
    saveApqTaskPlans(params: ApqTaskPlanSaveRequestDTO) {
        return this.doPut<ApqTaskPlanListResponseDTO>('apq/saveApqTaskPlans', params);
    }
    getApqTypeTaskPlanTempRelList(params: ApqTypeRequestDTO) {
        return this.doPut<ApqTypeTaskPlanTempRelListResponseDTO>('apq/getApqTypeTaskPlanTempRelList', params);
    }

    saveFactoryToDefectCode(params: DefectFactoryRelSaveRequestDTO) {
        return this.doPut<FactoryDefectDataResponseDTO>('ncGeneral/saveFactoryToDefectCode', params);
    }

    deleteFactoryToDefectCode(params: DefectFactoryRelDeleteRequestDTO) {
        return this.doPut<FactoryDefectDataResponseDTO>('ncGeneral/deleteFactoryToDefectCode', params);
    }

    getFactoryDefectData(params: FactoryListRequestDTO) {
        return this.doPut<FactoryDefectDataResponseDTO>('ncGeneral/getFactoryDefectData', params);
    }

    getProjectProgramData(params: ProjectListRequestDTO) {
        return this.doPut<ProjectProgramDataResponseDTO>('ncGeneral/getProjectProgramData', params);
    }

    getNCProjectList(params: ProjectListRequestDTO) {
        return this.doPut<ProjectListResponseDTO>('ncGeneral/getProjectList', params);
    }

    saveProjectToProgramCode(params: ProjectProgramRelSaveRequestDTO) {
        return this.doPut<ProjectProgramDataResponseDTO>('ncGeneral/saveProjectToProgramCode', params);
    }

    deleteProjectToProgramCode(params: ProjectProgramRelDeleteRequestDTO) {
        return this.doPut<ProjectProgramDataResponseDTO>('ncGeneral/deleteProjectToProgramCode', params);
    }

    getProcessList(params: ProcessListRequestDTO) {
        return this.doPut<ProcessListResponseDTO>('ncGeneral/getProcessList', params);
    }

    getProcessDefectData(params: ProcessListRequestDTO) {
        return this.doPut<ProcessDefectDataResponseDTO>('ncGeneral/getProcessDefectData', params);
    }

    saveProcessToDefectCode(params: ProcessDefectRelSaveRequestDTO) {
        return this.doPut<ProcessDefectDataResponseDTO>('ncGeneral/saveProcessToDefectCode', params);
    }

    deleteProcessToDefectCode(params: ProcessDefectRelDeleteRequestDTO) {
        return this.doPut<ProcessDefectDataResponseDTO>('ncGeneral/deleteProcessToDefectCode', params);
    }

    getNCProgramList(params: ProgramListRequestDTO) {
        return this.doPut<ProgramListResponseDTO>('ncGeneral/getProgramList', params);
    }

    getProgramProjectData(params: ProgramListRequestDTO) {
        return this.doPut<ProgramProjectDataResponseDTO>('ncGeneral/getProgramProjectData', params);
    }

    saveProgramToProjectCode(params: ProgramProjectRelSaveRequestDTO) {
        return this.doPut<ProgramProjectDataResponseDTO>('ncGeneral/saveProgramToProjectCode', params);
    }

    deleteProgramToProjectCode(params: ProgramProjectRelDeleteRequestDTO) {
        return this.doPut<ProgramProjectDataResponseDTO>('ncGeneral/deleteProgramToProjectCode', params);
    }
    getContractProjectList(params: GetContractRequestDTO) {
        return this.doPut<GetContractListRequestDTO>('gd/getContractProjectList', params);
    }

    getGdProjectToLoginList(params: GdProjectToLoginListRequestDTO) {
        return this.doPut<GdProjectToLoginListResponseDTO>('gd/getGdProjectToLoginList', params);
    }

    deleteGdProjectToLogin(params: DeleteGdProjectToLoginRequestDTO) {
        return this.doPut<BaseDTO>('gd/deleteGdProjectToLogin', params);
    }

    saveUpdateGdProjectToLogin(params: SaveUpdateGdProjectToLoginRequestDTO) {
        return this.doPut<BaseDTO>('gd/saveUpdateGdProjectToLogin', params);
    }

    getGdProgramToLoginList(params: GdProgramToLoginListRequestDTO) {
        return this.doPut<GdProgramToLoginListResponseDTO>('gd/getGdProgramToLoginList', params);
    }

    saveUpdateGdProgramToLogin(params: SaveUpdateGdProgramToLoginRequestDTO) {
        return this.doPut<BaseDTO>('gd/saveUpdateGdProgramToLogin', params);
    }

    deleteGdProgramToLogin(params: DeleteGdProgramToLoginRequestDTO) {
        return this.doPut<BaseDTO>('gd/deleteGdProgramToLogin', params);
    }

    getQuerySetup(params: QuerySetupRequestDTO) {
        return this.doPut<QuerySetupResponseDTO>('query/getQuerySetup', params).pipe(map(response => response.body));
    }

    getUserSavedQueries(params: QueryUserSavedRequestDTO) {
        return this.doPut<QueryUserSavedResponseDTO>('query/getUserSavedQueries', params).pipe(map(response => response.body));
    }

    saveUserQuery(params: QuerySaveRequestDTO) {
        return this.doPut<QuerySaveResponseDTO>('query/saveUserQuery', params).pipe(map(response => response.body));
    }

    deleteUserQuery(params: QueryDeleteRequestDTO) {
        return this.doPut<QueryDeleteResponseDTO>('query/deleteUserQuery', params).pipe(map(response => response.body));
    }

    getDefaultVNumbers() {
        return this.doPut<SupplierDefaultResponseDTO>('supplierMaster/getDefaultVNumbers', {}).pipe(map(response => response.body));
    }
    exportGanttChart(params: GanttChartExportRequestDTO) {
        return this.doPutBlob('exportGanttChart', params);
    }
    getPartGroupListForPartGroupToCommonRel(params: GetPartGroupForAMRequestDTO) {
        return this.doPut<GetPartGroupResponseDTO>('audit/getPartGroupListForPartGroupToCommonCritRel', params);
    }

    getAMPartGroupToCommonCriteriaList(params: GetAmPartGroupToCommonCritListRequestDTO) {
        return this.doPut<GetAmPartGroupToCommonCritListResponseDTO>('audit/getAmPartGroupToCommonCritRelList', params);
    }

    saveAMPartGroupToCommonCritData(params: AmPartGroupToCritSaveOrUpdateRequestDTO) {
        return this.doPut<AmPartGroupToCritSaveOrUpdateRequestDTO>('audit/amPartGroupToCommonCritSaveOrUpdate', params);
    }
    getSampleMethodListForCodeMaintenance(params: SampleMethodListRequestDTO) {
        return this.doPut<SampleMethodListResponseDTO>('cm/getSampleMethodList', params);
    }
    saveOrUpdateSampleMethod(params: SampleMethodUpdateRequestDTO) {
        return this.doPut<SampleMethodUpdateResponseDTO>('cm/updateSaveSampleMethod', params);
    }

    getRiMaintainLocByInspList(params: RiMaintainLocByInspListRequestDTO) {
        return this.doPut<RiMaintainLocByInspListResponseDTO>('ri/getRiMaintainLocByInspList', params);
    }

    updateRiRecordLocation(params: RiRecordLocationUpdateRequestDTO) {
        return this.doPut<RiRecordLocationUpdateResponseDTO>('ri/updateRiRecordLocation', params);
    }

    updateSaveApqProcessReportRecord(params: ApqProcessReportUpdateSaveRequestDTO) {
        return this.doPut<ApqProcessReportUpdateSaveResponseDTO>('apq/updateSaveApqProcessReportRecord', params);
    }

    deleteApqProcessReportRecord(params: ApqProcessReportDeleteRequestDTO) {
        return this.doPut<BaseDTO>('apq/deleteApqProcessReportRecord', params);
    }

    getProcessListForProcessToCommonRel(params: GetAmProccessCodeListRequestDTO) {
        return this.doPut<GetAmProccessCodeListResponseDTO>('audit/getProcessCodeListForProcessCodesToCommonCritRel', params);
    }

    saveProcessToCommonCritData(params: AmProcessToCritSaveOrUpdateRequestDTO) {
        return this.doPut<AmProcessToCritSaveOrUpdateRequestDTO>('audit/amProcessToCommonCritSaveOrUpdate', params);
    }

    getAmProcessToCommonCriteriaList(params: GetAmProcessCodesToCommonCritListRequestDTO) {
        return this.doPut<GetAmProcessCodesToCommonCritListResponseDTO>('audit/getAmProcessToCommonCritRelList', params);
    }
    getAuditTypeViewList(params: ViewableAuditTypeListRequestDTO) {
        return this.doPut<AmTypeListResponseDTO>('audit/getViewableAuditTypeList', params);
    }

    getAuditTypeToCommonCriteriaList(params: AuditTypeCommonCritRequestDTO) {
        return this.doPut<AuditTypeCommonCritResponseDTO>('audit/getAuditTypeToCommonCriteriaRelList', params);
    }

    saveAuditTypeToCommonCritData(params: AuditTypeCommCritSaveRequestDTO) {
        return this.doPut<AuditTypeCommonCritResponseDTO>('audit/amAuditTypeToCommonCritSaveOrUpdate', params);
    }

    getWarehouseQueryResult(params: GetWarehouseListRequestDTO) {
        return this.doPut<GetWarehouseListResponseDTO>("cm/getWarehouseQueryResult", params);
    }

    saveOrUpdateWarehouse(params: SaveWarehouseRecordRequestDTO) {
        return this.doPut<SaveWarehouseRecordResponseDTO>("cm/saveOrUpdateWarehouse", params);
    }

    deleteOrReactivateDmCategory(params: DmCategoryDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('dm/deleteOrReactivateDmCategory', params);
    }

    getDMCatToApprovalList(params: DMCategoryRequestDTO) {
        return this.doPut<DMCatToApprovalsListResponseDTO>('dm/getDMCatToApprovalList', params);
    }

    updateDMCatToApproval(params: DMCatToApprovalsUpdateRequestDTO) {
        return this.doPut<DMCatToApprovalsUpdateResponseDTO>('dm/updateDMCatToApproval', params);
    }

    deleteDMCatToApprovalRecord(params: DmCatToApprovalsRequestDTO) {
        return this.doPut<ResultDTO>("dm/deleteDMCatToApprovalRecord", params);
    }

    saveDmCategoryData(params: DMCategoryUpdateRequestDTO) {
        return this.doPut<DmCategoryUpdateResponseDTO>('dm/updateDMCategory', params);
    }

    voidDocument(params: DMVoidDocumentRequestDTO) {
        return this.doPut<BaseDTO>('dm/voidDocument', params);
    }

    saveOrUpdateApqType(params: ApqTypeSaveOrUpdateRequestDTO) {
        return this.doPut<ApqTypeSaveOrUpdateResponseDTO>('apq/saveOrUpdateApqType', params);
    }

    getApqTypeHistList(params: ApqTypeRequestDTO) {
        return this.doPut<ApqTypeHistListResponseDTO>('apq/getApqTypeHistList', params);
    }

    deleteApqType(params: ApqTypeRequestDTO) {
        return this.doPut<BaseDTO>('apq/deleteApqType', params);
    }

    getApqTypeList(params: BaseRequestDTO) {
        return this.doPut<ApqTypeResponseDTO>('apq/getApqTypeList', params);
    }
    getCaTypesForReport(params: BaseRequestDTO) {
        return this.doPut<CaTypesForReportResponseDTO>("ca/getCaTypesForReport", params);
    }
    getTmPwadmin(params: BaseRequestDTO) {
        return this.doPut<TmPwAdminResponseDTO>('tm/tmPwadmin', params);
    }

    getTmJobCodeToSkillRelationList(params: GetJobCodeToSkillRelRequestDTO) {
        return this.doPut<GetJobCodeToSkillRelResponseDTO>('tm/getTmJobCodeToSkillRelationList', params);
    }

    updateSaveTmJobCodeToSkillRelation(params: SaveJobCodeToSkillRelRequestDTO) {
        return this.doPut<GetJobCodeToSkillRelResponseDTO>('tm/updateSaveTmJobCodeToSkillRelation', params);
    }

    getFirstPassYieldReport(params: IpFirstPassYieldReportRequestDTO) {
        return this.doPutBlob("ip/getFirstPassYieldReport", params);
    }

    queryAmSpecificCriteria(params: GetAmSpecificCriteriaListRequestDTO) {
        return this.doPut<GetAmSpecificCriteriaListResponseDTO>('audit/getAmSpecificCriteriaList', params);
    }

    updateAmSpecificCriteria(params: AuditSpecificCriteriaUpdateRequestDTO) {
        return this.doPut<AuditSpecificCriteriaUpdateResponseDTO>('audit/updateAmSpecificCriteria', params);
    }

    getAmSpecificCriteriaHistory(params: AmSpecificCriteriaHistRequestDTO) {
        return this.doPut<GetAuditSpecificCriteriaListResponseDTO>('audit/getAmSpecificCriteriaHist', params);
    }

    getAmCriteriaDropDownInfo(params?: null) {
        return this.doPut<AuditCriteriaDropDownInfoResponseDTO>('audit/getAmCriteriaDropDownInfo', params);
    }

    getApqTypeApprGroupRelList(params: ApqTypeRequestDTO) {
        return this.doPut<ApqTypeApprGroupRelListResponseDTO>('apq/getApqTypeApprGroupRelList', params);
    }

    updateSaveApqApprGroupRelRecord(params: ApqTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<ApqTypeApprGroupRelUpdateSaveResponseDTO>('apq/updateSaveApqApprGroupRelRecord', params);
    }

    deleteApqTypeApprGroupRelRecord(params: ApqTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('apq/deleteApqTypeApprGroupRelRecord', params);
    }
    updateAmCommonCriteria(params: AuditCommonCriteriaUpdateRequestDTO) {
        return this.doPut<AuditCommonCriteriaUpdateResponseDTO>('audit/updateAmCommonCriteria', params);
    }

    findCommonCritForAudit(params: GetAuditCommonCriteriaListRequestDTO) {
        return this.doPut<GetAuditCommonCriteriaListResponseDTO>('audit/getAmCommonCriteriaList', params);
    }

    getAmCommonCriteriaHistory(params: AmCommonCriteriaHistRequestDTO) {
        return this.doPut<GetAuditCommonCriteriaListResponseDTO>('audit/getAmCommonCriteriaHist', params).pipe(
            map(response => response.body)
        )
    }

    listLocationCodes(params: LocationCodeListRequestDTO) {
        return this.doPut<LocationCodeListResponseDTO>('cm/getLocationCodeList', params);
    }

    saveUpdateLocationCode(params: SaveLocationCodeRequestDTO) {
        return this.doPut<SaveLocationCodeResponseDTO>('cm/saveOrUpdateLocationCode', params);
    }

    listLocationCodeBinLocations(params: LocCodeBinRelListRequestDTO) {
        return this.doPut<LocCodeBinRelResponseDTO>('cm/locCodeBinRelList', params);
    }

    saveUpdateLocationCodeBinLocation(params: LocCodeBinRelSaveRequestDTO) {
        return this.doPut<LocCodeBinRelResponseDTO>('cm/locCodeBinRelUpdate', params);
    }

    saveUpdateCommodityCode(params: CommCodeUpdateRequestDTO) {
        return this.doPut<CommCodeUpdateResponseDTO>('cm/updateSaveCommodityCode', params);
    }

    listCommodityCodes(params: ListCommCodeRequestDTO) {
        return this.doPut<CommCodeListResponseDTO>("cm/listCommodityCodes", params);
    }

    saveUpdateCommodityCodeLoginIdRelation(params: CommCodeLoginIdRelationUpdateRequestDTO) {
        return this.doPut<CommCodeLoginIdRelationUpdateResponseDTO>('cm/updateSaveCommodityCodeLoginIdRelation', params);
    }

    listCommodityCodeLoginIdRelations(params: CommCodeLoginIdRelationListRequestDTO) {
        return this.doPut<CommCodeLoginIdRelationListResponseDTO>('cm/listCommodityCodeLoginIdRelations', params);
    }

    saveUpdateCommodityCodeClauseCodeRelation(params: CommCodeClauseCodeRelationUpdateRequestDTO) {
        return this.doPut<CommCodeClauseCodeRelationUpdateResponseDTO>('cm/updateSaveCommodityCodeClauseCodeRelation', params);
    }

    listCommodityCodeClauseCodeRelations(params: CommCodeClauseCodeRelationListRequestDTO) {
        return this.doPut<CommCodeClauseCodeRelationListResponseDTO>('cm/listCommodityCodeClauseCodeRelations', params);
    }

    updateSaveChLetterType(params: SaveOrUpdateChLetterTypeRequestDTO) {
        return this.doPut<SaveOrUpdateChLetterTypeResponseDTO>('ch/updateSaveChLetterType', params);
    }

    getChLetterTypeList(params: BaseRequestDTO) {
        return this.doPut<GetChLetterTypeListResponseDTO>('ch/getChLetterTypeList', params);
    }

    checkChIdentification(params: ChRecordGetRequestDTO) {
        return this.doPut<SuccessDTO>('ch/checkIdentification', params);
    }

    getAllChTypeList(params: ChTypeListRequestDTO) {
        return this.doPut<ChTypeListResponseDTO>('ch/getAllChTypeList', params);
    }
    getCmProcessReportList(params: BaseRequestDTO) {
        return this.doPut<CmProcessReportListResponseDTO>('cm/getCmProcessReportList', params);
    }

    updateSaveCmProcessReportRecord(params: CmProcessReportUpdateSaveRequestDTO) {
        return this.doPut<CmProcessReportUpdateSaveResponseDTO>('cm/updateSaveCmProcessReportRecord', params);
    }

    deleteCmProcessReportRecord(params: CmProcessReportDeleteRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteCmProcessReportRecord', params);
    }

    getFmeProcessReportList(params: BaseRequestDTO) {
        return this.doPut<FmeProcessReportListResponseDTO>('fme/getFmeProcessReportList', params);
    }

    updateSaveFmeProcessReportRecord(params: FmeProcessReportUpdateSaveRequestDTO) {
        return this.doPut<FmeProcessReportUpdateSaveResponseDTO>('fme/updateSaveFmeProcessReportRecord', params);
    }

    deleteFmeProcessReportRecord(params: FmeProcessReportDeleteRequestDTO) {
        return this.doPut<BaseDTO>('fme/deleteFmeProcessReportRecord', params);
    }

    getRskProcessReportList(params: BaseRequestDTO) {
        return this.doPut<RskProcessReportListResponseDTO>('rsk/getRskProcessReportList', params);
    }

    updateSaveRskProcessReportRecord(params: RskProcessReportUpdateSaveRequestDTO) {
        return this.doPut<RskProcessReportUpdateSaveResponseDTO>('rsk/updateSaveRskProcessReportRecord', params);
    }

    deleteRskProcessReportRecord(params: RskProcessReportDeleteRequestDTO) {
        return this.doPut<BaseDTO>('rsk/deleteRskProcessReportRecord', params);
    }

    getSnProcessReportTypeList() {
        return this.doPut<SnProcReportTypeListDTO>('sn/getSnProcReportTypeList');
    }

    saveUpdateDelSnProcessRptType(params: SnProcReportTypeSaveUpdateDeleteRequestDTO) {
        return this.doPut<SnProcReportTypeSaveUpdateDeleteRequestDTO>('sn/saveUpdateDelSnProcRptType', params);
    }

    getChProcessReportList(params: ChProcessReportListRequestDTO) {
        return this.doPut<ChProcessReportListResponseDTO>('ch/getChProcessReportList', params);
    }

    updateSaveChProcessReport(params: ChProcessReportUpdateSaveRequestDTO) {
        return this.doPut<ChProcessReportUpdateSaveResponseDTO>('ch/updateSaveChProcessReport', params);
    }

    getApqTypeReportTypeRelList(params: ApqProcessReportTypeRelListRequestDTO) {
        return this.doPut<ApqProcessReportTypeRelListResponseDTO>('apq/getApqTypeReportTypeRelList', params);
    }

    updateSaveApqReportTypeRelRecord(params: ApqProcessReportTypeRelSaveUpdateRequestDTO) {
        return this.doPut<ApqProcessReportTypeRelSaveUpdateResponseDTO>('apq/updateSaveApqReportTypeRelRecord', params);
    }

    deleteApqTypeReportTypeRelRecord(params: ApqProcessReportTypeRelSaveUpdateRequestDTO) {
        return this.doPut<BaseDTO>('apq/deleteApqTypeReportTypeRelRecord', params);
    }

    updateSaveApqTypeTaskPlanTempRelRecord(params: ApqTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.doPut<ApqTypeTaskPlanTempRelUpdateSaveResponseDTO>('apq/updateSaveApqTypeTaskPlanTempRelRecord', params);
    }

    deleteApqTypeTaskPlanTempRelRecord(params: ApqTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('apq/deleteApqTypeTaskPlanTempRelRecord', params);
    }

    //Corrective Action Process
    getCaRecord(params: CorrectiveActionRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<CorrectiveActionResponseDTO>('ca/get', params, hideLoadPanel);
    }

    queryCAList(params: QueryRequestDTO): Observable<HttpResponse<CaListResponseDTO>> {
        return this.doPut<CaListResponseDTO>('ca/queryCAList', params);
    }

    reverseCa(params: CaReverseRequestDTO) {
        return this.doPut<BaseDTO>('ca/reverse', params);
    }

    processCa(params: CaProcessRequestDTO) {
        return this.doPut<CaProcessResponseDTO>('ca/processCa', params);
    }

    unlockCa(params: RecordLockingRequestDTO, cleanup: boolean, hideLoadPanel: boolean) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('ca/unlock', params, hideLoadPanel);
        } else {
            return this.doPut<RecordLockingResponseDTO>('ca/unlock', params, hideLoadPanel);
        }
    }

    lockCa(params: RecordLockingRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('ca/lock', params);
    }

    getSavedCustomElementDataForCa(params: CaCustomDataGetRequestDTO) {
        return this.doPut<CaCustomDataGetResponseDTO>('ca/dataCapture/getSavedData', params);
    }

    getCaPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<caPwAdminResponseDTO>('ca/pwAdmin', params);
    }

    getCaTypeList(params: BaseRequestDTO) {
        return this.doPut<CaTypesResponseDTO>('ca/getCaTypes', params);
    }

    validateApprovedGrp(params: ValidateApprovedGrpRequestDTO) {
        return this.doPut<ValidateApprovedGrpResponseDTO>('ca/validateApprovedGrp', params);
    }

    getApqApprovalsList(params: ApqApprovalsListRequestDTO) {
        return this.doPut<ApqApprovalsListResponseDTO>('apq/getApqApprovalsList', params);
    }

    createOrUpdateApqApproval(params: ApqApprovalsCreateOrUpdateRequestDTO) {
        return this.doPut<ApqApprovalsCreateOrUpdateResponseDTO>('apq/createOrUpdateApqApproval', params);
    }

    updateApqApprovalCommentsAndAttach(params: ApqApprovalCommentsAttachRequestDTO) {
        return this.doPut<ApqApprovalCommentsAttachResponseDTO>('apq/updateApqApprovalCommentsAndAttach', params);
    }

    saveApprovalList(params: ApqApprovalsListSaveRequestDTO) {
        return this.doPut<ApqApprovalsListResponseDTO>('apq/saveApprovalList', params);
    }

    getApqActionHistoryList(params: ApqActionHistoryListRequestDTO) {
        return this.doPut<ApqActionHistoryListResponseDTO>('apq/getApqActionHistoryList', params);
    }

    getChPersonList(params: ChPersonListRequestDTO) {
        return this.doPut<ChPersonListResp>('ch/getPersonList', params);
    }

    getChApprovalGroupList(params: ChApprovalGroupListRequestDTO) {
        return this.doPut<ChApprovalGroupListResp>('ch/getApprovalGroupList', params);
    }

    deleteNotificationTemplate(params: SaveNotificationTemplateDTO) {
        return this.doPut<SaveNotificationTemplateDTO>("notificationTemplate/deleteNotificationTemplate", params);
    }

    saveOrUpdateGTaskPlanTemplateUpper(params: GTaskPlanTemplateUpperResponseDTO) {
        return this.doPut<GTaskPlanTemplateUpperResponseDTO>('g/saveOrUpdateGTaskPlanTemplateUpper', params);
    }

    getGTaskPlanTemplateLowerList(params: GTaskPlanTemplateUpperRequestDTO) {
        return this.doPut<GTaskPlanTemplateLowerListResponseDTO>('g/getGTaskPlanTemplateLowerList', params);
    }

    saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params: GTaskPlanTemplateLowerListResponseDTO) {
        return this.doPut<GTaskPlanTemplateLowerListResponseDTO>('g/saveOrUpdateOrDeleteGTaskPlanTemplateLowerList', params);
    }

    getGTaskPlanTemplateUpperList(params: GTaskPlanTemplateUpperRequestDTO) {
        return this.doPut<GTaskPlanTemplateListResponseDTO>('g/getGTaskPlanTemplateUpperList', params);
    }

    getGTMasterRecord(params: GtMasterRequestDTO) {
        return this.doPut<GtMasterResponseDTO>("gt/getGtMasterRecord", params);
    }

    getLanguagePreferanceFromDB(loginIdObj: GetLanguagePreferanceRequestDTO) {
        return this.doPut<LanguageResponseDTO>('getLanguagePreferance', loginIdObj, true);
    }

    getLanguagePropertiesOnly(params: getLanguageRequestDTO) {
        return this.doPut<Object>('getLanguagePropertiesOnly', params);
    }

    saveCustomLanguageProperties(params: UpdateLanguagePropertiesRequestDTO) {
        return this.doPut<BaseDTO>('saveCustomLanguageProperties', params);
    }

    getCaProcessReportList(params: CaProcessReportRequestDTO) {
        return this.doPut<CaProcessReportListResponseDTO>('ca/getCaProcessReportList', params);
    }

    getCaTypeReportTypeRelList(params: CaReportTypeRelRequestDTO) {
        return this.doPut<CaReportTypeRelResponseDTO>('ca/getCaTypeReportTypeRelList', params);
    }

    getCaSubscriptionList(params: CaSubscriptionListRequestDTO) {
        return this.doPut<CaSubscriptionListResponseDTO>('subscription/getCaSubscriptionList', params);
    }

    deleteCaSubscriptionRelation(params: CaSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>('subscription/deleteCaSubscriptionRelation', params);
    }

    saveCaSubscriptionRelation(params: CaSubscriptionSaveRequestDTO) {
        return this.doPut<BaseDTO>('subscription/saveCaSubscriptionRelation', params);
    }

    updateCaSubscriptionRelation(params: CaSubscriptionUpdateRequestDTO) {
        return this.doPut<BaseDTO>('subscription/updateCaSubscriptionRelation', params);
    }

    deleteCaProcessReportRecord(params: CaProcessReportRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaProcessReportRecord', params);
    }

    updateSaveCaProcessReportRecord(params: CaProcessReportUpdateSaveRequestDTO) {
        return this.doPut<CaProcessReportUpdateSaveResponseDTO>('ca/updateSaveCaProcessReportRecord', params);
    }

    getNcProcessReportTypeList(params: BaseRequestDTO) {
        return this.doPut<NcProcessReportTypeListResponseDTO>('nc/getNcProcessReportTypeList', params);
    }

    saveUpdateNcProcessReportType(params: NcProcessReportTypeRequestDTO) {
        return this.doPut<NcProcessReportTypeResponseDTO>('nc/saveUpdateNcProcessReportType', params);
    }
    getSupplierSiteCodes(params: SupplierSiteCodesRequestDTO) {
        return this.doPut<SupplierSiteCodesResponseDTO>('testInspect/getSupplierSiteCodes', params, false);
    }

    getCalRecord(params: GetCalRecordRequestDTO) {
        return this.doPut<GetCalRecordResponseDTO>("gt/getCalRecord", params);
    }

    deleteCaTaskPlanUpperData(params: CaTaskPlanTemplateNameDeleteRequestDTO) {
        return this.doPut<void>('caGeneral/deleteTaskPlanUpperData', params);
    }

    getCaTemplateNameList(params: CaTemplateNameListRequestDTO) {
        return this.doPut<CaTemplateNameListResponseDTO>('caGeneral/getTemplateNameList', params);
    }

    saveCaTaskPlanUpperData(params: SaveCaTaskPlanTemplateUpperDTO) {
        return this.doPut<CaTemplateNameListResponseDTO>('caGeneral/saveTaskPlanUpperData', params);
    }

    getCaTaskPlanTemplateNameData(params: CaTaskPlanTemplateNameRequestDTO, hideLoadPanel?: any) {
        return this.doPut<CaTaskPlanTemplateNameResponseDTO>('caGeneral/getCaTaskPlanTemplateNameData', params, hideLoadPanel);
    }

    deleteCaCodeTemplateData(params: CaTaskPlanCaCodeTemplateDeleteRequestDTO) {
        return this.doPut<CaTaskPlanTemplateNameResponseDTO>('caGeneral/deleteCaCodeTemplateData', params);
    }

    saveCaTaskPlanCaCodeTemplate(params: CaTaskPlanCaCodeTemplateSaveRequestDTO) {
        return this.doPut<CaTaskPlanTemplateNameResponseDTO>('caGeneral/saveCaTaskPlanCaCodeTemplate', params);
    }

    getNcTypeList(params: NcTypeRequestDTO) {
        return this.doPut<NcTypeListResponseDTO>('nc/getNcTypes', params);
    }

    reverseNc(params: NcReverseRequestDTO) {
        return this.doPut<NcReverseResponseDTO>('nc/reverse', params);
    }

    getNcSubscriptionList(params: NcSubscriptionListRequestDTO) {
        return this.doPut<NcSubscriptionListResponseDTO>('subscription/getNcSubscriptionList', params);
    }

    updateNcSubscriptionRelation(params: NcSubscriptionUpdateRequestDTO) {
        return this.doPut<BaseDTO>('subscription/updateNcSubscriptionRelation', params);
    }

    saveNcSubscriptionRelation(params: NcSubscriptionSaveRequestDTO) {
        return this.doPut<BaseDTO>('subscription/saveNcSubscriptionRelation', params);
    }

    deleteNcSubscriptionRelation(params: NcSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>('subscription/deleteNcSubscriptionRelation', params);
    }

    getNcRecord(params: NonconformanceGetRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<NonconformanceDTO>('nc/get', params, hideLoadPanel);
    }

    getNcRecordList(params: NonconformanceGetRequestDTO) {
        return this.doPut<NonconformanceDTO>('nc/getList', params);
    }

    getNcKeyData(params: NcKeyDataGetRequestDTO) {
        return this.doPut<NcKeyDataGetResponseDTO>('nc/getKeyData', params);
    }

    updateNcKeyData(params: NcKeyDataUpdateListRequestDTO) {
        return this.doPut<BaseDTO>('nc/updateKeyData', params);
    }

    saveNcDiscrepancy(params: NclineListDTO) {
        return this.doPut<NclineListDTO>('nc/saveDiscrepancy', params);
    }

    saveLabelData(params: SaveLabelDataRequestDTO) {
        return this.doPut<SaveLabelDataResponseDTO>('saveLabelData', params);
    }

    getVendorContactInfo(params: VendorContactInfoRequestDTO) {
        return this.doPut<VendorContactDTO>('sm/getVendorContactInfo', params);
    }

    saveNcTaskPlans(params: NcTaskPlanUpdateDTO, hideLoadPanel?: boolean, sync?: boolean) {
        if (sync) {
            return this.doSyncPut<NcTaskPlanListDTO>('nc/saveNcTaskPlans', params, hideLoadPanel);
        } else {
            return this.doPut<NcTaskPlanListDTO>('nc/saveNcTaskPlans', params, hideLoadPanel);
        }
    }

    nonconformanceTaskLoad(nonconformanceTaskLoadRequestDto: NonconformanceTaskLoadRequestDTO) {
        return this.doPut<NonconformanceTaskLoadResponseDTO>('loadNonconformanceTask', nonconformanceTaskLoadRequestDto);
    }

    getNcTaskPlanTemplate(params: NcBaseDTO) {
        return this.doPut<NcTaskPlanTemplatesDTO>('nc/getNcTaskPlanTemplate', params);
    }

    saveNcIdentification(params: NcCreateAndUpdateRequestDTO) {
        return this.doPut<NcCreateAndUpdateRequestDTO>('nc/createOrUpdate', params);
    }

    holdOrRelNc(params: NcHoldOrReleaseRequestDTO) {
        return this.doPut<NcHoldOrReleaseRequestDTO>('nc/holdOrRelease', params);
    }

    reassignNc(params: ReassignNcRequestDTO) {
        return this.doPut<ReassignNcResponseDTO>('nc/reassigNonconformance', params);
    }

    validatePO(params: PartNumberRequestDTO) {
        return this.doPut<PartNumberResponseDTO>('ca/validateAndGetPart', params);
    }

    getPartDetail(params: ValidatePartRequestDTO) {
        return this.doPut<PartNumberValidationResponseDTO>('getPartDetail', params);
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.doPut<WorkOrderResponseDTO>('getWorkOrder', params);
    }

    getWoSerialNumbers(params: WoSerialNumbersRequestDTO) {
        return this.doPut<WoSerialNumbersResponseDTO>('wo/getWoSerialNumbers', params);
    }

    getGSerialAssignRecordsForWos(params: GSerialAssignRecordsForWosRequest) {
        return this.doPut<GSerialAssignRecordsForWosResponse>('wo/getGSerialAssignRecordsForWos', params);
    }

    saveNcDisposition(params: NclineDListDTO) {
        return this.doPut<NclineDListDTO>('nc/saveDisposition', params);
    }

    getSupplierList(params: SrCategoryListRequestDTO) {
        return this.doPut<SrCategoryListResponseDTO>('configuration/suppliercategory/list', params);
    }

    getNcMutipleReceivers(params: SaveMultipleReceiverForNcRequestDTO) {
        return this.doPut<GetNcMultipleReceiverResponseDTO>('nc/getNcMutipleReceivers', params);
    }

    saveNcMutipleReceivers(params: SaveMultipleReceiverForNcRequestDTO) {
        return this.doPut<GetNcMultipleReceiverResponseDTO>('nc/saveNcMutipleReceivers', params);
    }

    getReceiverTracebility(params: GetReceiverTracebilityRequestDTO) {
        return this.doPut<GetReceiverTracebilityResponseDTO>('getReceiverTracebility', params);
    }

    autoAllocateReceiverTracebility(params: GetReceiverTracebilityRequestDTO) {
        return this.doPut<GetNcMultipleReceiverResponseDTO>('nc/autoAllocateReceiverTracebility', params);
    }

    saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params: SaveReceiverTracebilityForNcRequestDTO) {
        return this.doPut<GetNcMultipleReceiverResponseDTO>('nc/saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate', params);
    }

    getAssociatedWorkOrders(params: NcBaseDTO) {
        return this.doPut<NcAssocWorkOrdersListResponseDTO>('nc/getAssociatedWorkOrders', params);
    }

    updateAssociatedWorkOrders(params: NcAssocWorkOrdersListRequestDTO) {
        return this.doPut<NcAssocWorkOrdersListResponseDTO>('nc/updateAssociatedWorkOrders', params);
    }

    getSavedCustomElementDataForNc(params: NcCustomDataGetRequestDTO) {
        return this.doPut<NcCustomDataGetResponseDTO>('nc/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForNc(params: NcCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('nc/dataCapture/saveData', params);
    }

    getAllocatedBasedOnLetter(params: NcSerialCreateDTO) {
        return this.doPut<NcSerialMasterListResponseDTO>('nc/getNcSerialMasterFromNcSerialCreate', params);
    }

    getAllocatedBasedOnLetterForDisp(params: NcSerialCreateDTO) {
        return this.doPut<NcSerialMasterListResponseDTO>('nc/getNcSerialMasterFromNcSerialDisp', params);
    }

    getAllocatedBasedOnLetterForCls(params: NcSerialCreateDTO) {
        return this.doPut<NcSerialMasterListResponseDTO>('nc/getNcSerialMasterFromNcSerialCls', params);
    }

    performSplitTraceability(params: UpdateTraceSplitRequestDTO) {
        return this.doPut<UpdateTraceSplitResponseDTO>("nc/performSplitTraceability", params);
    }

    saveNcSerialDispPerLetterPerTracebility(params: NcSerialDispListDTO) {
        return this.doPut<BaseDTO>('nc/saveNcSerialDisp', params);
    }

    deleteNcSerialDisp(params: NcSerialDispListDTO) {
        return this.doPut<BaseDTO>('nc/deleteNcSerialDisp', params);
    }

    getNcTypeTaskPlanTemplates(params: NCTypeTaskPLanTemplateRequestDTO) {
        return this.doPut<NCTypeTaskPLanTemplateResponseDTO>('nc/getNcTypeTaskPlanTemplateList', params);
    }

    processToNextNcStatus(params: NcProcessToNextStatusRequestDTO) {
        return this.doPut<NcProcessToNextStatusResponseDTO>('nc/processToNextNcState', params);
    }

    getNcValidateDispositionCodes(params: NonconformanceGetRequestDTO) {
        return this.doPut<BaseDTO>("nc/getNcValidateDispositionCodes", params);
    }

    getApprovalData(params: ApprovalGroupRequestDTO) {
        return this.doPut<ApprovalGroupResponseDTO>('nc/getLoginidListForApprovalGroup', params);
    }

    getNextStatusAssignTo(params: NcProcessToNextStatusRequestDTO) {
        return this.doPut<ApprovalGroupResponseDTO>('nc/getNextStatusAssignTo', params);
    }

    checkModifyNcline(params: NcLetterRequestDTO) {
        return this.doPut<CheckModifyDTO>('nc/checkModifyNcline', params);
    }

    checkModifyNclineC(params: NcLetterRequestDTO) {
        return this.doPut<CheckModifyDTO>('nc/checkModifyNclineC', params);
    }

    checkModifyNclineD(params: NcLetterAndLineRequestDTO) {
        return this.doPut<CheckModifyDTO>('nc/checkModifyNclineD', params);
    }

    getNcClsLetter(params: NcClsLetterRequestDTO) {
        return this.doPut<NcClsLetterResponseDTO>('nc/getClsLetter', params);
    }

    getNcSerialDispListWithLetterLine(params: NcSerialCreateListDTO): Observable<HttpResponse<NcSerialMasterListResponseDTO>> {
        return this.doPut<NcClsLetterResponseDTO>('nc/getNcSerialDispListWithLetterLine', params);
    }

    nonconformanceDefectCodes(request: SimpleCodeRequestDTO) {
        return this.doPut<DefectCodeResponseDTO[]>('Nonconformances/DefectCodes', request);
    }

    nonconformanceDispositionCodes(request: SimpleCodeRequestDTO) {
        return this.doPut<DispositionCodeResponseDTO[]>('Nonconformances/DispositionCodes', request);
    }

    getDispositionManagerData(nonconformanceGetRequestDTO: NonconformanceGetRequestDTO) {
        if (nonconformanceGetRequestDTO.businessUnit
            && nonconformanceGetRequestDTO.loginId
            && nonconformanceGetRequestDTO.ncsn) {
            return this.doPut<NonconformanceDispositionManagerDTO[]>('getDispositionManagerData', nonconformanceGetRequestDTO);
        } else {
            $log.error('missing parameter in getDispositionManagerData', nonconformanceGetRequestDTO);
            throw 'missing parameter in getDispositionManagerData';
        }
    }

    getDispositionManagerAuditData(nonconformanceGetRequestDTO: NonconformanceGetRequestDTO) {
        if (nonconformanceGetRequestDTO.businessUnit
            && nonconformanceGetRequestDTO.loginId
            && nonconformanceGetRequestDTO.ncsn) {
            return this.doPut<NonconformanceDispositionManagerDTO[]>('getDispositionManagerAuditData', nonconformanceGetRequestDTO);
        } else {
            $log.error('missing parameter in getDispositionManagerAuditData', nonconformanceGetRequestDTO);
            throw 'missing parameter in getDispositionManagerAuditData';
        }
    }

    insertDispositionManagerData(ncDispositionManagerSaveRequestDTO: NcDispositionManagerSaveRequestDto) {
        return this.doPut<NonconformanceDispositionManagerDTO[]>('insertDispositionManagerData', ncDispositionManagerSaveRequestDTO);
    }

    saveDispositionManagerData(ncDispositionManagerSaveRequestDTO: DispositionManagerRequestDTO, cleanup: boolean = false) {
        if (cleanup) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut<DispositionManagerResponseDTO>('saveDispositionManagerData/cleanup', ncDispositionManagerSaveRequestDTO); //cleanup performs closureSave, unlock and logout.
        } else {
            return this.doPut<DispositionManagerResponseDTO>('saveDispositionManagerData', ncDispositionManagerSaveRequestDTO);
        }
    }

    nonconformanceUpdate(request: NonconformanceDTO, cleanup: boolean = false) {
        if (cleanup) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut<NonconformanceDTO>('Nonconformances/cleanup', request); //cleanup performs save (update), unlock and logout.
        } else {
            return this.doPut<NonconformanceDTO>('Nonconformances/Update', request);
        }
    }

    getNonConformance(request: NonconformanceGetRequestDTO) {
        return this.doPut<NonconformanceDTO>('Nonconformances/Get', request);
    }

    insertDisposition(ncDispositionManagerSaveRequestDTO: NcDispositionManagerSaveRequestDto) {
        return this.doPut<Boolean>('insertDisposition', ncDispositionManagerSaveRequestDTO);
    }

    updateDispositionLine(ncDispositionManagerSaveRequestDTO: NcDispositionManagerSaveRequestDto) {
        return this.doPut<NonconformanceDispositionManagerDTO[]>('updateDispositionLine', ncDispositionManagerSaveRequestDTO);
    }

    verifyCorrectiveAction(params: CorrectiveActionVerifyRequestDTO) {
        return this.doPut<CorrectiveActionVerifyResponseDTO>('ca/verify', params);
    }

    insertCaLinkedDocument(params: CaLinkedDocumentInsertRequestDTO) {
        return this.doPut<BaseDTO>('ca/insertLinkedDocument', params);
    }

    getNcSerialMaster(params: NcBaseDTO) {
        return this.doPut<NcSerialMasterListResponseDTO>('nc/getNcSerialMasterList', params);
    }

    getDefectCodesBasedOnProcCodeForNc(params: GDefectCodeFromProcessCodeAndDefLocRequestDTO) {
        return this.doPut<GDefectCodesListDTO>('nc/getDefectCodesFromProcessCode', params);
    }

    getDefectCodeBasedOnDefLocationForNc(params: GDefectCodeFromProcessCodeAndDefLocRequestDTO) {
        return this.doPut<GDefectCodesListDTO>('nc/getDefectCodeBasedOnDefLocationForNc', params);
    }

    getDefectCodeBasedOnFactoryForNc(params: GDefectCodeFromProcessCodeAndDefLocRequestDTO) {
        return this.doPut<GDefectCodesListDTO>('nc/getDefectCodeBasedOnFactoryForNc', params);
    }

    saveNcSerialCreatePerLetterPerTraceability(params: NcSerialCreateListDTO) {
        return this.doPut<BaseDTO>('nc/saveNcSerialCreate', params);
    }

    deleteNcSerialCreate(params: NcSerialCreateListDTO) {
        return this.doPut<BaseDTO>('nc/deleteNcSerialCreate', params);
    }

    deleteNcSerialCls(params: NcSerialClsListDTO) {
        return this.doPut<BaseDTO>('nc/deleteNcSerialCls', params);
    }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.doPut<ValidatePartNumberResponseDTO>('validatePn', params);
    }

    validateCustomerPartRelation(params: ValidateCustomerPartRelationRequestDTO) {
        debugger
        return this.doPut<ValidateCustomerPartRelationResponseDTO>('validateCustomerPartRelation', params);
    }

    validateSerialAllotment(params: NcBaseDTO) {
        return this.doPut<ValidateSerialAllotmentResponseDTO>('nc/validateSerialAllotment', params);
    }

    getNcCaCoLetter(params: NcCaCoLetterRequestDTO) {
        return this.doPut<NcCaCoLetterResponseDTO>('nc/getCaCoLetter', params);
    }

    getNcPopup75Data(params: NcBaseDTO) {
        return this.doPut<NcPopup75ResponseDTO>('nc/getNcPopup75Data', params);
    }

    saveUpdateNcPopup75DetailData(params: NcPopup75DetailDataSaveRequestDTO) {
        return this.doPut<NcPopup75DetailDataSaveResponseDTO>('nc/saveUpdateNcPopup75DetailData', params);
    }

    getInactiveDefectCode(params: DefectCodeFindFormRequestDTO) {
        return this.doPut<DefectCodeUpdateResponseDTO>('cm/getInactiveDefectCode', params);
    }

    saveNcClosure(params: NclineClsListDTO) {
        return this.doPut<NclineClsListDTO>('nc/saveClosure', params);
    }

    saveNcSerialClsPerLetterPerTraceability(params: NcSerialClsListDTO) {
        return this.doPut<BaseDTO>('nc/saveNcSerialCls', params);
    }

    getStandardClosureData() {
        let params: StandardClosureRequestDTO = {
            "businessUnit": this.getUser().getUserData().businessUnit,
        };
        return this.doPut<StandardClosureResponseDTO>('getStandardClosure', params, true);
    }

    saveCaCoForNc(params: NclineCListDTO) {
        return this.doPut<NclineCListDTO>('nc/saveCaCoForNc', params);
    }

    getNCApprovals(params: NcApprovalsListRequestDTO) {
        return this.doPut<NcApprovalsListResponseDTO>('nc/ApprovalsList', params);
    }

    updateNCApprovalComment(params: NCApprovalCommentsRequestDTO) {
        return this.doPut<NCApprovalCommentsResponseDTO>('nc/saveUpdateApprovalComments', params);
    }

    sortNcApprovals(params: NcSortApprovalRequestDTO) {
        return this.doPut<BaseDTO>('nc/sortApprovals', params);
    }

    createOrUpdateNcApproval(params: NcProcessToNextStatusRequestDTO) {
        return this.doPut<NcProcessToNextStatusResponseDTO>('nc/createOrUpdateApproval', params);
    }

    getNcActionHistoryList(params: NcBaseDTO) {
        return this.doPut<NcActionHistoryResponseDTO>('nc/actionHistory', params);
    }

    updateActionHistory(params: NcActionHistoryRequestDTO) {
        return this.doPut<NcActionHistoryResponseDTO>('nc/updateActionHistory', params);
    }

    getDmPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<dmPwAdminResponseDTO>('dm/pwAdmin', params);
    }

    getDmType(params: DmTypeRequestDTO) {
        return this.doPut<DMTypeResponseDTO>('dm/dmType', params);
    }

    getTemplateNameList(params: TemplateNameListRequestDTO) {
        return this.doPut<TemplateNameListResponseDTO>('ncGeneral/getTemplateNameList', params);
    }

    getNcTaskPlanTemplateNameData(params: NcTaskPlanTemplateNameRequestDTO) {
        return this.doPut<NcTaskPlanTemplateNameResponseDTO>('ncGeneral/getNcTaskPlanTemplateNameData', params);
    }

    saveTaskPlanUpperData(params: SaveNcTaskPlanTemplateUpperDTO) {
        return this.doPut<TemplateNameListResponseDTO>('ncGeneral/saveTaskPlanUpperData', params);
    }

    deleteTaskPlanUpperData(params: NcTaskPlanTemplateNameDeleteRequestDTO) {
        return this.doPut<void>('ncGeneral/deleteTaskPlanUpperData', params);
    }

    deleteTaskCodeTemplateData(params: NcTaskPlanTaskCodeTemplatelDeleteRequestDTO) {
        return this.doPut<NcTaskPlanTemplateNameResponseDTO>('ncGeneral/deleteTaskCodeTemplateData', params);
    }

    saveNcTaskPlanTaskCodeTemplate(params: NcTaskPlanTaskCodeTemplateSaveRequestDTO) {
        return this.doPut<NcTaskPlanTemplateNameResponseDTO>('ncGeneral/saveNcTaskPlanTaskCodeTemplate', params);
    }

    getFmeTypesForReport(params: BaseRequestDTO) {
        return this.doPut<FmeTypesForReportResponseDTO>('fme/getFmeTypesForReport', params);
    }

    getNcPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<ncPwAdminResponseDTO>('nc/pwAdmin', params);
    }

    getCaTypeHistList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeHistListResponseDTO>('ca/getCaTypeHistList', params);
    }

    deleteCaTypeRecord(params: CaTypeRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeRecord', params);
    }

    updateSaveCaTypeRecord(params: CaTypeUpdateSaveRequestDTO) {
        return this.doPut<CaTypeUpdateSaveResponseDTO>('ca/updateSaveCaTypeRecord', params);
    }

    nonconformanceLock(nonconformanceGetRequestDto: NonconformanceGetRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('Nonconformances/Lock', nonconformanceGetRequestDto, true);
    }

    getNcTypeToNcProcessReportType(params: NcTypeRequestDTO) {
        return this.doPut<GetNcTypeToNcProcessReportTypeResponseDTO>('nc/getNcTypeToNcProcessReportTypeList', params);
    }

    unlockNc(params: NonconformanceGetRequestDTO, cleanup: boolean) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('Nonconformances/Unlock', params);
        } else {
            return this.doSyncPut<RecordLockingResponseDTO>('Nonconformances/Unlock', params);
        }
    }

    recordNotify(request: RecordLockingRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('recordNotify', request);
    }

    splitNcTraceable(params: NonconformSplitTraceRequestDTO) {
        return this.doPut<NonconformSplitTraceResponseDTO>('nc/splitTraceable', params);
    }

    splitNcLetter(params: NonconformSplitLetterRequestDTO) {
        return this.doPut<NonconformSplitLetterResponseDTO>('nc/splitLetter', params);
    }

    getCaProcessCodeListForCodeUsage(params: CaProcessCodeListRequestDTO) {
        return this.doPut<ProcessCodeListResponseDTO>('ca/getCaProcessCodeList', params).pipe(map(response => response.body));
    }

    saveOrUpdateNcType(params: NcTypeSaveRequestDTO) {
        return this.doPut<NcTypeObjectResponseDTO>('nc/saveOrUpdateNcType', params);
    }

    deleteNcType(params: NcTypeRequestDTO) {
        return this.doPut<BaseDTO>('nc/deleteNcTypeRecord', params);
    }

    getNcProcessReportTypeRecordsList(params: NcBaseDTO) {
        return this.doPut<GetNcProcessReportListResponseDTO>('nc/getNcProcessReportTypeRecordsList', params);
    }

    getDispositionCodeListForNcType(params: NcTypeRequestDTO) {
        return this.doPut<GetDispositionCodeListResponseDTO>('nc/getDispositionCodeListForNcType', params);
    }

    validateNcWorkFlow(params: BaseNonconformanceDTO) {
        return this.doPut<BaseDTO>('nc/validateNcWorkFlow', params);
    }

    getPurchasingDetailForByReceiver(params: PurchasingDetailRequestDTO) {
        return this.doPut<PurchasingDetailResponseDTO>('getPurchasingDetailForByReceiver', params);
    }

    // NC Popup 37
    getNcPopup67Data(params: NcCostPopupRequestDTO) {
        return this.doPut<NcCostPopupResponseDTO>('nc/getNcPopup67Data', params);
    }

    getUpperLevelListForUpdateFromNc(params: GetUpperLevelForUpdateFromNcRequestDTO) {
        return this.doPut<UpperLevelConfigListResponseDTO>("tc/getUpperLevelListForUpdateFromNc", params);
    }

    updateTraceableConfigurationFromNc(params: UpdateTraceableConfigurationFromNcRequestDTO) {
        return this.doPut<TraceableConfigurationUpdateLowerLevelResponseDTO>("tc/updateConfigurationFromNc", params);
    }

    getSnPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<SnPwAdminResponseDTO>('sn/pwAdmin', params);
    }

    //Nonconformance
    // TODO Remove
    getNcList(params) {
        return this.doPut('nc/list', params);
    }

    queryNcList(params: QueryRequestDTO) {
        return this.doPut<NcSQMListResponseDTO>('nc/queryNCList', params);
    }

    updateNcPhysicalAccountability(params: NcMultipleNcsnRequestDTO) {
        return this.doPut<BaseDTO>('nc/updatePhysicalAccountability', params);
    }

    getCauseCodesForNcType(params: SimpleCodeRequestDTO) {
        return this.doPut<CauseCodeListResponseDTO>('nc/getCauseCodesForNcType', params);
    }

    getDispositionCodesForNcType(params: SimpleCodeRequestDTO) {
        return this.doPut<FindFormDispositionResponseDTO>('nc/getDispositionCodesForNcType', params);
    }

    getPopupListData(params: GDllFormsRequestDTO) {
        return this.doPut<GDllFormsResponseDTO>(`nc/getPopupListData`, params);
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.doPut<SupplierDefaultContactResponseDTO>('sm/getDefaultInternalContacts', params);
    }

    getWorkOrderOperationStepsListFindForm(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.doPut<WorkOrderOperationResponseDTO>('wo/getMatchingWorkOrderOperationStepsRecord', params);
    }

    getNcSerialCreate(params: NonconformanceGetRequestDTO) {
        return this.doPut<NcSerialCreateListResponseDTO>('nc/getSerialCreate', params);
    }

    validateSerialNumbers(params: ValidateSerialNumbersRequestDTO) {
        return this.doPut<ValidateSerialNumbersResponseDTO>('validateSerialNumbers', params);
    }

    getSerialNumberRange(params: SerialNumberRangeRequestDTO) {
        params.activateSnSpecialChars = this.getUser().getUserData().businessUnitObj.activateSnSpecialChars == "T";
        params.specialCharacters = this.getUser().getUserData().businessUnitObj.activateSnSpecialChars == "T" ? this.getUser().getUserData().businessUnitObj.specialCharacters : null
        return this.doPut<SerialNumberRangeResponseDTO>('getSerialNumberRange', params);
    }

    getFracasIdentifierList(params: BaseRequestDTO) {
        return this.doPut<FracasIdentifierListResponseDTO>('find/getActiveorDeactiveFracasIdentifierList', params);
    }

    getOperation(qryParms: OperationCodeRequestDTO) {
        return this.doPut<OperationCodeResponseDTO>('getOperationCode', qryParms);
    }

    riSaveRiCriteriaList(params: RIInspectSaveRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>("ri/saveRiCriteriaList", params);
    }

    saveRiTransactListFromNC(params: RITransactListRequestDTO) {
        return this.doPut<BaseDTO>('ri/saveRiTransactListFromNC', params);
    }

    getCaTypeApprGroupRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeApprGroupRelListResponseDTO>('ca/getCaTypeApprGroupRelList', params);
    }

    updateSaveCaApprGroupRelRecord(params: CaTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeApprGroupRelUpdateSaveResponseDTO>('ca/updateSaveCaApprGroupRelRecord', params);
    }

    deleteCaTypeApprGroupRelRecord(params: CaTypeApprGroupRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeApprGroupRelRecord', params);
    }

    getCaTypeCategoryCdRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeCategoryCdRelListResponseDTO>('ca/getCaTypeCategoryCdRelList', params);
    }

    updateSaveCaTypeCategoryCdRelRecord(params: CaTypeCategoryCdRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeCategoryCdRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeCategoryCdRelRecord', params);
    }

    deleteCaTypeCategoryCdRelRecord(params: CaTypeCategoryCdRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeCategoryCdRelRecord', params);
    }

    getCaTypeCauseCdRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeCauseCdRelListResponseDTO>('ca/getCaTypeCauseCdRelList', params);
    }

    updateSaveCaTypeCauseCdRelRecord(params: CaTypeCauseCdRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeCauseCdRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeCauseCdRelRecord', params);
    }

    deleteCaTypeCauseCdRelRecord(params: CaTypeCauseCdRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeCauseCdRelRecord', params);
    }

    getCaTypeCorrectCdRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeCorrectCdRelListResponseDTO>('ca/getCaTypeCorrectCdRelList', params);
    }

    updateSaveCaTypeCorrectCdRelRecord(params: CaTypeCorrectCdRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeCorrectCdRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeCorrectCdRelRecord', params);
    }

    deleteCaTypeCorrectCdRelRecord(params: CaTypeCorrectCdRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeCorrectCdRelRecord', params);
    }

    getCaTypesListForSpc(params: BaseRequestDTO) {
        return this.doPut<CaTypesResponseDTO>('ca/getCATypesToGenerateCAFromSPC', params);
    }

    saveCaIdentification(params: CaCreateOrUpdateRequestDTO) {
        return this.doPut<CaCreateOrUpdateResponseDTO>('ca/createOrUpdate', params);
    }

    saveCaDiscrepancy(params: CalineDListDTO) {
        return this.doPut<CalineDListDTO>('ca/saveDiscrepancy', params);
    }

    reassignCa(params: ReassignCaRequestDTO) {
        return this.doPut<ReassignCaResponseDTO>('ca/reassigCorrectiveAction', params);
    }

    getCaLetterList(params: CaLetterRequestDTO) {
        return this.doPut<CaLetterListResponseDTO>('ca/getCaLetterList', params);
    }

    updateSaveCaLetterRecord(params: CaLetterUpdateSaveRequestDTO) {
        return this.doPut<CaLetterUpdateSaveResponseDTO>('ca/updateSaveCaLetterRecord', params);
    }

    saveCauseCorrectiveAction(params: CalineCaCoListDTO) {
        return this.doPut<CalineCaCoListDTO>('ca/saveCauseCorrectiveAction', params);
    }

    saveCaClosure(params: CalineClsListDTO) {
        return this.doPut<CalineClsListDTO>('ca/saveClosure', params);
    }

    saveTaskPlans(params: CaTaskPlanUpdateDTO, hideLoadPanel?: boolean, sync?: boolean) {
        if (sync) {
            return this.doSyncPut<CaTaskPlanListDTO>('ca/saveTaskPlans', params, hideLoadPanel);
        } else {
            return this.doPut<CaTaskPlanListDTO>('ca/saveTaskPlans', params, hideLoadPanel);
        }
    }

    getCaTaskPlanTemplate(params: CaTaskPlanTemplateRequestDTO) {
        return this.doPut<CaTaskPlanTemplateDTO>('ca/getCaTaskPlanTemplate', params);
    }

    getCorrectHistList(params: CorrectHistListRequestDTO) {
        return this.doPut<CorrectHistListResponseDTO>('ca/getCorrectHistList', params);
    }

    getCAApprovals(params: CaApprovalsListRequestDTO) {
        return this.doPut<CaApprovalsListResponseDTO>('ca/ApprovalsList', params);
    }

    sortCaApprovals(params: CASortApprovalRequestDTO) {
        return this.doPut<CASortApprovalResponseDTO>('ca/sortApprovals', params);
    }

    createOrUpdateCaApproval(params: CaProcessRequestDTO) {
        return this.doPut<CaProcessResponseDTO>('ca/createOrUpdateApproval', params);
    }

    updateCAApprovalComment(params: CAApprovalCommentsRequestDTO) {
        return this.doPut<CAApprovalCommentsResponseDTO>('ca/saveUpdateApprovalComments', params);
    }

    getDefectCodeBasedOnType(params: SimpleCodeRequestDTO) {
        return this.doPut<GDefectCodesListDTO>('nc/getDefectCodes', params);
    }

    getStandardDispData(useNcFactoryRelationship: boolean, factoryCode: string) {
        const params: StandardDispRequestDTO = {
            "businessUnit": this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "useNcFactoryRelationship": useNcFactoryRelationship,
            "factoryCode": factoryCode
        };
        return this.doPut<StandardDispResponseDTO>('getStandardDisp', params, true);
    }

    updateNcTraceQty(params: UpdateTraceableQtyRequestDTO) {
        return this.doPut<BaseDTO>("nc/updateNcTraceQty", params);
    }

    updateNcCostPopupData(params: NcCostPopup) {
        return this.doPut<BaseDTO>("nc/updateNcCostPopupData", params);
    }

    getNcTraceableHistory(params: NcTraceableHistoryRequestDTO) {
        return this.doPut<NcTraceableHistoryResponseDTO>('nc/getTraceableHistory', params);
    }

    getCollapsiblePanelStateSettings(loginId: string, genericName: string) {
        const params: GetCollapsibleStateRequestDTO = {
            "loginId": loginId,
            "moduleId": 'WEB',
            "genericName": genericName
        };

        return this.doPut<CollapsiblePanelStateSettingsDTO>('getCollapsiblePanelStateSettings', params, true).pipe(map(response => response.body));
    }

    setCollapsiblePanelStateSettings(loginId: string, genericName: string, panelState: { panelState: string }, configName?: string) {
        let settings = JSON.stringify(panelState);
        const params: CollapsiblePanelStateSettingsDTO = {
            "loginId": loginId,
            "moduleId": 'WEB',
            "genericName": genericName,
            "configName": configName,
            "ldata": settings
        };

        return this.doPut<SuccessDTO>('setCollapsiblePanelStateSettings', params, true).pipe(map(response => response.body));
    }

    ncTypeHistoryList(params: NcTypeRequestDTO) {
        return this.doPut<NcTypeHistoryListResponseDTO>('nc/getNcTypeHistList', params);
    }

    getConfirmationChildNcSaving(params: NclineDListDTO) {
        return this.doPut<NclineDListDTO>('nc/confirmChildNcSave', params);
    }

    getTraceableBOMDrilldown(params: TcBOMDrilldownRequestDTO) {
        return this.doPut<TcBOMLowerResponseDTO>('tc/getTraceableBOMDrilldown', params);
    }

    getMemoAudit(memoRequestDto: MemoRequestDTO) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            //throw 'getMemo::memoRequestDto missing mtsn';
            memoRequestDto.mtsn = 0;
        }

        return this.doPut<MemoResponseDTO>('memoAudit', memoRequestDto, true);
    }

    ncApprovalGroupByNcTypeList(params: NcTypeRequestDTO) {
        return this.doPut<GetApprovalGroupByNcTypeListRequestDTO>('nc/getApprovalGroupByNcType', params);
    }

    createUpdateDeleteNcApproval(params: CreateOrUpdateNcApprovalGroupRequestDTO) {
        return this.doPut<BaseDTO>('nc/createUpdateDeleteNcApproval', params);
    }

    getTaskPlanTemplateListForNcType(params: GetTaskPlanTemplateListForNcTypeRequestDTO) {
        return this.doPut<GetTaskPlanTemplateListForNcTypeResponseDTO>('nc/getTaskPlanTemplateListForNcType', params);
    }

    updateTaskPlanTemplateListForNcType(params: UpdateTaskPlanTemplateListForNcTypeRequestDTO) {
        return this.doPut<BaseDTO>('nc/updateTaskPlanTemplateListForNcType', params);
    }

    getNcTaskPlanTemplateList(params: BaseRequestDTO) {
        return this.doPut<NcTaskPlanTemplatesDTO>('nc/getNcTaskPlanTemplateList', params);
    }

    getNcTypeCaRelation(params: NcTypeCaRelationRequestDTO) {
        return this.doPut<NcTypeCaRelationResponseDTO>('nc/getNcTypeCaRelation', params);
    }

    updateNcTypeCaRelation(params: UpdateNcTypeCaRelationRequestDTO) {
        return this.doPut<NcTypeCaRelationResponseDTO>('nc/updateNcTypeCaRelation', params);
    }

    createUpdateDeleteNcTypeToNcProcReportType(params: CreateOrUpdateNcProcReportTypeRequestDTO) {
        return this.doPut<BaseDTO>('nc/createUpdateDeleteNcTypeToNcProcReportType', params);
    }

    getNcTypeToCauseCodeList(params: NcTypeRequestDTO) {
        return this.doPut<GetNcTypeToCauseCodeListResponseDTO>('nc/getNcTypeToCauseCodeList', params);
    }

    createUpdateDeleteNcTypeToCauseCodeList(params: CreateUpdateDeleteNcTypeToCauseCodeRequestDTO) {
        return this.doPut<BaseDTO>('nc/createUpdateDeleteNcTypeToCauseCodeList', params);
    }

    getNcTypeToDefectCodeList(params: NcTypeRequestDTO) {
        return this.doPut<GetNcTypeToDefectCodeListResponseDTO>('nc/getNcTypeToDefectCodeList', params);
    }

    createUpdateDeleteNcTypeToDefectCodeList(params: CreateUpdateDeleteNcTypeToDefectCodeRequestDTO) {
        return this.doPut<BaseDTO>('nc/createUpdateDeleteNcTypeToDefectCodeList', params);
    }

    getNcTypeToDispositionCodeList(params: NcTypeRequestDTO) {
        return this.doPut<GetNcTypeToDispCodeListResponseDTO>('nc/getNcTypeToDispositionCodeList', params);
    }

    createUpdateDeleteNcTypeToDispCodeList(params: CreateUpdateDeleteNcTypeToDispCodeRequestDTO) {
        return this.doPut<BaseDTO>('nc/createUpdateDeleteNcTypeToDispCodeList', params);
    }

    saveAndCleanupNc(params: NonconformanceCleanupRequestDTO, cleanup: boolean) {
        if (cleanup) {
            return this.doSyncPut<BaseDTO>('nc/cleanup', params);
        }
        return this.getDummyObservable<BaseDTO>();
    }

    perfromNcMassReassCommUpdate(params: MassReassignCommNcCaRequestDTO) {
        return this.doPut<MassReassCommNcCaReesponseDTO>("cm/performMassReassCommForNcCa", params);
    }

    massLockRecords(params: MassRecordLockRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>("performMassRecordLock", params, true);
    }

    getSavedCustomElementDataForCh(params: ChCustomDataGetRequestDTO) {
        return this.doPut<ChCustomDataGetResponseDTO>('ch/dataCapture/getSavedData', params);
    }

    nonconformanceCreate(params: NonconformanceDTO) {
        return this.doPut<NonconformanceDTO>('Nonconformances/Create', params);
    }

    ncMultiCreate(params: CreateMultiNcDTO) {
        return this.doPut<CreateMultiNcDTO>('nc/multicreate', params);
    }

    getSrProcessCodes() {
        return this.doPut<ProcessCodeListDTO>('supplierMaster/processCodes');
    }

    checkSerialsForNcHoldStatusWorkflow(params: NcWorkflowHoldStatusRequestDTO) {
        return this.doPut<NcWorkflowHoldStatusResponseDTO>('nc/checkSerialsForNcHoldStatusWorkflow', params).pipe(map(response => response.body));
    }

    getCaTypeDefectLocRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeDefectLocRelListResponseDTO>('ca/getCaTypeDefectLocRelList', params);
    }

    updateSaveCaTypeDefectLocRelRecord(params: CaTypeDefectLocRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeDefectLocRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeDefectLocRelRecord', params);
    }

    deleteCaTypeDefectLocRelRecord(params: CaTypeDefectLocRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeDefectLocRelRecord', params);
    }

    /// SI > Log Events
    createLogEvent(params: CreateLogEventRequestDTO) {
        return this.doPut<BaseDTO>('cm/createLogEvent', params);
    }

    getLogEventSummaryList(params: LogEventSummaryListRequestDTO) {
        return this.doPut<LogEventSummaryListResponseDTO>('cm/getLogEventSummaryList', params);
    }

    getEventAuditAtRevision(params: EventAuditAtRevisionRequestDTO) {
        return this.doPut<EventAuditAtRevisionResponseDTO>('cm/getEventAuditAtRevision', params);
    }

    getLogEventList(params: LogEventListRequestDTO) {
        return this.doPut<LogEventListResponseDTO>('cm/getLogEventList', params);
    }

    saveUpdateRepairOrder(params: RepairOrderUpdateRequestDTO) {
        return this.doPut<RepairOrderUpdateResponseDTO>("cm/updateSaveRepairOrder", params);
    }

    getRepairOrderList(params: RepairOrderListRequestDTO) {
        return this.doPut<RepairOrderListResponseDTO>("cm/getRepairOrderList", params);
    }

    checkRepairOrderClose(params: RepairOrderCloseCheckRequestDTO) {
        return this.doPut<RepairOrderCloseCheckResponseDTO>('cm/checkRepairOrderClose', params);
    }

    getWorkOrderRepairNumList(params: WorkOrderRepairNumListRequestDTO) {
        return this.doPut<WorkOrderRepairNumListResponseDTO>("cm/getWorkOrderRepairNumList", params);
    }

    getNcTypesForReport(params: BaseRequestDTO) {
        return this.doPut<NcTypesForReportResponseDTO>("nc/getNcTypesForReport", params);
    }

    getRiRecord(params: RiRecordRequestDTO) {
        return this.doPut<RiRecordResponseDTO>("ri/getRiRecord", params);
    }

    getRskTypesForReport(params: BaseRequestDTO) {
        return this.doPut<RskTypesForReportResponseDTO>('rsk/getRskTypesForReport', params);
    }

    getApqTypesForReport(params: BaseRequestDTO) {
        return this.doPut<ApqTypesForReportResponseDTO>('apq/getApqTypesForReport', params);
    }

    getCmTypesForReport(params: BaseRequestDTO) {
        return this.doPut<CmTypesForReportResponseDTO>('cm/getCmTypesForReport', params);
    }

    getCmChangeInfoForReport(params: BaseRequestDTO) {
        return this.doPut<CmChangeInfoForReportResponseDTO>('cm/getChangeInfoForReport', params);
    }

    getEventList(params: EventListRequestDTO) {
        return this.doPut<EventListResponseDTO>("cm/getEventList", params);
    }

    saveUpdateEvent(params: EventUpdateRequestDTO) {
        return this.doPut<EventUpdateResponseDTO>('cm/updateSaveEvent', params);
    }

    getEventSegmentRelList(params: GetEventSegmentRelListRequestDTO) {
        return this.doPut<GetEventSegmentRelListResponseDTO>('cm/getEventSegmentRelList', params);
    }

    saveUpdateEventSegmentRel(params: SaveUpdateEventSegmentRelRequestDTO) {
        return this.doPut<GetEventSegmentRelListResponseDTO>('cm/saveUpdateEventSegmentRel', params);
    }

    getEventSegmentRelParts(params: GetEventSegmentRelPartsRequestDTO) {
        return this.doPut<GetEventSegmentRelPartsResponseDTO>('cm/getEventSegmentRelParts', params);
    }

    getEventPartNumberRelList(params: GetEventPartNumberRelListRequestDTO) {
        return this.doPut<GetEventPartNumberRelListResponseDTO>('cm/getEventPartNumberRelList', params);
    }

    saveUpdateEventPartNumberRel(params: SaveUpdateEventPartNumberRelRequestDTO) {
        return this.doPut<GetEventPartNumberRelListResponseDTO>('cm/saveUpdateEventPartNumberRel', params);
    }

    getEventAudit(params: EventListRequestDTO) {
        return this.doPut<EventAuditListResponseDTO>('cm/getEventAudit', params);
    }

    getGDepartmentsQueryList(params: GDepartmentsRequestDTO) {
        return this.doPut<GDepartmentsListResponseDTO>("gd/getGDepartmentsQueryList", params);
    }

    getGDepartmentToApprovalList(params: GDepartmentsRequestDTO) {
        return this.doPut<GetDerpartmentToApprovalRelationResponseDTO>("gd/getGDepartmentToApprovalList", params);
    }

    deleteGDeptToApprovalRecord(params: GDepartmentToAprovalRequestDTO) {
        return this.doPut<ResultDTO>("gd/deleteGDeptToApprovalRecord", params);
    }

    updateGDepartmentToApprovalList(params: UpdateDerpartmentToApprovalRelationRequestDTO) {
        return this.doPut<GetDerpartmentToApprovalRelationResponseDTO>("gd/updateGDepartmentToApprovalList", params);
    }
    getCaTypeFactoryCdRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeFactoryCdRelListResponseDTO>('ca/getCaTypeFactoryCdRelList', params);
    }

    updateSaveCaTypeFactoryCdRelRecord(params: CaTypeFactoryCdRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeFactoryCdRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeFactoryCdRelRecord', params);
    }

    deleteCaTypeFactoryCdRelRecord(params: CaTypeFactoryCdRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeFactoryCdRelRecord', params);
    }

    getCaTypeProcessCdRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeProcessCdRelListResponseDTO>('ca/getCaTypeProcessCdRelList', params);
    }

    updateSaveCaTypeProcessCdRelRecord(params: CaTypeProcessCdRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeProcessCdRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeProcessCdRelRecord', params);
    }

    deleteCaTypeProcessCdRelRecord(params: CaTypeProcessCdRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeProcessCdRelRecord', params);
    }

    queryTmCourseTemplate(params: QueryRequestDTO) {
        return this.doPut<TmCourseTemplateResponseDTO>('tm/queryCourseTemplate', params);
    }

    getTmParameters(params: TmParametersRequestDTO) {
        return this.doPut<TmParametersResponseDTO>('tm/tmParameters', params);
    }

    saveUpdateTmCourseTemplate(params: TmCourseTemplateSaveUpdateRequestDTO) {
        return this.doPut<TmCourseTemplateSaveUpdateResponseDTO>('tm/saveUpdateTmCourseTemplate', params);
    }

    getInventoryRecordForTransactionOut(params: GetInventoryRecordListForTransactionRequestDTO) {
        return this.doPut<GetInventoryRecordListForTransactionResponseDTO>("tcm/getInventoryRecordForTransactionOut", params);
    }

    saveTcmTransactionOutRecord(params: GetInventoryRecordForTransactionOutResponseDTO) {
        return this.doPut<TcmTransactionSnListResponseDTO>("tcm/saveTcmTransactionOutRecord", params);
    }

    getPnListByInventoryNumber(params: TcmInventoryBaseReqDTO) {
        return this.doPut<GetPnByTcmInventoryResponseDTO>("tcm/getPnListByInventoryNumber", params);
    }

    getTcmFilteredWorkOrderBomList(params: TcmFilteredWorkOrderBomRequestDTO) {
        return this.doPut<TcmFilteredWorkOrderBomResponseDTO>("tcm/getTcmFilteredWorkOrderBomList", params);
    }

    getAvailableMaterialList(params: TcmFilteredWorkOrderBomRequestDTO) {
        return this.doPut<AvailableMaterialResponseDTO>("tcm/getAvailableMaterialList", params);
    }

    getTcmImSetup(params: BaseRequestDTO) {
        return this.doPut<ImSetupResponseDTO>('tcm/getImSetup', params);
    }

    getCaReportTypeList(params: CaReportTypeRelRequestDTO) {
        return this.doPut<CaReportTypeRelResponseDTO>('ca/getCaReportTypeList', params);
    }

    updateSaveCaReportTypeRelRecord(params: CaReportTypeRelRequestDTO) {
        return this.doPut<CaReportTypeRelResponseDTO>('ca/updateSaveCaReportTypeRelRecord', params);
    }

    deleteCaTypeReportTypeRelRecord(params: CaReportTypeRelRequestDTO) {
        return this.doPut<CaReportTypeRelResponseDTO>('ca/deleteCaTypeReportTypeRelRecord', params);
    }

    getCaTypeStdLnRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeStdLnRelListResponseDTO>('ca/getCaTypeStdLnRelList', params);
    }

    updateSaveCaTypeStdLnRelRecord(params: CaTypeStdLnRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeStdLnRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeStdLnRelRecord', params);
    }

    deleteCaTypeStdLnRelRecord(params: CaTypeStdLnRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeStdLnRelRecord', params);
    }

    getCaTypeTaskPlanTempRelList(params: CaTypeRequestDTO) {
        return this.doPut<CaTypeTaskPlanTempRelListResponseDTO>('ca/getCaTypeTaskPlanTempRelList', params);
    }

    updateSaveCaTypeTaskPlanTempRelRecord(params: CaTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.doPut<CaTypeTaskPlanTempRelUpdateSaveResponseDTO>('ca/updateSaveCaTypeTaskPlanTempRelRecord', params);
    }

    deleteCaTypeTaskPlanTempRelRecord(params: CaTypeTaskPlanTempRelRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaTypeTaskPlanTempRelRecord', params);
    }

    getIpProcessToCommonCriteriaList(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.doPut<IpProcessToCommonCriteriaListResponseDTO>('getIpProcessToCommonCriteriaList', params);
    }

    getIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.doPut<IpProcessToCommonCriteriaResponseDTO>('getIpProcessToCommonCriteria', params);
    }

    saveOrUpdateIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaListResponseDTO) {
        return this.doPut<BaseDTO>('createOrUpdateIpProcessToCommonCriteria', params);
    }

    saveMultipleIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaListRequestDTO) {
        return this.doPut<BaseDTO>('insertMultipleIpProcessToCommonCriteria', params);
    }

    deleteIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.doPut<BaseDTO>('deleteIpProcessToCommonCriteria', params);
    }

    getLetterSetupDetails(params: SupplierCommunicationDetailRequestDTO, hideLoadPanel: any) {
        return this.doPut<SupplierCommunicationDetailResponseDTO>('supplierCommunication/getLetterSetupDetails', params, hideLoadPanel);
    }

    getLetterSetupList(params: BaseRequestDTO) {
        return this.doPut<SupplierCommunicationResponseDTO>('supplierCommunication/getLetterSetupList', params);

    }

    getCommonRelationList(params: GtCommToCritRequestDTO) {
        return this.doPut<GtCommToCritResponseListDTO>('cm/getCommonRelation', params);
    }

    saveProcedureToCommCode(params: GtCommToCritRequestListDTO) {
        return this.doPut<GtCommToCritResponseListDTO>('cm/saveOrUpdateProceduretoCommonRelation', params);
    }

    deleteLetterSetup(params: SupplierCommunicationSaveRequestDTO) {
        return this.doPut<SupplierCommunicationSaveResponseDTO>('supplierCommunication/deleteLetterSetup', params);
    }

    saveLetterSetup(params: SupplierCommunicationSaveRequestDTO) {
        return this.doPut<SupplierCommunicationSaveResponseDTO>('supplierCommunication/saveLetterSetup', params);
    }

    checkForDuplicateLetterType(params: SupplierCommunicationDuplicateCheckRequestDTO) {
        return this.doPut<SupplierCommunicationSaveResponseDTO>('supplierCommunication/checkForDuplicateLetterType', params);
    }

    saveOrUpdateIpCommToCommonCriteria(params: IpCommodityToCommonCritRequestDTO) {
        return this.doPut<BaseDTO>('createOrUpdateIpCommodityToCommonCriteria', params).pipe(map(response => response.body));
    }

    saveMultipleIpCommToCommonCriteria(params: IpCommodityToCommonCritListRequestDTO) {
        return this.doPut<BaseDTO>('insertMultipleIpCommodityToCommonCriteria', params).pipe(map(response => response.body));
    }

    getIpCommodityToCommonCriteriaList(params: IpCommodityToCommonCritRequestDTO) {
        return this.doPut<IpCommodityCodeToCommonCriteriaResponseListDTO>('getIpCommodityToCommonCriteriaList', params).pipe(map(response => response.body));

    }

    deleteIpCommToCommonCriteria(params: IpCommodityToCommonCritRequestDTO) {
        return this.doPut<BaseDTO>('deleteIpCommodityToCommonCriteria', params).pipe(map(response => response.body));
    }

    getIpSetup() {
        return this.doPut<IPSetupResponseDTO>('ip/setup');
    }

    queryIpCommonCriteria(params: QueryIpCommonCriteriaRequestDTO) {
        return this.doPut<FindFormIpCommonCriteriaResponseDTO>('find/queryIpCommonCriteriaList', params);
    }

    saveIpCommonCriteria(params: SaveIpCommonCriteriaRequestDTO) {
        return this.doPut<SaveIpCommonCriteriaRequestDTO>('ipMaintenance/saveIpCommonCriteria', params);
    }

    deleteIpCommonCriteria(params: IpCommonCriteriaBaseRequestDTO) {
        return this.doPut<BaseDTO>('ipMaintenance/deleteIpCommonCriteria', params);
    }

    getIpCriteriaReqToolList(params: IpCriteriaReqToolListRequestDTO) {
        return this.doPut<IpCriteriaReqToolListResponseDTO>("ip/getIpCriteriaReqToolList", params);
    }

    getDescriptionListsData(params: DefaultListsForCriteriaRequestDTO) {
        return this.doPut<IpCriteriaDetailDropDownInfoResponseDTO>('ipMaintenance/getSpecCritDetailDropDownInfo', params);
    }

    getIpCommonCriteriaHistory(params: IpCommonCriteriaBaseRequestDTO) {
        return this.doPut<GetIpCommonCriteriaHistAuditTrailResponseDTO>('ipMaintenance/getIpCommonCriteriaHistory', params);
    }

    validatePermissionToDelete(params: ValidatePermissionToDeleteRequestDTO) {
        return this.doPut<ValidatePermissionToDeleteResponseDTO>('ac/validatePermissionToDelete', params);
    }

    getIpDefaultCriteria(params: GetDefaultCritRequestDTO) {
        return this.doPut<IpGetDefaultCritResponseDTO>('ip/getDefaultCriteria', params);
    }

    getIpCommCritDescriptionListsData(params?: CriteriaDetailDropDownInfoResponseDTO) {
        return this.doPut<CriteriaDetailDropDownInfoResponseDTO>("ip/getCommonCritDetailDropDownInfo", params);
    }

    updateIpDefaultCriteriaRecord(params: IpUpdateDefaultCritRequestDTO) {
        return this.doPut<IpGetDefaultCritResponseDTO>('ip/updateIpDefaultCriteria', params);
    }

    getInspectMachineFuncResponse(url?: string, params?: any) {
        return this.doGetFromExternalUrl(url, params, true);
    }

    getIpGlobalParamsHistoryList(params: BaseRequestDTO) {
        return this.doPut<IpSetupListResponseDTO>('ipsetup/getIpSetupHistoryList', params);
    }

    saveUpdateIpSetupRecord(params: IpSetupUpdateRequestDTO) {
        return this.doPut<IpSetupUpdateRequestDTO>('ipsetup/saveUpdateIpSetup', params);
    }

    saveUpdateExportLicenseData(params: ExportLicenseUpdateRequestDTO) {
        return this.doPut<ExportLicenseUpdateResponseDTO>('exportLicense/update', params);
    }

    getExportLicenseQueryResult(params: ExportLicenseQueryRequestDTO) {
        return this.doPut<ExportLicenseListDTO>('exportLicense/query', params);
    }

    getTraceableBOMUpper(params: TcBOMUpperRequestDTO) {
        return this.doPut<TcBOMUpperResponseDTO>('tc/getTraceableBOMUpper', params);
    }

    getAllLowerLevelPartList(params: SnBomLowerRequestDTO) {
        return this.doPut<SnBOMResponseListDTO>('tc/getSnBOMLower', params);
    }

    getExportLicenseData(params: ExportLicenseGetRequestDTO) {
        return this.doPut<ExportLicenseGetResponseDTO>('exportLicense/get', params);
    }

    getExportLicenseAuditTrailData(params: ExportLicenseGetRequestDTO) {
        return this.doPut<ExportLicenseAuditTrailListResponseDTO>('exportLicense/auditTrailList', params);
    }

    getAgentDetail(params: AgentsInfoRequestDTO) {
        return this.doPut<AgentInfoListResponseDTO>('interface/getAgentDetail', params);
    }

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.doPut<UpdateAgentStatusViewResponseDTO>('interface/saveAgentsInfo', params);
    }

    runOnceAgentBackgroundProcessSendEmail(params: AgentProcessRequestDTO) {
        return this.doPut<BaseDTO>('interface/processAgent', params);
    }

    changeAgentStatus(params: ChangeAgentStatusRequestDTO) {
        return this.doPut<BaseDTO>('interface/changeAgentStatus', params);
    }

    getAgentServers() {
        return this.doPut<AgentServersResponseDTO>('interface/getAgentServers');
    }

    queryViewAllocations(params: QueryRequestDTO) {
        return this.doPut<ViewAllocationQueryResponseDTO>('im/getViewAllocationQueryList', params);
    }

    massUpdateViewAllocationList(params: MaterialExpirSupOverrideRequestDTO) {
        return this.doPut<ViewAllocationQueryResponseDTO>('im/massUpdateViewAllocationList', params);
    }

    getModuleSetupData(params) {
        return this.doPut<TcmPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForAC(params) {
        return this.doPut<AccessControlModuleResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForAPQ(params) {
        return this.doPut<ApqPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForAM(params) {
        return this.doPut<AmPwadminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForCM(params) {
        return this.doPut<CmPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForCH(params) {
        return this.doPut<ChPwadminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForCA(params) {
        return this.doPut<caPwAdminResponseDTO>('getmodulesetupdata', params);
    }


    getModuleSetupDataForDM(params) {
        return this.doPut<dmPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataFor(params) {
        return this.doPut<dmPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForFME(params) {
        return this.doPut<FmePwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForGT(params) {
        return this.doPut<GtPwadminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForIP(params) {
        return this.doPut<IpPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForMD(params) {
        return this.doPut<MdPwadminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForNC(params) {
        return this.doPut<ncPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForRSK(params) {
        return this.doPut<RskPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForSN(params) {
        return this.doPut<SnPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getLoginIdDetailList(params: LoginIdDetailListDTO) {
        return this.doPut<FindFormLoginIdResponseDTO>('find/getLoginIdDetailList', params);
    }

    riPartGrpToCommonCritSaveOrUpdate(params: RiPartGrpToCritSaveOrUpdateRequestDTO) {
        return this.doPut<RiPartGrpToCommonCritListResponseDTO>('ri/riPartGrpToCommonCritSaveOrUpdate', params);
    }
    getRiPartGrpToCommonCritRelList(params: RiPartGrpToCommonCritListRequestDTO) {
        return this.doPut<RiPartGrpToCommonCritListResponseDTO>('ri/getRiPartGrpToCommonCritRelList', params);
    }
    listAssetRepair(params: AssetRepairRequestDTO) {
        return this.doPut<AssetRepairResponseListDTO>("gt/getToolRepair", params);
    }

    // Conditional Format
    getConditionalFormatList(params: ConditionalFormatListRequestDTO) {
        return this.doPut<ConditionalFormatListResultDTO>('condformat/getList', params);
    }

    deleteConditionalFormat(params: ConditionalFormatDeleteRequestDTO) {
        return this.doPut<ConditionalFormatListResultDTO>('condformat/delete', params);
    }

    saveConditionalFormat(params: ConditionalFormatSaveRequestDTO) {
        return this.doPut<ConditionalFormatListResultDTO>('condformat/save', params);
    }

    getConditionalFormatSetup(params: ConditionalFormatListRequestDTO) {
        return this.doPut<ConditionalFormatSetupResultDTO>('condformat/getSetup', params);
    }

    getSkillLevelListByPersonnelAndLoginId(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.doPut<SkillRelationRecordsListResponseDTO>('tm/getSkillLevelListByPersonnelAndLoginId', params);
    }

    updatePersonnelToSkillRealtionByPrompt(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.doPut<BaseDTO>('tm/updatePersonnelToSkillFromWhenChangingLoginId', params);
    }

    getTmPmHistoryList(params: TmPersonnelMasterAuditRequestDTO) {
        return this.doPut<TmPersonnelMasterAuditResponseDTO>("tm/getTmPersonnelMasterHistory", params);
    }

    queryPersonnelMaster(params: QueryRequestDTO) {
        return this.doPut<TmPersonnelMasterQueryListResponseDTO>('tm/queryPersonnelMaster', params);
    }

    saveOrUpdatePersonnelMaster(params: TmPersonnelMasterSaveUpdateDTO) {
        return this.doPut<TmPersonnelMasterSaveUpdateDTO>('tm/saveOrUpdatePersonnelMaster', params);
    }

    saveOrUpdatePersonnelJobCode(params: TmPersonnelJobListDTO) {
        return this.doPut<TmPersonnelJobListDTO>('tm/saveOrUpdatePersonnelJobCode', params);
    }

    getPersonnelMasterList(params: TmPersonnelMasterQueryListRequestDTO) {
        return this.doPut<TmPersonnelMasterQueryListResponseDTO>('tm/getTmPersonnelMasterQueryList', params);
    }

    getViewTransactionQueryList(params: QueryRequestDTO) {
        return this.doPut<ViewTransactionQueryResponseDTO>('tcm/getViewTransactionQueryList', params);
    }

    getMaterialExpirViewOverrideList(params: MaterialExpirSupOverrideRequestDTO) {
        return this.doPut<MaterialExpirSupOverrideResponseListDTO>('tcm/getMaterialExpirSupOverrideList', params);
    }
    riClauseToCommonCritSaveOrUpdate(params: RiClauseToCritSaveOrUpdateRequestDTO) {
        return this.doPut<GetRiClauseToCommonCritListResponseDTO>('ri/riClauseToCommonCritSaveOrUpdate', params);
    }

    getRiClauseToCommonCritRelList(params: GetRiClauseToCommonCritListRequestDTO) {
        return this.doPut<GetRiClauseToCommonCritListResponseDTO>('ri/getRiClauseToCommonCritRelList', params);
    }

    riCommodityToCommonCritSaveOrUpdate(params: RiCommodityToCritSaveOrUpdateRequestDTO) {
        return this.doPut<GetRiCommodityToCommonCritListResponseDTO>('ri/riCommodityToCommonCritSaveOrUpdate', params);
    }

    getRiCommodityToCommonCritRelList(params: GetRiCommodityToCommonCritListRequestDTO) {
        return this.doPut<GetRiCommodityToCommonCritListResponseDTO>('ri/getRiCommodityToCommonCritRelList', params);
    }

    getCommCritDescriptionListsData() {
        return this.doPut<CriteriaDetailDropDownInfoResponseDTO>('ri/getCommonCritDetailDropDownInfo');
    }

    getAqlSampleList(params: GetAQLListRequestDTO) {
        return this.doPut<GetAQLListResponseDTO>('getAqlSampleList', params);
    }

    getRiSpecificCriteriaHistory(params: RiSpecificCriteriaHistoryRequestDTO) {
        return this.doPut<RiSpecCriteriaListResponseDTO>('ri/getRiSpecificCriteriaHistory', params);
    }

    getRiSetup(params: BusinessUnitOnlyRequestDTO) {
        return this.doPut<RiSetupResponseDTO>('ri/getRiSetup', params);
    }

    getRiDefaultCriteria(params: GetDefaultCritRequestDTO) {
        return this.doPut<RiGetDefaultCritResponseDTO>('ri/getDefaultCriteria', params);
    }

    updateRiDefaultCriteriaRecord(params: RiUpdateDefaultCritRequestDTO) {
        return this.doPut<RiGetDefaultCritResponseDTO>('ri/updateRiDefaultCriteria', params);
    }


    getFactoryDispCommentsData(params: FactoryListRequestDTO) {
        return this.doPut<FactoryDispositionCommentDataResponseDTO>('ncGeneral/getFactoryDispCommentsData', params);
    }

    deleteFactoryToDispositionComment(params: FactoryDispCommentlRelDeleteRequestDTO) {
        return this.doPut<FactoryDispositionCommentDataResponseDTO>('ncGeneral/deleteFactoryToDispositionComment', params);
    }

    saveFactoryToDispComment(params: FactoryDispositionCommentRelSaveRequestDTO) {
        return this.doPut<FactoryDispositionCommentDataResponseDTO>('ncGeneral/saveFactoryToDispComment', params);
    }

    //Ip Type Setup Start

    saveIpdateDeleteIpType(params: IpTypeSaveDeleteRequestDTO) {
        return this.doPut<IpTypeSaveDeleteRequestDTO>('ip/saveIpdateDeleteIpType', params);
    }

    getIpTypeHistoryList(params: IpTypeBaseRequestDTO) {
        return this.doPut<InspectTypeListResponseDTO>('ip/getIpTypeHistoryList', params);
    }


    getIPTypeList() {
        return this.doPut<InspectTypeListResponseDTO>('IPTypeList');
    }

    //Ip Type Setup Start End


    getOperationStatusList(params: OperationStatusListRequestDTO) {
        return this.doPut<OperationStatusListResponseDTO>('cm/getOperationStatusList', params);
    }

    getTmSkillLevelQueryResult(params: InspSkillLevelQueryRequestDTO) {
        return this.doPut<InspectionSkillLevelResponseDTO>('tm/getTmSkillLevelQueryResult', params);
    }

    saveUpdateDeleteSkillLevelRecord(params: TmSkillLevelSaveUpdateDeleteRequestDTO) {
        return this.doPut<TmSkillLevelSaveUpdateDeleteRequestDTO>('tm/saveUpdateDeleteTmSkillLevel', params);
    }

    getSkillLevelHistoryList(params: FindFormSkillLevelRequestDTO) {
        return this.doPut<SkillLevelHistoryResponseDTO>('tm/getSkillLevelHistoryList', params);
    }

    getSkillTrainingGridData(params: FindFormSkillLevelRequestDTO) {
        return this.doPut<GetSkillTrainingGridDataResponseDTO>('tm/getSkillTrainingGridData', params);
    }

    tcmWarningOverdueFreezerOrCoolerCalibrations(params: GtToolNumRequestDTO) {
        return this.doPut<ValidateResponseDTO>('tcm/warningOverdueFreezerOrCoolerCalibrations', params);
    }

    saveTcmTransactionInRecord(params: SaveTcmTransactionInRecordRequestDTO) {
        return this.doPut<TcmTransactionSnListResponseDTO>("tcm/saveTcmTransactionInRecord", params);
    }

    validateStockRoomLocation(params: StockRoomValidationRequestDTO) {
        return this.doPut<BaseDTO>('tcm/validateStockRoomLocation', params);
    }

    getInventoryRecordForTransactionIn(params: GetInventoryRecordListForTransactionRequestDTO) {
        return this.doPut<GetInventoryRecordListForTransactionResponseDTO>("tcm/getInventoryRecordForTransactionIn", params);
    }

    splitInventoryItemTransactionIn(params: SplitInventoryItemTransactionInRequestDTO) {
        return this.doPut<GetInventoryRecordForTransactionOutResponseDTO>("tcm/splitInventoryItemTransactionIn", params);
    }

    getAssetToStockRoomLocationRelList(params: GtAssetToStockRoomDTO) {
        return this.doPut<GtAssetToStockRoomSaveUpdateDeleteRequestDTO>('gt/getGtRoomLocationRelList', params);
    }


    getOperationCodeQueryResult(params: OperationCodeQueryRequestDTO) {
        return this.doPut<OperationCodeQueryResponseDTO>('getOperationCodeQueryResult', params);
    }

    saveOrUpdateOperationToCommonCriteria(params: OperationToCommonCriteriaRequestDTO) {
        return this.doPut<BaseDTO>('createOrUpdateOperationToCommonCriteria', params);
    }

    saveMultipleOperationToCommonCriteria(params: OperationToCommonCriteriaListRequestDTO) {
        return this.doPut<BaseDTO>('insertMultipleOperationToCommonCriteria', params);
    }

    getOperationToCommonCriteriaList(params: OperationCodeRequestDTO) {
        return this.doPut<OperationCodeToCommonCriteriaResponseListDTO>('getOperationToCommonCriteriaList', params);
    }

    deleteOperationToCommonCriteria(params: OperationToCommonCriteriaRequestDTO) {
        return this.doPut<BaseDTO>('deleteOperationToCommonCriteria', params);
    }


    getPopupCodeSetupData(params: BaseRequestDTO) {
        return this.doPut<PopupSetupResponseDTO>('cm/getPopupCodeSetupData', params);
    }

    savePopupCodeSetupData(params: PopupSetupDataSaveRequestDTO) {
        return this.doPut<PopupSetupResponseDTO>("cm/savePopupCodeSetupData", params);
    }

    deleteMotd(params: SaveMotdDTO) {
        return this.doPut<SaveMotdDTO>("deleteMotd", params);
    }

    getMotdQueryResult(params: MotdQueryRequestDTO) {
        return this.doPut<MotdQueryResponseDTO>("getMotdQueryResult", params);
    }

    //PwAdmins
    getIPPwAdmin() {
        return this.doPut<IpPwAdminResponseDTO>('ip/pwAdmin');
    }

    getAMPwadmin() {
        return this.doPut<AmPwadminDTO>('audit/getAmPwadmin');
    }

    getChPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<ChPwadminResponseDTO>('ch/pwAdmin', params);
    }

    getSFEPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<sfePwAdminResponseDTO>('sf/pwAdmin', params);
    }

    getRiPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<RiPwadminResponseDTO>('ri/pwAdmin', params);
    }

    getApqPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<ApqPwAdminResponseDTO>('apq/pwAdmin', params);
    }

    getSpcPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<SpcPwAdminResponseDTO>('spc/pwAdmin', params);
    }

    getSrPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<SrPwAdminResponseDTO>('sm/pwAdmin', params);
    }

    getRskPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<RskPwAdminResponseDTO>('rsk/pwAdmin', params);
    }

    //////////// End of PwAdmins

    saveOrUpdateMotd(params: SaveMotdDTO) {
        return this.doPut<SaveMotdDTO>("saveOrUpdateMotd", params);
    }

    getMotdLastRead(params: MotdLastReadRequestDTO) {
        return this.doPut<MotdLastReadResponseDTO>('getMotdLastRead', params);
    }

    getAllGtPwadminList(params: GtAllPwadminReqDTO) {
        return this.doPut<GtAllPwadminRespDTO>('getAllGtPwadminList', params);
    }

    patchTcmWorkOrderRelationList(params: TCMWOPatchRelationsRequestDTO) {
        return this.doPut<TCMWOPatchRelationsResponseDTO>('tcm/proc/woRelation/patchRelations', params);
    }
    getGSerialAssignHistList(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return this.doPut<GetTraceStatusInternCustSnRelHistResponseDTO>('sn/getGSerialAssignHistList', params);
    }
    updateInternalCustSerialNumRel(params: InternalCustSerialNumRelUpdateRequestDTO) {
        return this.doPut<InternalCustSerialNumRelUpdateResponseDTO>('sn/updateInternalCustSerialNumRel', params);
    }

    getInternalCustSerialNumRelQueryResultList(params: InternalCustSerialNumRelQueryRequestDTO) {
        return this.doPut<InternalCustSerialNumRelQueryResultListResponseDTO>('sn/getInternalCustSerialNumRelQueryResultList', params);
    }

    saveOrUpdateIpSkipLot(params: IpSkipLotSaveUpdateRequestResponseDTO) {
        return this.doPut<IpSkipLotSaveUpdateRequestResponseDTO>('ip/saveOrUpdateIpSkipLot', params);
    }

    getIpGlobalSetupParam(params: BaseRequestDTO) {
        return this.doPut<IPSetupResponseDTO>('ipsetup/getIpSetup', params);
    }

    getIpSkipLotList(params: IpSkipLotListRequestDTO) {
        return this.doPut<IpSkipLotListResponseDTO>('ip/getIpSkipLotList', params);
    }

    getIpSkipLotAuditTrail(params: IpSkipLotAuditTrailRequestDTO) {
        return this.doPut<IpSkipLotAuditTrailResponseDTO>('ip/getIpSkipLotAuditTrail', params);
    }

    checkForPrintableWOTravelerReports(params: WorkOrderQueryRequestDTO) {
        return this.doPut<WorkOrderTravellerValidationResponseDTO>("checkForPrintableWorkOrderTravelerReports", params).pipe(map(response => response.body));
    }

    getFullSampleMethodListForCodeMaintenance(params: SampleMethodListRequestDTO) {
        return this.doPut<SampleMethodListResponseDTO>('cm/getFullSampleMethodList', params);
    }

    getSampleMethodToSampleSizeList(params: GetSampleMethodToSampleSizeListRequestDTO) {
        return this.doPut<GetSampleMethodToSampleSizeListResponseDTO>('cm/getSampleMethodToSampleSizeList', params);
    }

    sampleMethodToSampleSizeSaveOrUpdate(params: SampleMethodToSampleSizeSaveOrUpdateRequestDTO) {
        return this.doPut<GetSampleMethodToSampleSizeListResponseDTO>('cm/sampleMethodToSampleSizeSaveOrUpdate', params);
    }

    getPartGroupToCommonCriteriaList(params: PartGroupToCommonCriteriaRequestDTO) {
        return this.doPut<PartGroupToCommonCriteriaListResponseDTO>('getPartGroupToCommonCriteriaList', params);
    }
    getPartGroupToCommonCriteria(params: PartGroupToCommonCriteriaRequestDTO) {
        return this.doPut<PartGroupToCommonCriteriaResponseDTO>('getPartGroupToCommonCriteria', params);
    }
    saveOrUpdatePartGroupToCommonCriteria(params: PartGroupToCommonCriteriaRequestDTO) {
        return this.doPut<BaseDTO>('createOrUpdatePartGroupToCommonCriteria', params);
    }
    saveMultiplePartGroupToCommonCriteria(params: PartGroupToCommonCriteriaListRequestDTO) {
        return this.doPut<BaseDTO>('insertMultiplePartGroupToCommonCriteria', params);
    }

    deletePartGroupToCommonCriteria(params: PartGroupToCommonCriteriaRequestDTO) {
        return this.doPut<BaseDTO>('deletePartGroupToCommonCriteria', params);
    }

    getSiPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<SiPwAdminResponseDTO>('si/pwAdmin', params);
    }

    saveUpdateDeleteRiMasterRecord(params: RiMasterSaveUpdateDeleteRequestDTO) {
        return this.doPut<RiMasterSaveUpdateDeleteRequestDTO>("ri/saveUpdateDeleteRiMasterRecord", params);
    }

    getRiMasterRelationQueryResult(params: RiMasterQueryRequestDTO) {
        return this.doPut<RiMasterQueryResultDTO>("ri/riMasterRelationQuery", params);
    }

    riMasterMassUpdate(params: RiMasterMassUpdateRequestDTO) {
        return this.doPut<RiMasterMassUpdateRequestDTO>("ri/riMasterMassUpdate", params);
    }

    getRiSkipLotHistoryList(params: RiFirstRcptSkipLotSampleListRequestDTO) {
        return this.doPut<RiSkipLotHistoryListResponseDTO>("ri/getRiSkipLotHistoryList", params);
    }

    getRiFirstReceiptHistoryList(params: RiFirstRcptSkipLotSampleListRequestDTO) {
        return this.doPut<RiFirstReceiptHistoryListResponseDTO>("ri/getRiFirstReceiptHistoryList", params);
    }

    getRiSampleLevelListForRiMaster(params: RiSampleLevelListRequestDTO) {
        return this.doPut<RiSampleLevelListResponseDTO>("ri/getRiSampleLevelListForRiMaster", params);
    }

    getAutoLevelsList() {
        return this.doPut<GetGAutoLevelListResponseDTO>('getAutoLevelsList');
    }

    saveUpdateRiSampleLevelList(params: RiSampleLevelSaveUpdateRequestDTO) {
        return this.doPut<RiSampleLevelSaveUpdateRequestDTO>("ri/saveUpdateRiSampleLevelList", params);
    }

    getRiSampleLevelHistoryList(params: RiFirstRcptSkipLotSampleListRequestDTO) {
        return this.doPut<RiSampleLevelListResponseDTO>("ri/getRiSampleLevelHistoryList", params);
    }

    getProgramToLoginRelList(params: GtProgramToLoginRequestDTO) {
        return this.doPut<GtProgramToLoginResponseListDTO>('cm/getProgramToLogin', params);
    }

    saveUpdateProgramToLoginRelList(params: GtProgramToLoginRequestListDTO) {
        return this.doPut<GtProgramToLoginResponseListDTO>('cm/saveorUpdateProgramToLoginRelation', params);
    }

    deleteGtProgramToLoginRel(params: GtProgramToLoginRequestDTO) {
        return this.doPut<ResultDTO>('cm/deleteGtProgramToLoginRel', params);
    }

    getTraceableBOMAuditList(params: TcBOMRequestDTO) {
        return this.doPut<TcBOMUpperResponseDTO>('tc/getTraceableBOMAuditList', params);
    }

    getTraceableBOM(params: TcBOMRequestDTO) {
        return this.doPut<TcBOMResponseDTO>('tc/getTraceableBOM', params);
    }

    updateTraceableBOM(params: TcBOMUpdateRequestDTO) {
        return this.doPut<TcBOMResponseDTO>('tc/updateTraceableBOM', params);
    }

    getTraceableBOMUpperList(params: TcBOMUpperQueryRequestDTO) {
        return this.doPut<TcBOMUpperResponseDTO>('tc/getTraceableBOMUpperList', params);
    }

    getIPMasterRelationQueryResult(params: IpMasterRelationQueryDTO) {
        return this.doPut<IpMasterRelationQueryResultDTO>('ip/ipMasterRelationQuery', params);
    }

    deleteOrReactiveIpMasterRecord(params: IpSampLevelSaveUpdateRequestDTO) {
        return this.doPut<IpSampLevelSaveUpdateRequestDTO>('ip/deleteOrReactiveIpMasterRecord', params);
    }

    getIpSampleLevelHistoryList(params: IpSampLevelQueryRequestDTO) {
        return this.doPut<IpSampleLevelListResponseDTO>('ip/getIpSampleLevelHistoryList', params);
    }

    saveUpdateIpSampleLevelList(params: IpSampLevelSaveUpdateRequestDTO) {
        return this.doPut<IpSampLevelSaveUpdateRequestDTO>('ip/saveUpdateIpSampleLevelList', params);
    }

    getIpSampleLevelListForIpMaster(params: IpSampLevelQueryRequestDTO) {
        return this.doPut<IpSampLevelQueryResponseDTO>('ip/ipSampLevelQuery', params);
    }

    updateTmSetup(params: TmSetupUpdateRequestDTO) {
        return this.doPut<TmSetupUpdateRequestDTO>('cm/updateTmSetup', params);
    }

    getTmParametersList(params: TmParametersListRequestDTO) {
        return this.doPut<TmParametersListResponseDTO>('cm/tmParametersList', params);
    }

    saveOrUpdateSrLetterDistribution(params: SaveOrUpdateSrLetterDistributionRequestDTO) {
        return this.doPut<SaveOrUpdateSrLetterDistributionResponseDTO>('SupplierPerformance/saveOrUpdateLetterDistribution', params);
    }

    getSrLetterDistributionList(params: SrLetterDistributionListRequestDTO) {
        return this.doPut<SrLetterDistributionListResponseDTO>('SupplierPerformance/getSrLetterDistributionList', params);
    }

    sendPerformanceReport(params: SupplierLetterDistributionRequestDTO) {
        return this.doPut<BaseDTO>('SupplierPerformance/sendReport', params);
    }

    getSupplierAddressForReport(params: SupplierLetterDistributionRequestDTO) {
        return this.doPut<SupplierAddressResponseDTO>('SupplierPerformance/getSupplierAddressForReport', params);
    }

    getImSetupRevisionList(params: BaseRequestDTO) {
        return this.doPut<ImSetupListResponseDTO>('tcm/getImSetupRevisionList', params);
    }

    saveImSetup(params: SaveImSetupRequestDTO) {
        return this.doPut<SaveImSetupRequestDTO>('tcm/saveImSetup', params);
    }

    getExcludedLocationCodeList(params: TcmExcludedLocationCodeRequestDTO) {
        return this.doPut<TcmExcludedLocationCodeResponseDTO>('tcm/getExcludedLocationCodeList', params);
    }

    saveSpcSetup(params: SpcSetupSaveRequestDTO) {
        return this.doPut<SpcSetupSaveResponseDTO>('spc/saveSpcSetup', params);
    }

    listSpcSetups(params: SpcSetupListRequestDTO) {
        return this.doPut<SpcSetupListResponseDTO>('spc/listSpcSetups', params);
    }

    saveOrUpdateInventory(params: TCMInventorySaveOrUpdateRequestDTO) {
        return this.doPut<TCMInventorySaveOrUpdateResponseDTO>('tcm/saveOrUpdateInventory', params);
    }

    getInvAndInInventoryStatuses(params: BaseRequestDTO) {
        return this.doPut<InvAndInStatusResponseDTO>("tcm/getInvAndInInventoryStatuses", params);
    }

    requalifyInventory(params: TcmRequalificationRequestDTO) {
        return this.doPut<TcmReQualificationResponseDTO>('tcm/requalification', params);
    }

    deleteOrReactivateInventory(params: TCMInventoryDeleteOrReactivateRequestDTO) {
        return this.doPut<BaseDTO>('tcm/deleteOrReactivateInventory', params);
    }

    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.doPut<RIIdentificationRecordDTO>("ri/getRiIdentRecord", params);
    }

    getTcmInventoryList(params: QueryRequestDTO) {
        return this.doPut<TCMInventoryListResponseDTO>('tcm/queryTcmInventoryList', params);
    }

    getMaxContainerVal(params: TCMInventoryFindFormQueryRequestDTO) {
        return this.doPut<TCMInventoryGetMaxContainerDTO>('tcm/getMaxContainerVal', params);
    }

    getModuleSetupDataForTCM(params: ModuleSetupRequestDTO) {
        return this.doPut<TcmPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    massUpdateInventoryList(params: TCMInventoryMassUpdateRequestDTO) {
        return this.doPut<TCMInventoryMassUpdateResponseDTO>('tcm/massUpdateInventoryList', params);
    }

    getAdditionalPartData(params: TCMInventoryPartDataDTO) {
        return this.doPut<TCMInventoryPartResponseDTO>('tcm/getAdditionalPartData', params);
    }

    validatePoData(params: TCMInventoryPoValidationDTO) {
        return this.doPut<TCMInventoryValidatePoResponseDTO>('tcm/validatePoData', params);
    }

    toolNumLookUp(params: ToolNumLookUpRequestDTO) {
        return this.doPut<ValidateResponseDTO>('tcm/validateToolNum', params);
    }

    getDataSegmentExportListing(params: QueryRequestDTO) {
        return this.doPut<DataSegmentExportListResponseDTO>('sf/getDataSegmentExportListing', params);
    }

    getChTypeHistory(params: ChTypeListRequestDTO) {
        return this.doPut<ChTypeListResponseDTO>('ch/getChTypeHistory', params);
    }

    saveUpdateChType(params: ChTypeSaveUpdateRequestDTO) {
        return this.doPut<ChTypeSaveUpdateResponseDTO>('ch/saveUpdateChType', params);
    }

    deleteChType(params: ChTypeSaveUpdateRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChType', params);
    }

    saveUpdateAssetRepair(params: AssetRepairRequestDTO) {
        return this.doPut<AssetRepairResponseListDTO>("gt/saveOrUpdateToolRepair", params);
    }

    getCmTypesToCreate(params: BaseRequestDTO) {
        return this.doPut<CmTypeListResponseDTO>('cm/getCmTypesToCreate', params);
    }

    deleteCm(params: CmDeleteRequestDTO) {
        return this.doPut<BaseDTO>('cm/delete', params);
    }

    getCmData(params: ChangeManagementRequestDTO) {
        return this.doPut<ChangeManagementResponseDTO>('cm/getCmData', params);
    }

    getCmAuxiliaryData(params: BaseRequestDTO) {
        return this.doPut<CmAuxiliaryDataResponseDTO>('cm/getCmAuxiliaryData', params);
    }

    getSavedCustomElementData(params: GenericCustomDataGetRequestDTO) {
        return this.doPut<GenericCustomDataGetResponseDTO>('generic/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForCm(params: CustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('cm/dataCapture/saveData', params);
    }

    reassignCmRecord(params: ReassignCmRequestDTO) {
        return this.doPut<CmCreateOrUpdateResponseDTO>('cm/reassignCmRecord', params);
    }

    queryCmList(params: QueryRequestDTO) {
        return this.doPut<CmListResponseDTO>('cm/queryCmList', params);
    }

    saveOrUpdateCmRecord(params: CmCreateOrUpdateRequestDTO) {
        return this.doPut<CmCreateOrUpdateResponseDTO>("cm/createOrUpdate", params);
    }

    processToNextCMStatus(params: CmProcessStatusRequestDTO) {
        return this.doPut<CmCreateOrUpdateResponseDTO>("cm/processToNextStatus", params);
    }

    getCmTypeToRptTypeRelList(params: BaseReportDTO) {
        return this.doPut<CmTypeToRptTypeRelListResponseDTO>('cm/getCmTypeToRptTypeRelList', params);
    }

    getGtType(params: GtTypeGetRequestDTO) {
        return this.doPut<GtTypeRespDTO>('gt/getGtType', params);
    }

    getCaLinkedDocumentList(params: CaLinkedDocumentListRequestDTO) {
        return this.doPut<CaLinkedDocumentListResponseDTO>('linkedDocument/getCaLinkedDocumentList', params);
    }

    getLocationCodeList(params: LocationCodeRequestDTO) {
        return this.doPut<LocationCodeResponseListDTO>('find/getLocationCodesBasedOnModule', params);
    }

    getCaFactoryCodes(params: CaFactoryCodeRequestDTO) {
        return this.doPut<CaFactoryCodeResponseDTO>('ca/factoryCodeList', params);
    }

    getCaAssociatedPartNumbersList(params: CaAssociatedPartsListRequestDTO) {
        return this.doPut<CaAssociatedPartsListResponseDTO>('ca/getCaAssociatedPartNumbersList', params);
    }

    saveCaAssociatedPartNumber(params: CaAssociatedPartsRequestDTO) {
        return this.doPut<CaAssociatedPartsResponseDTO>('ca/saveCaAssociatedPartNumber', params);
    }

    deleteCaAssociatedPartNumber(params: CaAssociatedPartsRequestDTO) {
        return this.doPut<BaseDTO>('ca/deleteCaAssociatedPartNumber', params);
    }
    listAssetInventory(params: AssetInventoryRequestDTO) {
        return this.doPut<AssetInventoryResponseDTO>("gt/getInventory", params);
    }

    deleteReactiveGtMaster(params: GtMasterDeleteReactivetDTO) {
        return this.doPut<GtMasterDeleteReactivetDTO>("gt/deleteReactiveGtMaster", params);
    }

    saveUpdateAssetinventory(params: AssetInventoryUpdateRequestDTO) {
        return this.doPut<AssetInventoryResponseDTO>("gt/saveOrUpdateInventory", params);
    }

    saveOrUpdateLoginId(params: SaveLoginIdRequestDTO) {
        return this.doPut<SaveLoginIdResponseDTO>('saveorupdateloginid', params);
    }

    getLoginIdQueryResult(params: LoginIdQueryRequestDTO) {
        return this.doPut<LoginIdQueryResponseDTO>('getloginidqueryresult', params);
    }
    getLoginIdListQueryResult(params: LoginIdQueryRequestDTO) {
        return this.doPut<LoginIdQueryResponseDTO>('getloginiListdqueryresult', params);
    }

    getAcPwAdmin(params: pwAdminRequestDTO) {
        return this.doPut<AcPwadminResponseDTO>('ac/pwAdmin', params);
    }

    getLoginIdData(params: LoginIdRequestDTO) {
        return this.doPut<LoginIdResponseDTO>('getloginiddata', params);
    }

    getSecurityGroupListDataForLoginId(params: LoginIdSecurityGroupListRequestDTO) {
        return this.doPut<LoginIdSecurityGroupListResponseDTO>('getLoginIdSecurityGroupListData', params);
    }

    getAdhocAttachment(params: AttachmentRequestDTO) {
        return this.doPut<AttachmentResponseDTO>('getAttachment', params, true);
    }

    validatePersonnelId(params: PersonnelIdFindFormRequestDTO) {
        return this.doPut<PersonnelIdRecordResponseDTO>('validate/personnelId', params);
    }

    massUpdateAcIdBum(params: LoginIdMassUpdateRequestDTO) {
        return this.doPut<BaseDTO>("massUpdateAcIdBum", params);
    }

    clearFailedLoginCount(params: LoginIdRequestDTO) {
        return this.doPut<SuccessDTO>("clearfailedlogincount", params);
    }

    getLoginIdCountryCodeAuditTrail(params: LoginIdRequestDTO) {
        return this.doPut<AcIdCountryCodeRelAuditResponseDTO>("getloginidcountrycodeaudittrail", params);
    }

    getLoginIdAuditTrail(params: LoginIdRequestDTO) {
        return this.doPut<AcIdsAuditResponseDTO>("getloginidaudittrail", params);
    }

    getLoginIdAssociationAuditTrail(params: LoginIdRequestDTO) {
        return this.doPut<AcIdAssociationAuditResponseDTO>('getloginidassociationaudittrail', params);
    }

    getAllBusinessUnits(params: LoginIdRequestDTO) {
        return this.doPut<AllBusinessUnitResponseDTO>("getAllBusinessUnits", params);
    }

    getCurrentBusinessUnitAuditTrail(params: LoginIdRequestDTO) {
        return this.doPut<AcIdsBumAuditResponseDTO>("getcurrentbusinessunitaudittrail", params);
    }

    // Supplier Access
    getLoginIdSupplierAccess(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdSupplierAccessResponseDTO>('getLoginIdSupplierAccess', params);
    }

    getLoginIdSupplierAccessAuditTrail(params: LoginIdSupplierAccessHistoryRequestDTO) {
        return this.doPut<LoginIdSupplierAccessHistoryResponseDTO>('getLoginIdSupplierAccessAuditTrail', params);
    }

    getLoginIdSupplierAccessAllBusinessUnits(params: LoginIdSupplierAccessAllBusinessUnitsRequestDTO) {
        return this.doPut<LoginIdSupplierAccessAllBusinessUnitsResponseDTO>('getLoginIdSupplierAccessAllBusinessUnits', params);
    }

    addLoginIdSupplierAccess(params: SaveOrUpdateLoginIdSupplierAccessRequestDTO) {
        return this.doPut<SaveOrUpdateLoginIdSupplierAccessResponseDTO>('saveOrUpdateLoginIdSupplierAccess', params);
    }

    deleteLoginIdSupplierAccess(params: DeleteLoginIdSupplierAccessRequestDTO) {
        return this.doPut<DeleteLoginIdSupplierAccessResponseDTO>('deleteLoginIdSupplierAccess', params);
    }

    setDefaultLoginIdSupplierAccess(params: SetDefaultLoginIdSupplierAccessRequestDTO) {
        return this.doPut<BaseDTO>('setDefaultLoginIdSupplierAccess', params);
    }

    getLoginIdProjectAccess(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdProjectAccessResponseDTO>('getLoginIdProjectAccess', params);
    }

    getLoginIdProjectAccessAuditTrail(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdProjectAccessHistoryResponseDTO>('getLoginIdProjectAccessAuditTrail', params);
    }

    getLoginIdProjectAccessAllBusinessUnits(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdProjectAccessAllBusinessUnitsResponseDTO>('getLoginIdProjectAccessAllBusinessUnits', params);
    }

    addLoginIdProjectAccess(params: LoginIdProjectAccessSaveRequestDTO) {
        return this.doPut<SaveOrUpdateLoginIdSupplierAccessResponseDTO>('saveOrUpdateLoginIdProjectAccess', params);
    }

    deleteLoginIdProjectAccess(params: DeleteLoginIdProjectAccessRequestDTO) {
        return this.doPut<DeleteLoginIdSupplierAccessResponseDTO>('deleteLoginIdProjectAccess', params);
    }

    getLoginIdProgramCodeAccess(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdProgramCodeAccessResponseDTO>('getLoginIdProgramCodeAccess', params);
    }

    getLoginIdProgramCodeAccessAuditTrail(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdProgramCodeAccessHistoryResponseDTO>('getLoginIdProgramCodeAccessAuditTrail', params);
    }

    getLoginIdProgramCodeAccessAllBusinessUnits(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO>('getLoginIdProgramCodeAccessAllBusinessUnits', params);
    }

    saveOrUpdateLoginIdProgramCodeAccess(params: LoginIdProgramCodeAccessSaveRequestDTO) {
        return this.doPut<BaseDTO>('saveOrUpdateLoginIdProgramCodeAccess', params);
    }

    getAllBusinessUnitsDataForSecurityGroup(params: SecurityGroupAllBusinessUnitsRequestDTO) {
        return this.doPut<SecurityGroupAllBusinessUnitResponseDTO>('getLoginIdSecurityGroupListAllBusinessUnitsData', params);
    }

    getAuditTrailDataForSecurityGroup(params: LoginIdSecurityGroupListRequestDTO) {
        return this.doPut<SecurityGroupAuditTrailResponseDTO>('getLoginIdSecurityGroupListAuditTrailData', params);
    }

    saveLoginIdSecurityGroupListData(params: SaveLoginIdSecurityGroupRequest) {
        return this.doPut<SaveLoginIdSecurityGroupListResponseDTO>('saveLoginIdSecurityGroupListData', params);
    }

    getLoginIdExportLicenseList(params: BaseLoginIdRequestDTO) {
        return this.doPut<LoginIdExportLicenseResponseDTO>('getLoginIdExportLicenseList', params);
    }

    activateOrDeleteLoginId(params: DeleteLoginIdRequestDTO) {
        return this.doPut<LoginIdResponseDTO>("activateOrDeleteLoginId", params);
    }
    getGtToolUse(params: GtToolUseRequestDTO) {
        return this.doPut<GtToolUseResponsetDTO>('gt/getGtToolUse', params);
    }

    saveGtIssuedToUpdate(params: GtIssuedToUpdateRequestDTO) {
        return this.doPut<GtIssuedToUpdateResponseDTO>('gt/saveGtIssuedToUpdate', params);
    }

    validatePassword(params: ValidatePasswordRequestDTO) {
        return this.doPut<ValidatePasswordResponseDTO>('validatePassword', params);
    }

    getDmTypeDocumentList(params: DmTypeListRequestDTO) {
        return this.doPut<DMTypeRespListResponseDTO>("dm/getDmTypeDocumentList", params);
    }

    getDmTypeHistoryList(params: DmTypeHistoryRequestDTO) {
        return this.doPut<DmTypeHistoryResponseDTO>("dm/getDmTypeHistoryList", params);
    }

    saveOrUpdateDmType(params: DmTypePageHeaderRequestDTO) {
        return this.doPut<DmTypeResponseDTO>("dm/saveOrUpdateDmType", params);
    }

    deleteDmType(params: DmTypeDeleteRequestDTO) {
        return this.doPut<ResultDTO>("dm/deleteDmType", params);
    }

    getDmProcessHeaderList(params: BusinessUnitOnlyRequestDTO) {
        return this.doPut<StringListResponseDTO>('dm/getDmProcessHeaderList', params);
    }

    deleteDmHeaderPage(params: DmProcessReport) {
        return this.doPut<ResultDTO>('dm/deleteDmProcessReport', params);
    }

    saveUpdateDmHeaderPage(params: DmProcessReportRequestDTO) {
        return this.doPut<DmProcessReportResponseDTO>('dm/saveOrUpdateDmProcessReport', params);
    }

    getDmProcessReportList(params: DmProcessReportRequestDTO) {
        return this.doPut<DmProcessReportResponseDTO>('dm/getDmProcessReportList', params);
    }

    saveOrUpdateDmTypeToApprovals(params: DmTypeToAprovalsRequestDTO) {
        return this.doPut<ResultDTO>("dm/saveOrUpdateDmTypeToApprovals", params);
    }

    getDmTypeToAprovalsList(params: DmTypeRequestDTO) {
        return this.doPut<DmTypeToAprovalsResponseDTO>("dm/getDmTypeToAprovalsList", params);
    }

    saveOrUpdateDmTypeToCatRel(params: DmTypeToCatRelRequestDTO) {
        return this.doPut<ResultDTO>("dm/saveOrUpdateDmTypeToCatRel", params);
    }

    deleteDmTypeToCatRel(params: DmTypeToCatRel) {
        return this.doPut<ResultDTO>("dm/deleteDmTypeToCatRel", params);
    }

    getDmTypeToCatRelList(params: DmTypeRequestDTO) {
        return this.doPut<DmTypeToCategoryRelRequestDTO[]>("dm/getDmTypeToCatRelList", params);
    }

    deleteDmTypeToApprovals(params: DmTypeToAprovals) {
        return this.doPut<ResultDTO>("dm/deleteDmTypeToApprovals", params);
    }

    validateTcmWorkOrderRelationData(params: TCMWOValidateRequestDTO) {
        return this.doPut<TCMWOValidateResponseDTO>('tcm/proc/woRelation/validateRelation', params);
    }

    getTcmWorkOrderRelationList(params: TCMWORelationsRequestDTO) {
        return this.doPut<TCMWORelationsResponseDTO>('tcm/proc/woRelation/getRelationsList', params);
    }

    saveOrUpdateDmDocument(params: DmDocumentManagementRequestDTO) {
        return this.doPut<DmDcoumentManagementResponseDTO>("dm/saveOrUpdateDmDocument", params);
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs = 'P', businessUnit: string) {
        return this.uploadFileMultipart<DmCreateAttachmentWithoutContentDTO>('dm/uploadDmDocument', file, { documentStoredAs, businessUnit });
    }

    validateDocumentAttachment(params: DmValidateFilesRequestDTO) {
        return this.doPut<BaseDTO>('dm/validateFiles', params);
    }

    linkDmAttachmentToRi(params: DmAttachmentToRiLinkRequestDTO) {
        return this.doPut<BaseDTO>('dm/linkDmAttachmentToRi', params);
    }

    saveMultipleDmDocuments(params: DmCreateRequestDTO) {
        return this.doPut<DmCreateMultipleResponseDTO>('dm/createMultipleDmDocuments', params);
    }

    documentProcessToNextStatus(params: DmDocumentRequestDTO) {
        return this.doPut<DmDocumentNextStatusResponseDTO>("dm/documentProcessToNextStatus", params);
    }

    documentLoadProcessedChildDocuments(params: DmLoadProcessedChildDocumentsRequestDTO) {
        return this.doPut<DmLoadProcessedChildDocumentsResponseDTO>("dm/documentLoadProcessedChildDocuments", params);
    }

    getDmRecord(params: DmRecordGetRequestDTO) {
        return this.doPut<DmRecordGetResponseDTO>('dm/get', params);
    }

    unlockDocument(params: DmRecordGetRequestDTO, cleanup: boolean) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('dm/unlockLogout', params);
        } else {
            return this.doPut<RecordLockingResponseDTO>('dm/unlock', params);
        }
    }

    documentReverse(params: DmDocumentReverseRequestDTO) {
        return this.doPut<DmDocumentNextStatusResponseDTO>('dm/documentReverse', params);
    }

    reassignDmDocument(params: ReassignDmRequestDTO) {
        return this.doPut<ReassignDmResponseDTO>('dm/reassignDmDocument', params);
    }

    getDocumentSubscriptionRel(params: DmGetDocumentSubscriptionRelRequestDTO) {
        return this.doPut<DmGetDocumentSubscriptionRelResponseDTO>('dm/getDocumentSubscriptionRel', params);
    }

    updateDmSubscription(params: DmUpdateSubscriptionRelRequestDTO) {
        return this.doPut<DmGetDocumentSubscriptionRelResponseDTO>('dm/updateDmSubscription', params);
    }

    getDmDocumentActionList(params: DmDocumentManagementRequestDTO) {
        return this.doPut<DmDocumentHistoryResponseDTO>("dm/getDmDocumentActionList", params);
    }

    getDmDocumentHistoryList(params) {
        return this.doPut("dm/getDmDocumentHistoryList", params);
    }

    saveOrUpdateDmChildDocument(params: DmChildDocsRequestDTO) {
        return this.doPut<DmChildListResponseDTO>("dm/saveOrUpdateDmChildDocument", params).pipe(map(response => response.body));
    }

    deleteDmChildDocument(params: DmChildDocs) {
        return this.doPut<ResultDTO>("dm/deleteDmChildDocument", params).pipe(map(response => response.body));
    }

    getDmChildDocumentList(params: DmChildDocs) {
        return this.doPut<DmChildDocsResponseDTO>("dm/getDmChildDocumentList", params);
    }

    getDmAppr(params: DmApprRequestDTO) {
        return this.doPut<DmApprResponseListDTO>("dm/getDmAppr", params);
    }

    saveOrUpdateDmAppr(params: DmApprRequestDTO) {
        return this.doPut<DmDocumentNextStatusResponseDTO>("dm/saveOrUpdateDmAppr", params);
    }

    saveOrUpdateDmNotifications(params: DmNotificationsRequestDTO) {
        return this.doPut<DmNotificationsResponseDTO>("dm/saveOrUpdateDmNotifications", params);
    }

    getDmDocumentReleasedList(params: DmDocumentManagementRequestDTO) {
        return this.doPut<DmDocumentHistoryResponseDTO>("dm/getDmDocumentReleasedList", params);
    }

    sortDmApprovals(params: DmSortApprovalRequestDTO) {
        return this.doPut<BaseDTO>('dm/sortDmApprovals', params);
    }

    getDmApprovals(params: DmApprovalsListRequestDTO) {
        return this.doPut<DmApprovalsListResponseDTO>('dm/ApprovalsList', params);
    }

    addDmDocument(params: DmDocumentSaveRequestDTO) {
        return this.doPut<DMRepositoryResultDTO>('sm/addDmDocument', params);
    }

    saveCustomElementDataForDM(params: DmCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('dm/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForDM(params: DmCustomDataGetRequestDTO) {
        return this.doPut<DmCustomDataGetResponseDTO>('dm/dataCapture/getSavedData', params);
    }

    updateSaveAssoCustRecord(params: GDmCustomerRelRequestDTO) {
        return this.doPut<ResultDTO>("dm/saveOrUpdateGDmCustomerRel", params);
    }

    deleteAssoCustRecord(params: GDmCustomerRel) {
        return this.doPut<ResultDTO>('dm/deleteGDmCustomerRel', params);
    }

    getAssoCustList(params: GDmCustomerRelRequestDTO) {
        return this.doPut<GDmCustomerRelResponseDTO>("dm/getGDmCustomerRelList", params);
    }

    updateSavedmAssocPartNumberRecord(params: GDmItemMasterRequestDTO) {
        return this.doPut<ResultDTO>("dm/saveOrUpdateGDmItemMasterRel", params);
    }

    getSupplierPartNumberRelList(params: GDmItemMasterRequestDTO) {
        return this.doPut<SupplierPartNumberRelResponseDTO>("dm/getSupplierPartNumberRelList", params);
    }

    deleteAssociatePartNumRecord(params: GDmItemMasterRel) {
        return this.doPut<ResultDTO>('dm/deleteGDmItemMasterRel', params);
    }

    getdmAssociateRelList(params: GDmVendorRelRequestDTO) {
        return this.doPut<GDmVendorRelationRequestDTO>("dm/getGDmVendorRelList", params);
    }

    getdmAssocPartNumist(params: GDmItemMasterRequestDTO) {
        return this.doPut<GDmItemMasterRelResponseDTO>("dm/getGDmItemMasterRelList", params);
    }

    updateSavedmAssociateRecord(params: GDmVendorRelRequestDTO) {
        return this.doPut<GDmVendorRelResponseDTO>("dm/saveOrUpdateGDmVendorRel", params);
    }

    saveDmAssociateRecordFromSm(params: GDmVendorRelRequestFromSmDTO) {
        return this.doPut<GDmVendorRelResponseDTO>("dm/saveGDmVendorRelFromSm", params);
    }

    deleteAssociateSuplRecord(params: GDmVendorRelRequestDTO) {
        return this.doPut<ResultDTO>('dm/deleteGDmVendorRel', params);
    }

    checkInCheckOutDmDocument(params: DmDocumentCheckInOutRequestDTO) {
        return this.doPut<DmDcoumentManagementResponseDTO>("dm/checkInCheckOutDmDocument", params);
    }

    getDMFamilyViewerList(params: DocumentFamilyViewRequestDTO) {
        return this.doPut<DocumentFamilyViewResponseDTO>('dm/getDocumentFamilyView', params);
    }

    getDMFamilyViewerListAll(params: DocumentFamilyViewRequestDTO) {
        return this.doPut<DocumentFamilyViewResponseDTO>('dm/getDocumentFamilyViewAll', params);
    }

    validateLoginId(params: NcBaseDTO, hideLoadPanel: boolean = false) {
        if (hideLoadPanel) {
            return this.doPut<ValidationAssignToDataResponseDTO>('nc/validateLoginId', params, hideLoadPanel);
        } else {
            return this.doPut<ValidationAssignToDataResponseDTO>('nc/validateLoginId', params);
        }
    }

    updateSecondaryDmDocument(params: DmDocumentSecondaryDocRequestDTO) {
        return this.doPut<DmDcoumentManagementResponseDTO>('dm/updateSecondaryDmDocument', params);
    }

    queryDmDocument(params: QueryRequestDTO) {
        return this.doPut<DmDocumentListResultDTO>('dm/queryDmDocList', params);
    }

    saveGTaskPlans(params: GTaskPlanUpdateDTO, hideLoadPanel: boolean = false) {
        return this.doPut<GTaskPlanListDTO>('g/saveGTaskPlans', params, hideLoadPanel);
    }

    completeOrReopenTasks(params: GTaskPlanUpdateDTO) {
        return this.doPut<GTaskPlanListDTO>('g/completeOrReopenTasks', params);
    }

    loadGTask(params: GTaskLoadRequestDTO) {
        return this.doPut<GTaskLoadResponseDTO>('loadGTask', params);
    }

    getGageRrQueryResult(params: GageRRAnalysisQueryRequestDTO) {
        return this.doPut<GageRRAnalysisQueryResponseDTO>('gt/getGageRrAnalysisQueryResult', params);
    }

    getGageRrDetailsResults(params: GageRRDetailsRequestDTO) {
        return this.doPut<GageRRDetailsResponseDTO>('gt/getGageRrDetailsResults', params);
    }

    deleteGtRrRecord(params: GageRRDetailsRequestDTO) {
        return this.doPut<SuccessDTO>('gt/deleteGtRrRecord', params);
    }

    saveGtRrValues(params: GtRRValuesDTO) {
        return this.doPut<GtRRValuesDTO>('gt/saveGtRRValues', params);
    }

    addOperationCodeToPlan(params: AddOperationCodeToPlanRequestDTO) {
        return this.doPut<AddOperationCodeToPlanResponseDTO>('gd/addOperationCodeToPlan', params);
    }

    getOperationCodeAuditTrail(params: OperationCodeAuditTrailRequestDTO) {
        return this.doPut<OperationCodeAuditTrailResponseDTO>('getOperationCodeAuditTrail', params);
    }

    copyOperationCode(params: CopyOperationCodeRequestDTO) {
        return this.doPut<SaveOperationCodeResponseDTO>('copyOperationCode', params);
    }

    saveOrUpdateOperationCodeData(params: SaveOperationCodeDataRequestDTO) {
        return this.doPut<SaveOperationCodeResponseDTO>('saveOrUpdateOperationCodeData', params);
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params: OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO) {
        return this.doPut<RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO>('sf/getRouteCodeRemplateAndOpenWOWaitingOperationRouting', params);
    }

    updateRouteCodeTemplateList(params: RouteCodeTemplateListUpdateDTO) {
        return this.doPut<RouteCodeTemplateListUpdateDTO>('sf/updateRouteCodeTemplateList', params);
    }

    updateOpenWOWithOperationRoutingRecords(params: OpenWOWithWaitingOperationRoutingRecordsUpdateDTO) {
        return this.doPut<OpenWOWithWaitingOperationRoutingRecordsUpdateDTO>('sf/updateOpenWOWithOperationRoutingRecords', params);
    }

    getOpCriteriaReqToolList(params: OpCriteriaReqToolListRequestDTO) {
        return this.doPut<OpCriteriaReqToolListResponseDTO>('op/getOpCriteriaReqToolList', params);
    }

    getOperationTimeLapseData(params: GetOperationTimeLapseRequestDTO) {
        return this.doPut<CreateOperationTimeLapseResponseDTO>('dataCapture/getOperationTimeLapseList', params);
    }

    getOperationSkillRelationList(params: OperationSkillAndDefectRelationRequestDTO) {
        return this.doPut<OperationSkillRelationListResponseDTO>('getOperationSkillRelationList', params);
    }

    getParentAndChildBuList(params: BaseRequestDTO) {
        return this.doPut<ParentChileBuListResponseDTO>('getParentAndChildBuList', params);
    }

    clearCustomElementIdCacheEntry(params) {
        let key = JSON.stringify(params);
        delete this.customElementIdCache[key];
    }

    saveOperationTimeLapseData(params: CreateOperationTimeLapseRequestDTO) {
        return this.doPut<CreateOperationTimeLapseResponseDTO>('dataCapture/createOrUpdateOperationTimeLapse', params);
    }

    getRoutingOpCodes(params: RoutingOpRequestDTO) {
        return this.doPut<RoutingOpResponseDTO>('getRoutingOpCodes', params);
    }

    validateAssetNumberOrFamily(params: CustomElementCreateRequestDTO) {
        return this.doPut<BaseDTO>('sn/dataCapture/validateAssetNumberOrFamily', params);
    }

    getOperationCodeByPlanAndOperation(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<SavePlanApprovalCommentsRequestDTO>("gd/getOperationCodeByPlanAndOperation", params);
    }

    getOperationDefectRelationList(params: OperationSkillAndDefectRelationRequestDTO) {
        return this.doPut<OperationDefectRelationListResponseDTO>('getOperationDefectRelationList', params);
    }

    saveOrUpdateRecordToolUsages(params: SaveUpdateRecordToolUsagesRequestDTO) {
        return this.doPut<BaseDTO>('gt/saveOrUpdateRecordToolUsages', params);
    }

    deleteIpCriteria(params: IpCriteriaBaseRequestDTO) {
        return this.doPut<BaseDTO>('ipMaintenance/deleteIpCriteria', params);
    }

    getSpecificCriteriaList(params: IpSpecificCriteriaRequestDTO) {
        return this.doPut<IpSpecificCriteriaResponseDTO>('ipMaintenance/getIpSpecificCrit', params);
    }

    validateIpSpecCritList(params: SaveMultipleIpSpecCritRequestDTO) {
        return this.doPut<SaveMultipleIpSpecCritRequestDTO>('ipMaintenance/validateIpSpecCritList', params);
    }

    createMultipleIpCriteriaFromCopyWiz(params: SaveMultipleIpSpecCritRequestDTO) {
        return this.doPut<SaveMultipleIpSpecCritRequestDTO>('ipMaintenance/createMultipleIpCriteriaFromCopyWiz', params);
    }

    updateSnSetup(params: UpdateSnSetupRequestDTO) {
        return this.doPut<UpdateSnSetupRequestDTO>('sn/updateSnSetup', params);
    }

    getSnParamsHistList() {
        return this.doPut<SnParamsHistListResponseDTO>('sn/snParamsHistList');
    }

    getExportTypeLists(params: BaseRequestDTO) {
        return this.doPut<ExportTypeListResponseDTO>("importexportbusettings/typelists", params);
    }

    getExportImportLogs(params: BaseCursorRequestDTO) {
        return this.doPut<ExportImportLogsResponseDTO>('importexportbuSettings/getExportImportLogs', params);
    }

    importBuSettings(file: any, overwriteSettings: boolean, businessUnit: string) {
        return this.uploadFileMultipart<BaseDTO>('importexportbuSettings/importbusettings', file, { overwriteSettings, businessUnit });
    }

    getSiIdentiData(params: SiIdentificationRequestDTO) {
        return this.doPut<SiIdentificationResponseDTO>('Si/getSiIdentification', params);
    }

    lockAudit(params: AuditIdentificationRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('audit/lock', params, true);
    }

    //Receiving Inspection

    getPoClauseDetailData(params: PoClauseDetailRequestDTO) {
        return this.doPut<PoClauseDetailResponseDTO>('Si/getPoClauseDetailList', params);
    }

    getSiStandardText(params: SiStdLinesRequestDTO) {
        return this.doPut<SiStdLinesResponseDTO>('Si/standardText', params);
    }

    getStandardRemarkData(moduleType: string) {
        const params: StandardRemarkRequestDTO = {
            "businessUnit": this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "module": moduleType
        };
        return this.doPut<StandardRemarkResponseDTO>('getStandardRemarks', params);
    }

    getSupplierHistoryComments(params: MemoRequestDTO) {
        return this.doPut<MemoResponseDTO>('memo', params);
    }

    saveInspection(saveRequest: SaveSourceInspectionRowRequestDTO, hideLoadPanel, sync?) {
        if (sync) { //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut<SaveSourceInspectionRowRequestDTO>('Si/cleanup', saveRequest, hideLoadPanel); //Supress loading panel if just rowsaving. cleanup performs save, unlock and logout.
        } else {
            return this.doPut<SaveSourceInspectionRowResponseDTO>('Si/save', saveRequest, hideLoadPanel); //Supress loading panel if just rowsaving.
        }

    }

    unlockSourceInspection(params: SiIdentificationRequestDTO, cleanup) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('Si/unlockLogout', params);
        } else {
            return this.doPut<RecordLockingResponseDTO>('Si/unlock', params);
        }
    }

    lockSourceInspection(params: SiIdentificationRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('Si/lock', params, true);
    }

    //Source Inspection

    querySIList(params: QueryRequestDTO) {
        return this.doPut<SiListResponseDTO>('Si/querySIList', params);
    }

    getInitiatedCritData(params: SiInitiateRequestDTO) {
        return this.doPut<SiInitiateResponseDTO>('Si/criteriaInitiate', params);
    }

    reassignSi(params: ReassignSiRequestDTO) {
        return this.doPut<ReassignSiResponseDTO>('Si/reassigSi', params);
    }

    getActiveWorkOrder(params: ActiveWorkOrderRequestDTO) {
        return this.doPut<ActiveWorkOrderResponseDTO>('wo/getActiveWorkOrder', params);
    }

    getMaterialAllocationList(params: GetMaterialAllocationListRequestDTO) {
        return this.doPut<GetMaterialAllocationListResponseDTO>('im/getMaterialAllocationList', params);
    }

    getMaterialAllocationListByInvItemNumber(params: AddMaterialAllocationToGridRequestDTO) {
        return this.doPut<AddMaterialAllocationToGridResponseDTO>('im/addMaterialAllocationToGrid', params);
    }

    deleteInventoryList(params: DeleteMaterialAllocationRequestDTO) {
        return this.doPut<BaseDTO>('im/deleteMaterialAllocation', params);
    }

    saveMaterialAllocations(params: SaveMaterialAllocationRequestDTO) {
        return this.doPut<BaseDTO>('im/saveMaterialAllocations', params);
    }

    validateMatAllocForSingleUseItemNumber(params: ValidateInventoryForSingleUseItemNumberRequestDTO) {
        return this.doPut<ValidateInventoryForSingleUseItemNumberResponseDTO>('tcm/validateMatAllocForSingleUseItemNumber', params);
    }

    getRiMultiCriteriaReqToolList(params: RiCriteriaMultiReqToolListRequestDTO) {
        return this.doPut<RiCriteriaReqToolListResponseDTO>("ri/getRiMultiCriteriaReqToolList", params);
    }

    saveToolUsageList(params: RiAssetUsageListSaveRequestDTO) {
        return this.doPut<RIAssetUsageListResponseDTO>("ri/saveToolUsageList", params);
    }

    ipSaveToolList(params: IpAssetUsageListSaveRequestDTO) {
        return this.doPut<IpAssetUsageListResponseDTO>('IPInspection/saveToolList', params, true);
    }

    gtSaveToolList(params: GtAssetUsageListSaveDeleteRequestDTO) {
        return this.doPut<GtAssetUsageListResponseDTO>('GTInspection/saveToolList', params, true);
    }

    deleteMultipleToolUsage(params: DeleteMultipleAssetsRecordedRequestDTO) {
        return this.doPut<SuccessDTO>("ri/deleteMultipleToolUsage", params);
    }

    ipDeleteToolList(params: DeleteAssetsListRequestDTO) {
        return this.doPut<BaseDTO>('IPInspection/deleteToolList', params, true);
    }

    gtDeleteToolList(params: GtAssetUsageListSaveDeleteRequestDTO) {
        return this.doPut<BaseDTO>('GTInspection/deleteToolList', params, true);
    }

    getRiAssteRecordedHistList(params: RiResultToolUsageHistRequestDTO) {
        return this.doPut<RiResultToolUsageHistResponseDTO>('ri/assetsrecordedHistList', params);
    }

    getIpAssteRecordedHistList(params: IpResultToolUsageHistRequestDTO) {
        return this.doPut<IpResultToolUsageHistResponseDTO>('ip/assetsRecordedHistList', params, true);
    }

    uploadIpCriteria(params: QIFUploadDTO) {
        return this.doPut<UploadIpCriteriaResponseDTO>("ip/uploadIpCriteria", params);
    }

    getMemoHistText(params: MemoRequestDTO) {
        return this.doPut<MemoResponseDTO>('getMemoHist', params);
    }

    getIpCriteriaHistory(params: IpCriteriaBaseRequestDTO) {
        return this.doPut<GetIpCriteriaHistAuditTrailResponseDTO>('ipMaintenance/getIpCriteriaHistory', params);
    }

    saveIpCriteriaRecord(params: SaveIpCriteriaRequestDTO) {
        return this.doPut<SaveIpCriteriaRequestDTO>('ipMaintenance/saveIpCriteria', params);
    }

    getIpCriteriaUsageList(params: CriteriaUsageListRequestDTO) {
        return this.doPut<CriteriaUsageListResponseDTO>('ipMaintenance/getIpCriteriaUsageList', params);
    }

    saveAndCleanupCa(params: CorrectiveActionCleanupRequestDTO, cleanup: boolean) {
        if (cleanup) {
            return this.doSyncPut<CaCreateOrUpdateResponseDTO>('ca/cleanup', params);
        }
        return this.getDummyObservable<CaCreateOrUpdateResponseDTO>();
    }

    saveCustomElementDataForCa(params: CaCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('ca/dataCapture/saveData', params);
    }

    getModelNumberInfo(params: FindFormModelNumberRequestDTO) {
        return this.doPut<ModelNumberInfoResponseDTO>('find/getModelNumberInfo', params);
    }

    getCmTypeList(params: BaseRequestDTO) {
        return this.doPut<CmTypeListResponseDTO>('cm/getCmTypeList', params);
    }

    getCmTypeHistList(params: CmTypeRequestDTO) {
        return this.doPut<CmTypeHistListResponseDTO>('cm/getCmTypeHistList', params);
    }

    saveOrUpdateCmType(params: CmTypeSaveOrUpdateRequestDTO) {
        return this.doPut<CmTypeSaveOrUpdateResponseDTO>('cm/saveOrUpdateCmType', params);
    }

    deleteCmType(params: CmTypeRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteCmType', params);
    }

    saveOrUpdateChangeManagementModule(params: CmPwAdminRequestDTO) {
        return this.doPut<CmPwAdminResponseDTO>('saveOrUpdateChangeManagementModule', params);
    }

    getCmTypeApprGroupRelList(params: CmTypeRequestDTO) {
        return this.doPut<CmTypeApprGroupRelListResponseDTO>('cm/getCmTypeApprGroupRelList', params);
    }

    updateSaveCmApprGroupRelRecord(params: CmTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<CmTypeApprGroupRelUpdateSaveResponseDTO>('cm/updateSaveCmApprGroupRelRecord', params);
    }

    deleteCmTypeApprGroupRelRecord(params: CmTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteCmTypeApprGroupRelRecord', params);
    }

    getCmTypeTaskPlanTempRelList(params: CmTypeRequestDTO) {
        return this.doPut<CmTypeTaskPlanTempRelListResponseDTO>('cm/getCmTypeTaskPlanTempRelList', params);
    }

    updateSaveCmTypeTaskPlanTempRelRecord(params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.doPut<CmTypeTaskPlanTempRelUpdateSaveResponseDTO>('cm/updateSaveCmTypeTaskPlanTempRelRecord', params);
    }

    deleteCmTypeTaskPlanTempRelRecord(params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteCmTypeTaskPlanTempRelRecord', params);
    }

    getCmTypeReportTypeRelList(params: CmTypeRequestDTO) {
        return this.doPut<CmTypeReportTypeRelListResponseDTO>('cm/getCmTypeReportTypeRelList', params);
    }

    updateSaveCmReportTypeRelRecord(params: CmTypeReportTypeRelUpdateSaveRequestDTO) {
        return this.doPut<CmTypeReportTypeRelUpdateSaveResponseDTO>('cm/updateSaveCmReportTypeRelRecord', params);
    }

    deleteCmTypeReportTypeRelRecord(params: CmTypeReportTypeRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteCmTypeReportTypeRelRecord', params);
    }

    getCmTypeToCaTypeList(params: CmTypeRequestDTO) {
        return this.doPut<CmTypeCaTypeRelListResponseDTO>('cm/getCmTypeToCaTypeList', params);
    }

    saveUpdateCmTypeToCaType(params: CmTypeCaTypeRelUpdateSaveRequestDTO) {
        return this.doPut<CmTypeCaTypeRelUpdateSaveResponseDTO>('cm/saveUpdateCmTypeToCaType', params);
    }

    deleteCmTypeToCaType(params: CmTypeCaTypeRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteCmTypeToCaType', params);
    }

    getCmTaskPlanList(params: CmTaskPlanListRequestDTO) {
        return this.doPut<CmTaskPlanListResponseDTO>("cm/getCmTaskPlanList", params);
    }

    getCmProcessingGridList(params: CmEngChngReqRelListRequestDTO) {
        return this.doPut<CmEngChngReqRelListResponseDTO>("cm/getCmEngChngReqRelList", params);
    }

    saveDeleteCmEngChngReqRel(params: CmEngChngReqRelSaveDeleteRequestDTO) {
        return this.doPut<CmEngChngReqRelSaveDeleteResponseDTO>("cm/saveDeleteCmEngChngReqRel", params);
    }

    saveCmTaskPlans(params: CmTaskPlanSaveRequestDTO) {
        return this.doPut<CmTaskPlanListResponseDTO>("cm/saveCmTaskPlans", params);
    }

    getCmApprovalsList(params: CmApprovalsListRequestDTO) {
        return this.doPut<CmApprovalsListResponseDTO>("cm/getCmApprovalsList", params);
    }

    createOrUpdateCmApproval(params: CmApprovalsCreateOrUpdateRequestDTO) {
        return this.doPut<CmApprovalsCreateOrUpdateResponseDTO>("cm/createOrUpdateCmApproval", params);
    }

    saveCmApprovalList(params: CmApprovalsListSaveRequestDTO) {
        return this.doPut<CmApprovalsListResponseDTO>("cm/saveCmApprovalList", params);
    }

    updateCmApprovalCommentsAndAttach(params: CmApprovalCommentsAttachRequestDTO) {
        return this.doPut<CmApprovalCommentsAttachResponseDTO>("cm/updateCmApprovalCommentsAndAttach", params);
    }

    getCmSubscriptionList(params: CmSubscriptionListRequestDTO) {
        return this.doPut<CmSubscriptionListResponseDTO>("subscription/getCmSubscriptionList", params);
    }

    updateSaveCmSubscriptionRelation(params: CmSubscriptionSaveUpdateRequestDTO) {
        return this.doPut<CmSubscriptionSaveUpdateResponseDTO>("subscription/updateSaveCmSubscriptionRelation", params);
    }

    deleteCmSubscriptionRelation(params: CmSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>("subscription/deleteCmSubscriptionRelation", params);
    }

    reverseCmRecord(params: CmReverseRequestDTO) {
        return this.doPut<CmCreateOrUpdateResponseDTO>("cm/reverseCmRecord", params);
    }

    getCmActionHistoryList(params: CmActionHistoryListRequestDTO) {
        return this.doPut<CmActionHistoryListResponseDTO>('cm/getCmActionHistoryList', params);
    }

    updateApprovalGroup(params: ApprGroupsRequestDTO) {
        return this.doPut<ResultDTO>("ac/updateApprovalGroup", params);
    }

    findApprovalGroup(params: ApprGroupsRequestDTO) {
        return this.doPut<ApprGroupsListResponseDTO>("ac/getApprovalGroupsList", params);
    }

    addOrDeleteApprGrSuppRel(params: ApprGrSuppRelAddDeleteRequestDTO) {
        return this.doPut<ApprovalGroupSuppRelResponseDTO>('ac/addOrDeleteApprGrSuppRel', params);
    }

    getApprovalGroupSupplierAccessList(params: ApprovalGroupSuppRelRequestDTO) {
        return this.doPut<ApprovalGroupSuppRelResponseDTO>('ac/apprGroupSuppAccessList', params);
    }

    getApprovalGroupSupplierAccessAuditList(params: ApprovalGroupSuppRelRequestDTO) {
        return this.doPut<ApprovalGroupSuppRelResponseDTO>('ac/apprGroupSuppAccessAuditList', params);
    }

    getApprovalLoginIdRelation(params: ApprGroupsRequestDTO) {
        return this.doPut<ApprGroupsLoginRelationResponseDTO>("ac/getApprGroupsRelationList", params);
    }

    updateApprovalLoginIdRelation(params: ApprGroupsRelUpdateRequestDTO) {
        return this.doPut<ApprGroupsLoginRelationResponseDTO>("ac/updateApprovalGroupRel", params);
    }

    removeApprovalLoginIdRelation(params: removeApprGroupRelRequestDTO) {
        return this.doPut<ResultDTO>("ac/removeApprovalGroupRel", params);
    }

    getApprGrpRelationOverview(params: ApprGroupsRequestDTO) {
        return this.doPut<ApprGroupsOverviewResponseDTO>("ac/getApprGrpRelationOverview", params);
    }

    checkApprForceLoginId(params: ApprovalGroupRequestDTO) {
        return this.doPut<ApprovalGroupResponseDTO>("ac/checkApprForceLoginId", params);
    }

    inactivateOrActiveCustomer(params: CustomerMasterInactivateCustomerRequestDTO) {
        return this.doPut<BaseDTO>('cm/inactivateOrActiveCustomer', params);
    }

    getCustomerSites(params: CustomerSitesRequestDTO) {
        return this.doPut<CustomerSitesResponseDTO>("cm/getCustomerSites", params);
    }

    getCustomerMasterQueryResult(params: CustomerMasterQueryRequestDTO) {
        return this.doPut<CustomerMasterQueryResponseDTO>("cm/getCustomerMasterQueryResult", params);
    }

    getValidateSerialPattern(params: SerialNumberRangeRequestDTO) {
        return this.doPut<SerialNumberRangeResponseDTO>('validateSerialPattern', params);
    }

    saveUpdateCustomerPartRel(params: CustomerMasterSavePartNumberRelRequestDTO) {
        return this.doPut<CustomerSitesResponseDTO>("cm/saveUpdateCustomerPartRel", params);
    }

    deleteCustomerPartRel(params: CustomerMasterDeletePartNumberRelRequestDTO) {
        return this.doPut<CustomerSitesResponseDTO>("cm/deleteCustomerPartRel", params);
    }

    saveUpdateGeneralCustomerData(params: CustomerMasterSaveGeneralRequestDTO) {
        return this.doPut<CustomerMasterSaveGeneralResponseDTO>("cm/saveUpdateGeneralCustomerData", params);
    }

    deleteCustomerContact(params: CustomerMasterDeleteContactRequestDTO) {
        return this.doPut<SuccessDTO>("cm/deleteCustomerContact", params);
    }

    saveUpdateCustomerContact(params: CustomerMasterSaveContactRequestDTO) {
        return this.doPut<CustomerSiteContactResponseDTO>("cm/saveUpdateCustomerContact", params);
    }

    getCustomerSiteContactData(params: CustomerSiteContactRequestDTO) {
        return this.doPut<CustomerSiteContactResponseDTO>("cm/getCustomerSiteContactData", params);
    }

    saveUpdateCustomerAddress(params: CustomerMasterSaveAddressRequestDTO) {
        return this.doPut<CustomerMasterSaveAddressResponseDTO>("cm/saveUpdateCustomerAddress", params);
    }

    deleteCustomerAddress(params: CustomerMasterDeleteAddressRequestDTO) {
        return this.doPut<CustomerMasterSaveAddressResponseDTO>("cm/deleteCustomerAddress", params);
    }

    getProcessMonthlyResultsData(params: SupplierPerformanceRequestDTO) {
        return this.doPut<SupplierPerformanceResponseDTO>("SupplierPerformance/calculateSupplierRating", params);
    }

    getRiSetupVersion(params: RISetupVersionRequestDTO) {
        return this.doPut<RiSetupResponseDTO>("ri/getRiSetupVersion", params);
    }

    saveRiSetup(params: RISetupRequestDTO) {
        return this.doPut<RiSetupResponseDTO>("ri/saveRiSetup", params);
    }

    riSpecificCriteriaQuery(params: RiSpecCritQueryRequestDTO) {
        return this.doPut<RiSpecCritListResponseDTO>('ri/specificCriteriaQuery', params);
    }

    saveRiCriteriaRecord(params: SaveDeleteRiSpecCritRequestDTO) {
        return this.doPut<SaveDeleteRiSpecCritRequestDTO>('ri/saveDeleteRiSpecificCriteria', params);
    }
    getSavedCustomElementDataForRi(params: RiCustomDataGetRequestDTO) {
        return this.doPut<RiCustomDataGetResponseDTO>('ri/dataCapture/getSavedData', params);
    }

    getRiCriteriaReqToolList(params: RiCriteriaReqToolListRequestDTO) {
        return this.doPut<RiCriteriaReqToolListResponseDTO>("ri/getRiCriteriaReqToolList", params);
    }

    getRiSpecCriteriaList(params: RiSpecCriteriaRequestDTO) {
        return this.doPut<RiSpecCriteriaListResponseDTO>("ri/getRiSpecCriteriaList", params);
    }

    validateRiSpecCritList(params: ValidateRiSpecCritRequestDTO) {
        return this.doPut<ValidateRiSpecCritRequestDTO>('ri/validateRiSpecCritList', params);
    }

    createMultipleRiCriteriaFromCopyWiz(params: SaveMultipleRiSpecCritRequestDTO) {
        return this.doPut<SaveMultipleRiSpecCritRequestDTO>('ri/createMultipleRiCriteriaFromCopyWiz', params);
    }

    uploadRiCriteria(params: QIFUploadDTO) {
        return this.doPut<UploadRiCriteriaResponseDTO>("ri/uploadRiCriteria", params);
    }

    getRiCriteriaUsageList(params: RiCriteriaUsageListRequestDTO) {
        return this.doPut<RiCriteriaUsageListResponseDTO>('ri/getRiSpecUsage', params);
    }

    saveOrUpdateCharManagement(params: CharManagementSaveRequestDTO) {
        return this.doPut<CharManagementSaveRequestDTO>("saveUpdateCharManagement", params);
    }

    getDmDocument(params: DmDocumentRequestDTO) {
        return this.doPut<DmDocumentResultDTO>('sm/getDmDocument', params);
    }

    getNcTypeListForChildrenAndParentBU(params: NcTypeRequestDTO) {
        return this.doPut<NcTypeListResponseDTO>('nc/getNcTypeListForChildrenAndParentBU', params);
    }

    getChTypeToCaTypeList(params: ChTypeToCaTypeListRequestDTO) {
        return this.doPut<ChTypeToCaTypeListResponseDTO>('ch/getChTypeToCaTypeList', params);
    }

    saveUpdateChTypeToCaType(params: ChTypeToCaTypeSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToCaTypeSaveUpdateResponseDTO>('ch/saveUpdateChTypeToCaType', params);
    }

    deleteChTypeToCaType(params: ChTypeToCaTypeSaveUpdateRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToCaType', params);
    }

    getChTypeToCauseCodeList(params: ChTypeToCauseCodeListRequestDTO) {
        return this.doPut<ChTypeToCauseCodeListResponseDTO>('ch/getChTypeToCauseCodeList', params);
    }

    saveUpdateChTypeToCauseCode(params: ChTypeToCauseCodeSaveRequestDTO) {
        return this.doPut<ChTypeToCauseCodeListResponseDTO>('ch/saveUpdateChTypeToCauseCode', params);
    }

    deleteChTypeToCauseCode(params: ChTypeToCauseCodeDeleteDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToCauseCode', params);
    }

    getChTypeToSourceList(params: ChTypeToSourceListRequestDTO) {
        return this.doPut<ChTypeToSourceListResponseDTO>('ch/getChTypeToSourceList', params);
    }

    saveUpdateChTypeToSource(params: ChTypeToSourceSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToSourceListResponseDTO>('ch/saveUpdateChTypeToSource', params);
    }

    deleteChTypeToSource(params: ChTypeToSourceDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToSource', params);
    }

    getChTypeToComplaintCodeList(params: ChTypeToComplaintListRequestDTO) {
        return this.doPut<ChTypeToComplaintListResponseDTO>('ch/getChTypeToComplaintList', params);
    }

    saveUpdateChTypeToComplaintCode(params: ChTypeToComplaintSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToComplaintListResponseDTO>('ch/saveUpdateChTypeToComplaint', params);
    }

    deleteChTypeToComplaintCode(params: ChTypeToComplaintDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToComplaint', params);
    }

    getChTypeToProductGroupList(params: ChTypeToProductGroupListRequestDTO) {
        return this.doPut<ChTypeToProductGroupListResponseDTO>('ch/getChTypeToProductGroupList', params);
    }

    saveUpdateChTypeToProductGroup(params: ChTypeToProductGroupSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToProductGroupListResponseDTO>('ch/saveUpdateChTypeToProductGroup', params);
    }

    deleteChTypeToProductGroup(params: ChTypeToProductGroupDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToProductGroup', params);
    }

    getChTypeToProductSubGroupList(params: ChTypeToProductSubgroupListRequestDTO) {
        return this.doPut<ChTypeToProductSubgroupListResponseDTO>('ch/getChTypeToProductSubgroupList', params);
    }

    saveUpdateChTypeToProductSubGroup(params: ChTypeToProductSubgroupSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToProductSubgroupListResponseDTO>('ch/saveUpdateChTypeToProductSubgroup', params);
    }

    deleteChTypeToProductSubGroup(params: ChTypeToProductSubgroupDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToProductSubgroup', params);
    }

    getChTypeToProgramList(params: ChTypeToProgramListRequestDTO) {
        return this.doPut<ChTypeToProgramListResponseDTO>('ch/getChTypeToProgramList', params);
    }

    saveUpdateChTypeToProgram(params: ChTypeToProgramSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToProgramListResponseDTO>('ch/saveUpdateChTypeToProgram', params);
    }

    deleteChTypeToProgram(params: ChTypeToProgramDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToProgram', params);
    }

    getChTypeToApprovalGroupList(params: ChTypeToApprovalGroupListRequestDTO) {
        return this.doPut<ChTypeToApprovalGroupListResponseDTO>('ch/getChTypeToApprovalGroupList', params);
    }

    saveUpdateChTypeToApprovalGroup(params: ChTypeToApprovalGroupSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToApprovalGroupListResponseDTO>('ch/saveUpdateChTypeToApprovalGroup', params);
    }

    deleteChTypeToApprovalGroup(params: ChTypeToApprovalGroupDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToApprovalGroup', params);
    }

    getChTypeToProcessReportTypeList(params: ChTypeToProcessReportTypeListRequestDTO) {
        return this.doPut<ChTypeToProcessReportTypeListResponseDTO>('ch/getChTypeToProcessReportTypeList', params);
    }

    saveUpdateChTypeToProcessReportType(params: ChTypeToProcessReportTypeSaveUpdateRequestDTO) {
        return this.doPut<ChTypeToProcessReportTypeSaveUpdateResponseDTO>('ch/saveUpdateChTypeToProcessReportType', params);
    }

    deleteChTypeToProcessReportType(params: ChTypeToProcessReportTypeDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ch/deleteChTypeToProcessReportType', params);
    }

    reverseCh(params: ChReverseRequestDTO) {
        return this.doPut<BaseDTO>('ch/reverse', params);
    }

    getChSubscriptionList(params: ChSubscriptionListRequestDTO) {
        return this.doPut<ChSubscriptionListResponseDTO>('subscription/getChSubscriptionList', params);
    }

    updateChSubscriptionRelation(params: ChSubscriptionUpdateRequestDTO) {
        return this.doPut<BaseDTO>('subscription/updateChSubscriptionRelation', params);
    }

    saveChSubscriptionRelation(params: ChSubscriptionSaveRequestDTO) {
        return this.doPut<BaseDTO>('subscription/saveChSubscriptionRelation', params);
    }

    deleteChSubscriptionRelation(params: ChSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>('subscription/deleteChSubscriptionRelation', params);
    }

    unlockCh(params: ChRecordGetRequestDTO, cleanup: boolean) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('ch/Unlock', params);
        } else {
            return this.doSyncPut<RecordLockingResponseDTO>('ch/Unlock', params);
        }
    }

    complaintHandlingLock(params: ChRecordGetRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('ch/Lock', params, true);
    }

    saveAndCleanupCh(params: ComplaintCleanupRequestDTO, cleanup: boolean) {
        if (cleanup) {
            return this.doSyncPut<BaseDTO>('ch/cleanup', params);
        }
    }

    getChTypeReportLists(params: BusinessUnitOnlyRequestDTO) {
        return this.doPut<ChTypeReportListsResponseDTO>('ch/getTypeReportLists', params);
    }

    getChRecord(params: ChRecordGetRequestDTO) {
        return this.doPut<ComplaintHandlingDTO>('ch/get', params);
    }

    reassignCh(params: ReassignChRequestDTO) {
        return this.doPut<ReassignChResponseDTO>('ch/reassigComplaint', params);
    }

    saveChProductComplaint(params: ChProductComplaintListDTO) {
        return this.doPut<ChProductComplaintListDTO>('ch/saveProductComplaint', params);
    }

    updateChSerialEvaluation(params: ChSerialEvaluationListResponseDTO) {
        return this.doPut<BaseDTO>('ch/updateChSerialEvaluation', params);
    }

    saveChEvaluation(params: ChEvaluationListDTO) {
        return this.doPut<ChEvaluationListDTO>('ch/saveEvaluation', params);
    }

    getAllocatedBasedOnLetterForEvaluation(params: ChSerialProductDTO) {
        return this.doPut<ChSerialEvaluationListResponseDTO>('ch/getChSerialMasterFromChSerialEvaluation', params);
    }

    queryChList(params: QueryRequestDTO) {
        return this.doPut<ChListResponseDTO>('ch/queryChList', params);
    }

    saveChIdentification(params: ChCreateAndUpdateRequestDTO) {
        return this.doPut<ChCreateAndUpdateRequestDTO>('ch/createOrUpdate', params);
    }

    getCustomerData(params: CustomerRequestDTO) {
        return this.doPut<CustomerResponseDTO>('customer/getCustomer', params);
    }

    saveCustomElementDataForCh(params: ChCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('ch/dataCapture/saveData', params);
    }

    getChSerialProduct(params: ChSerialProductDTO) {
        return this.doPut<ChSerialProductListResponseDTO>('ch/getSerialProduct', params);
    }

    getCustomerTypeList(params: BaseRequestDTO) {
        return this.doPut<CustomerTypeListResponseDTO>('find/getActiveDeactiveCustomerType', params);
    }

    getChLetterList(params: ChLetterListRequestDTO) {
        return this.doPut<ChLetterListResp>('ch/letterList', params);
    }

    getNextStatusAssignToCh(params: ChProcessToNextStatusRequestDTO) {
        return this.doPut<ApprovalGroupResponseDTO>('ch/getNextStatusAssignTo', params);
    }

    getAllocatedBasedOnLetterForProduct(params: ChSerialProductDTO) {
        return this.doPut<ChSerialMasterListResponseDTO>('ch/getChSerialMasterFromChSerialProduct', params);
    }

    saveChSerialProductPerLetterPerTracebility(params: ChSerialProductListDTO) {
        return this.doPut<BaseDTO>('ch/saveChSerialProduct', params);
    }

    deleteChSerialProduct(params: ChSerialProductListDTO) {
        return this.doPut<BaseDTO>('ch/deleteChSerialProduct', params);
    }

    validateSerialAllotmentForCh(params: ChBaseDTO) {
        return this.doPut<ValidateSerialAllotmentResponseDTO>('ch/validateSerialAllotment', params);
    }

    processToNextChStatus(params: ChProcessToNextStatusRequestDTO) {
        return this.doPut<ChProcessToNextStatusResponseDTO>('ch/processToNextState', params);
    }

    getChData(): ComplaintHandlingDTO {
        return this.chData;
    }

    setChData(chData: ComplaintHandlingDTO): void {
        this.chData = chData;
    }

    saveCaCoForCh(params: ChCcaListDTO) {
        return this.doPut<ChCcaListDTO>('ch/saveChCca', params);
    }

    getCHApprovals(params: ChApprovalsListRequestDTO) {
        return this.doPut<ChApprovalsListResponseDTO>('ch/ApprovalsList', params);
    }

    saveChClosure(params: ChClosureListDTO) {
        return this.doPut<ChClosureListDTO>('ch/saveChClosure', params);
    }

    getCorrectRecord(params: CorrectiveActionRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<Correct>('getCaRecord', params, hideLoadPanel);
    }

    updateSaveCaLinkedDocument(params: CaLinkedDocumentUpdateRequestDTO) {
        return this.doPut<BaseDTO>('linkedDocument/updateSaveCaLinkedDocument', params);
    }

    deleteCaLinkedDocument(params: CaLinkedDocumentDeleteRequestDTO) {
        return this.doPut<BaseDTO>('linkedDocument/deleteCaLinkedDocument', params);
    }

    updateCHApprovalComment(params: CHApprovalCommentsRequestDTO) {
        return this.doPut<CHApprovalCommentsResponseDTO>('ch/saveUpdateApprovalComments', params);
    }

    sortChApprovals(params: ChSortApprovalRequestDTO) {
        return this.doPut<BaseDTO>('ch/sortApprovals', params);
    }

    createOrUpdateChApproval(params: ChProcessToNextStatusRequestDTO) {
        return this.doPut<ChProcessToNextStatusResponseDTO>('ch/createOrUpdateApproval', params);
    }

    getChActionHistoryList(params: ChBaseDTO) {
        return this.doPut<ChActionHistoryResponseDTO>('ch/actionHistory', params);
    }

    getRiTransactList(params: GetRiTransactListRequestDTO) {
        return this.doPut<GetRiTransactListResponseDTO>('ri/getRiTransactList', params);
    }

    getRskData(params: RiskManagementRequestDTO) {
        return this.doPut<RiskManagementResponseDTO>('rsk/getRiskManagementData', params);
    }

    queryRskList(params: QueryRequestDTO) {
        return this.doPut<RskListResponseDTO>('rsk/queryRskList', params);
    }

    getRskAuxiliaryData(params: BaseRequestDTO) {
        return this.doPut<RskAuxiliaryDataResponseDTO>('rsk/getRskAuxiliaryData', params);
    }

    getSavedCustomElementDataForRsk(params: RskCustomDataGetRequestDTO) {
        return this.doPut<RskCustomDataGetResponseDTO>('rsk/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForRsk(params: RskCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('rsk/dataCapture/saveData', params);
    }

    saveOrUpdateRskRecord(params: RskCreateOrUpdateRequestDTO) {
        return this.doPut<RskCreateOrUpdateResponseDTO>('rsk/createOrUpdate', params);
    }

    reverseRskRecord(params: RskReverseRequestDTO) {
        return this.doPut<RskCreateOrUpdateResponseDTO>('rsk/reverseRskRecord', params);
    }

    getRskTypeToRptTypeRelList(params: BaseRequestDTO) {
        return this.doPut<RskTypeToRptTypeRelListResponseDTO>('rsk/getRskTypeToRptTypeRelList', params);
    }

    reassignRskRecord(params: ReassignRskRequestDTO) {
        return this.doPut<RskCreateOrUpdateResponseDTO>('rsk/reassignRskRecord', params);
    }

    getRskTaskPlanList(params: RskTaskPlanListRequestDTO) {
        return this.doPut<RskTaskPlanListResponseDTO>('rsk/getRskTaskPlanList', params);
    }

    deleteRsk(params: RskDeleteRequestDTO) {
        return this.doPut<BaseDTO>('rsk/delete', params);
    }

    getRskTypesToCreate(params: BaseRequestDTO) {
        return this.doPut<RskTypeResponseDTO>('rsk/getRskTypesToCreate', params);
    }

    processToNextRSKStatus(params: RskProcessStatusRequestDTO) {
        return this.doPut<RskCreateOrUpdateResponseDTO>('rsk/processToNextStatus', params);
    }

    saveOrUpdateFmeType(params: FmeTypeSaveOrUpdateRequestDTO) {
        return this.doPut<FmeTypeSaveOrUpdateResponseDTO>('fme/saveOrUpdateFmeType', params);
    }

    getFmeTypeHistList(params: FmeTypeRequestDTO) {
        return this.doPut<FmeTypeHistListResponseDTO>('fme/getFmeTypeHistList', params);
    }

    deleteFmeType(params: FmeTypeDeleteRequestDTO) {
        return this.doPut<BaseDTO>('fme/deleteFmeType', params);
    }

    getFmeTypeList(params: BaseRequestDTO) {
        return this.doPut<FmeTypeResponseDTO>('fme/getFmeTypeList', params);
    }

    getMRUList(mapname?: string): string[] {
        if (!this.mruMapLoaded) {
            this.readMRUItems().then(() => {
                if (mapname) {
                    let rmap = this.mruMap.get(mapname);
                    if (!rmap) {
                        rmap = [];
                        this.mruMap.set(mapname, rmap);
                    }
                    return rmap;
                }
            });
        } else {
            if (mapname) {
                let rmap = this.mruMap.get(mapname);
                if (!rmap) {
                    rmap = [];
                    this.mruMap.set(mapname, rmap);
                }
                return rmap;
            }
        }
    }

    addMRUEntry(mapName?: string, entry?: any): void {
        let mruValues = this.getMRUList(mapName);
        this.addToArray(mruValues, entry, 10);
        this.setMRUItems(this.mruMap);
    }

    setMRUItems(mruMap: Map<string, string[]>): void {
        let req: UserSettingsRequestDTO = {
            "loginId": this.getUser().getUserData().loginId,
            "lData": JSON.stringify([...mruMap])
        };
        this.doPut<UserSettingsResponseDTO>("web/setMRUItems", req).pipe(map(response => response.body)).subscribe(() => true);
    }

    addToArray(arr: string[], val: string, limit: number): void {
        let idx = lodash.indexOf(arr, val);
        if (idx >= 0) {
            arr.splice(idx, 1);
        }
        arr.unshift(val);
        if (limit && limit > 0) {
            while (arr.length > limit) {
                arr.pop();
            }
        }
    }

    readMRUItems(): Promise<void> {
        let req: UserSettingsRequestDTO = {
            "loginId": this.getUser().getUserData().loginId,
            "lData": JSON.stringify([])
        };
        this.mruMapLoaded = true;
        return firstValueFrom(this.doPut<UserSettingsResponseDTO>("web/getMRUItems", req).pipe(map(response => response.body))).then(resp => {
            if (resp.ldata !== undefined && resp.ldata !== null && resp.ldata !== "") {
                let pairArray = JSON.parse(resp.ldata);
                for (let pair of pairArray) {
                    let rmap = this.mruMap.get(pair[0]);
                    if (!rmap) {
                        rmap = [];
                        this.mruMap.set(pair[0], rmap);
                    }
                    let copy = [...rmap];
                    rmap.splice(0, rmap.length);
                    copy.reverse();
                    pair[1].reverse();
                    for (let entry of pair[1]) {
                        this.addToArray(rmap, entry, 10);
                    }
                    for (let entry of copy) {
                        this.addToArray(rmap, entry, 10);
                    }
                }
            }
        });
    }

    getSFQuerySetup(): Observable<SFQuerySetupResponseDTO> {
        return this.doPut<SFQuerySetupResponseDTO>('sfquery/getSetup').pipe(map(response => response.body));
    }

    getSFSavedQueries() {
        return this.doPut<SFQueryGetSavedResponseDTO>('sfquery/getSavedQueries').pipe(map(response => response.body));
    }

    saveSFMachineQuery(params: SFQuerySaveMachineRequestDTO) {
        return this.doPut<SFQueryMachineResponseDTO>('sfquery/saveMachineQuery', params).pipe(map(response => response.body));
    }

    saveSFUserQuery(params: QuerySaveRequestDTO) {
        return this.doPut<QuerySaveResponseDTO>('sfquery/saveUserQuery', params).pipe(map(response => response.body));
    }

    deleteSFMachineQuery() {
        return this.doPut<SFQueryMachineResponseDTO>('sfquery/deleteMachineQuery').pipe(map(response => response.body));
    }

    getAllowedModules(params: AllowedModulesRequestDTO) {
        return this.doPut<AllowedModulesResponseDTO>("getAllowedModules", params);
    }

    getMenuGtAccessList(params: MenuItemAccessRequestDTO) {
        return this.doPut<MenuGtAccessListResponseDTO>('getmenugtaccesslist', params);
    }

    // Security Group List
    getSecurityGroupList(params: SecurityGroupListRequestDTO) {
        return this.doPut<SecurityGroupListResponseDTO>('getsecuritygrouplist', params);
    }

    copyMenuItemAccess(params: CopyMenuItemAccessRequestDTO) {
        return this.doPut<SuccessDTO>("ac/copyMenuItemAccess", params);
    }

    getMenuItemAccessList(params: MenuItemAccessRequestDTO) {
        return this.doPut<AcMenuItemListResponseDTO>('getmenuitemaccesslist', params);
    }

    saveMenuItemAccessList(params: SaveModuleAccessRequestDTO) {
        return this.doPut<MenuItemAccessSaveResponceDTO>('savemenuitemaccesslist', params);
    }

    //Md Manufacturing Plan Service

    saveUpdateManufacturingPlan(params: SaveUpdateManufacturingPlanRequestDTO) {
        return this.doPut<SaveUpdateManufacturingPlanResponseDTO>('gd/saveUpdateManufacturingPlan', params);
    }

    cancelManufacturingPlanRevision(params: CancelManufacturingaPlanRequestDTO) {
        return this.doPut<CancelManufacturingaPlanResponseDTO>("gd/cancelManufacturingPlanRevision", params);
    }

    applyPriorReleasedManufacturingPlan(params: ApplyPriorManufacturingPlanRequestDTO) {
        return this.doPut<ApplyPriorManufacturingPlanResponseDTO>("gd/applyPriorReleasedManufacturingPlan", params);
    }

    getGPlanningTypeList(params: GPlanningTypeRequestDTO) {
        return this.doPut<GPlanningTypeResponseListDTO>('gd/getGPlanningTypeList', params);
    }

    downloadMfgPlanReport(params: GetManufacturingPlanReportRequestDTO) {
        return this.doPutBlob("gd/getManufacturingPlanReport", params);
    }

    updateManufacturingPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<SaveUpdateManufacturingPlanResponseDTO>("gd/updateManufacturingPlan", params);
    }

    getManufacturingPlanRouteCode(params: GetRouteCodeByPlanRequestDTO) {
        return this.doPut<RoutingStepRelationResponseDTO>("gd/getRouteCodeByManufacturingPlan", params);
    }

    getRoutingData(params: RoutingDataRequestDTO) {
        return this.doPut<RoutingDataResponseDTO>("getRoutingData", params);
    }

    getManufacturingPlanQueryList(params: QueryRequestDTO) {
        return this.doPut<ManufacturingPlanQueryListResponseDTO>("gd/getManufacturingPlanQueryList", params);
    }

    getManufacturingPlan(params: ManufacturingPlanRequestDTO) {
        return this.doPut<ManufacturingPlanResponseDTO>("gd/getManufacturingPlan", params);
    }

    getManufacturingPlanForDashboard(params: BaseRequestDTO) {
        return this.doPut<ManufacturingPlanQueryListResponseDTO>("gd/getManufacturingPlanForDashBoard", params);
    }

    getSummaryChangesForPlan(params: GetSummeryChagesForPlanRequestDTO) {
        return this.doPut<GetSummeryChagesForPlanResponseDTO>("gd/getSummaryChangesForPlan", params);
    }

    getManufacturingPlanAudits(params: ManufacturingPlanAuditTrailRequestDTO) {
        return this.doPut<ManufacturingPlanAuditTrailResponseDTO>("gd/getManufacturingPlanAuditList", params);
    }

    saveUpdateApprovalComments(params: SavePlanApprovalCommentsRequestDTO) {
        return this.doPut<SavePlanApprovalCommentsRequestDTO>("gd/saveUpdateApprovalComments", params);
    }

    sortPlanApprovals(params: CreateUpdatePlanApprovalRequestDTO) {
        return this.doPut<CreateUpdatePlanApprovalRequestDTO>("gd/sortPlanApprovals", params);
    }

    readyForPlanApproval(params: UpdateReadyForApprovalStatusRequestDTO) {
        return this.doPut<UpdateReadyForApprovalStatusResponseDTO>("gd/readyForApproval", params);
    }

    cancelPlanApproval(params: CancelPlanApprovalRequestDTO) {
        return this.doPut<BaseDTO>("gd/cancelPlanApproval", params);
    }

    getMfgPlanByNumberAndRevision(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<SavePlanApprovalCommentsRequestDTO>("gd/getMfgPlanByNumberAndRevision", params);
    }

    getGAApprovals(params: GPlanApprListRequestDTO) {
        return this.doPut<GPlanApprListResponseDTO>('gd/getGPlanApprovalList', params);
    }

    createUpdatePlanApprovals(params: CreateUpdatePlanApprovalRequestDTO) {
        return this.doPut<CreateUpdatePlanApprovalRequestDTO>("gd/createUpdatePlanApprovals", params);
    }

    saveUpdateRouting(params: RoutingUpdateRequestDTO): Observable<HttpResponse<RoutingUpdateResponseDTO>> {
        return this.doPut<RoutingUpdateResponseDTO>('createSaveRoutingData', params);
    }

    reactivateRouting(params: RoutingUpdateRequestDTO) {
        return this.doPut<RoutingUpdateResponseDTO>('reactivateRouting', params);
    }

    applyRoutingOperationStepsForMfg(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<RoutingUpdateResponseDTO>("gd/applyRoutingOperationSteps", params);
    }

    removeRoutingFromPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<RoutingUpdateResponseDTO>("gd/removeRoutingFromPlan", params);
    }

    addRouteToPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<RoutingUpdateResponseDTO>("gd/addRouteToPlan", params);
    }

    getRoutingAuditList(params: RoutingListRequestDTO) {
        return this.doPut<RoutingAuditListResponseDTO>('getRoutingAuditList', params);
    }

    copyPlanRouteStepsForMfg(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.doPut<RoutingUpdateResponseDTO>("gd/copyPlanRouteSteps", params);
    }

    deleteAudit(params: AmDeleteScheduledAuditRequestDTO) {
        return this.doPut<AuditListResponseDTO>('audit/deleteScheduledAudit', params);
    }

    reactivateAudit(params: AmReactivateScheduledAuditRequestDTO) {
        return this.doPut<AuditListResponseDTO>('audit/reactivateScheduledAudit', params);
    }

    getAuditSchedulingTypeSelect(params: AuditSchedulingTypeRequestDTO) {
        return this.doPut<AmType[]>('audit/amSchedulingTypeSelect', params);
    }

    unlockAudit(params: AuditIdentificationRequestDTO | SaveAuditRequestDTO, cleanup: boolean): Observable<HttpResponse<AuditSaveResponseDTO>> | Observable<HttpResponse<RecordLockingResponseDTO>> {
        if (cleanup) {
            return this.doSyncPut<AuditSaveResponseDTO>('audit/unlockLogout', params);
        } else {
            return this.doPut<RecordLockingResponseDTO>('audit/unlock', params);
        }
    }

    reverseAudit(params: AmReverseAuditRequestDTO) {
        return this.doPut<AmReverseAuditResponseDTO>('audit/reverseAudit', params);
    }

    getSavedCustomElementDataForAm(params: AmCustomDataGetRequestDTO) {
        return this.doPut<AmCustomDataGetResponseDTO>('am/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForAm(params: AmCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('am/dataCapture/saveData', params);
    }

    updateSaveAmTypeRecord(params: AmTypeUpdateSaveRequestDTO) {
        return this.doPut<AmTypeUpdateSaveResponseDTO>('audit/updateSaveAmTypeRecord', params);
    }

    queryAuditList(params: QueryRequestDTO) {
        return this.doPut<AuditListResponseDTO>('audit/queryAuditList', params);
    }

    createOrUpdateAudit(params: CreateOrUpdateAuditRequestDTO) {
        return this.doPut<CreateOrUpdateAuditRequestDTO>('audit/createOrUpdateAuditRecord', params);
    }

    getAuditIdentificationData(params: AuditIdentificationRequestDTO) {
        return this.doPut<AuditIdentificationResponseDTO>('audit/getAuditIdentification', params);
    }

    saveAmAuditToCommodity(params: AmAuditToCommSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToCommSaveOrDeleteRequestDTO>('audit/saveAmAuditToCommodity', params);
    }

    deleteAmAuditToCommodity(params: AmAuditToCommSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToCommSaveOrDeleteRequestDTO>('audit/deleteAmAuditToCommodity', params);
    }

    saveAmAuditToPartNumber(params: AmAuditToPartNumberSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToPartNumberSaveOrDeleteRequestDTO>('audit/saveAmAuditToPartNumber', params);
    }

    deleteAmAuditToPartNumber(params: AmAuditToPartNumberSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToPartNumberSaveOrDeleteRequestDTO>('audit/deleteAmAuditToPartNumber', params);
    }

    savePartGroupList(params: AmAuditToPartGroupSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToPartGroupSaveOrDeleteRequestDTO>('audit/saveAmAuditToPartGroup', params);
    }

    deletePartGroupList(params: AmAuditToPartGroupSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToPartGroupSaveOrDeleteRequestDTO>('audit/deleteAmAuditToPartGroup', params);
    }

    saveProcessCodeList(params: AmAuditToProcessCodeSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToProcessCodeSaveOrDeleteRequestDTO>('audit/saveAmAuditToProcessCode', params);
    }

    deleteProcessCodeList(params: AmAuditToProcessCodeSaveOrDeleteRequestDTO) {
        return this.doPut<AmAuditToProcessCodeSaveOrDeleteRequestDTO>('audit/deleteAmAuditToProcessCode', params);
    }

    auditInitiate(params: AuditInitiateRequestDTO) {
        return this.doPut<CreateOrUpdateAuditRequestDTO>('audit/auditInitiate', params);
    }

    getAuditTypeList(params: AuditTypesRequestDTO) {
        return this.doPut<AmTypeListResponseDTO>('audit/getAvailableAuditTypes', params);
    }

    getAuditTypeHistory(params: AuditTypeHistoryRequestDTO) {
        return this.doPut<AmTypeListResponseDTO>('audit/getAuditTypeHistory', params);
    }

    getAmTypeToCaTypeList(params: AmTypeToCaTypeListRequestDTO) {
        return this.doPut<AmTypeToCaTypeListResponseDTO>('audit/getAmTypeToCaTypeList', params);
    }

    updateAmTypeToCaType(params: UpdateAmTypeToCaTypeRequestDTO) {
        return this.doPut<AmTypeToCaTypeListResponseDTO>('audit/updateAmTypeToCaType', params);
    }

    setAuditApproval(params: AmApprovalRequestDTO) {
        return this.doPut<AmApprovalResponseDTO>('audit/setApproval', params);
    }

    getAuditCriteria(params: SavedCriteriaListRequestDTO) {
        return this.doPut<SavedCriteriaListResponseDTO>('audit/getAuditResult', params);
    }

    addAuditResult(params: AuditResultAddRequestDTO) {
        return this.doPut<CriteriaDetailsResponseDTO>('audit/addAuditResult', params);
    }

    updateBlankResult(params: UpdateBlankResultRequestDTO) {
        return this.doPut<AuditSaveResponseDTO>('audit/updateBlankResult', params);
    }

    deleteBlankResult(params: DeleteBlankResultRequestDTO) {
        return this.doPut<SuccessDTO>('audit/deleteBlankResult', params);
    }

    getAmMemoText(params: MemoRequestDTO) {
        return this.doPut<MemoResponseDTO>('audit/memotext', params);
    }

    saveAuditCriteriaRow(params: UpdateCriteriaRequestDTO, hideLoadPanel: any) {
        return this.doPut<AuditSaveResponseDTO>('audit/updateCriteria', params, hideLoadPanel);
    }

    saveAuditRecord(params: SaveAuditRequestDTO, cleanup: boolean = false) {
        if (cleanup) {
            return this.doSyncPut<AuditSaveResponseDTO>('audit/cleanup', params);
        } else {
            return this.doPut<AuditSaveResponseDTO>('audit/save', params);
        }
    }

    reassignAudit(params: ReassignAuditRequestDTO) {
        return this.doPut<ReassignAuditResponseDTO>('audit/reassign', params);
    }

    createLinkedCA(params: CreateLinkedCAFromAMRequestDTO) {
        return this.doPut<CorrectiveActionResponseDTO>('ca/createLinkedCA', params);
    }

    saveCa6MPopupData(params: Ca6MPopupDataDTO) {
        return this.doPut<BaseDTO>("ca/saveCa6MPopupData", params);
    }

    getCa6MPopupData(params: CaClsLetterRequestDTO) {
        return this.doPut<Ca6MPopupDataDTO>("ca/getCa6MPopupData", params);
    }

    getMonthlyResultsLists(params: SupplierMonthlyResultRequestDTO) {
        return this.doPut<SupplierMonthlyResultResponseDTO>('SupplierPerformance/getMonthlyResults', params);
    }

    getMonthlyResultsByCalcTypeLists(params: SupplierMonthlyResultRequestDTO) {
        return this.doPut<SupplierMonthlyResultResponseDTO>('SupplierPerformance/getMonthlyResultsByCalcType', params);
    }

    saveOrUpdateCommonCalibration(params: GtCommCritRequestDTO) {
        return this.doPut<GtCommCritResponseDTO>("cm/saveOrUpdateCommonCalibration", params);
    }

    deleteCommonCalibration(params: GtCommCritRequestDTO) {
        return this.doPut<GtCommCritResponseDTO>("cm/deleteGtCommCrit", params);
    }

    getGtCriteriaReqToolList(params: GtCriteriaReqToolListRequestDTO) {
        return this.doPut<GtCriteriaReqToolListResponseDTO>("gt/getGtCriteriaReqToolList", params);
    }

    getCommonCalibrationHist(params: GtCommCritHistRequestDTO) {
        return this.doPut<GtCommCritHistResponseListDTO>("cm/getCommonCalibrationHist", params);
    }

    deleteWorkOrderData(params: WorkOrderQueryRequestDTO) {
        return this.doPut<BaseDTO>('deleteWorkOrderData', params);
    }

    getWOQueryResult(params: WorkOrderQueryRequestDTO) {
        return this.doPut<WorkOrderQueryResponseDTO>('getWOQueryResult', params);
    }

    getWOQueryResultWithPagination(params: WorkOrderQueryRequestDTO) {
        return this.doPut<WorkOrderQueryResponseDTO>('getWOQueryResultWithPagination', params);
    }

    getSfeWorkOrderPriorityList(params: BaseRequestDTO) {
        return this.doPut<GetSfeWorkOrderPriorityListResponseDTO>("getSfeWorkOrderPriorityList", params);
    }

    saveOrUpdateWorkOrderData(params: SaveWorkOrderDataRequestDTO) {
        return this.doPut<SaveWorkOrderResponseDTO>('saveOrUpdateWorkOrderData', params);
    }

    getPreWOQueryData(params: WorkOrderQueryRequestDTO) {
        return this.doPut<WorkOrderPreQueryResponseDTO>('getPreWOQueryData', params);
    }

    getWorkOrderAssociatedPlan(params: WorkOrderAssociatedPlanRequestDTO) {
        return this.doPut<WorkOrderAssociatedPlanResponseDTO>('wo/getWorkOrderAssociatedPlan', params);
    }

    massUpdateWorkOrderSfePriority(params: MassUpdateOrSaveSfePriorityRequsetDTO) {
        return this.doPut<MassUpdateOrSaveSfePriorityResponseDTO>('wo/massUpdateSaveSfePriority', params);
    }

    getWoPickList(params: WoPickListRequestDTO) {
        return this.doPut<WoPickListResponseDTO>('wo/getWoPickList', params);
    }

    getWoBOM(params: WoBOMRequestDTO) {
        return this.doPut<WoBOMResponseDTO>('wo/getWoBOM', params);
    }

    updateSaveSfePriority(params: UpdateOrSaveSfePriorityRequestDTO) {
        return this.doPut<SfePriorityResponseDTO>("updateSaveSfePriority", params);
    }

    updateWorkOrder(params: SaveWorkOrderDataRequestDTO) {
        return this.doPut<SaveWorkOrderResponseDTO>('updateWorkOrder', params);
    }

    getWoApprovalValidationResult(params: WorkOrderApprovalValidationRequestDTO) {
        return this.doPut<WorkOrderApprovalValidationResponseDTO>("wo/workOrderApprovalValidate", params);
    }

    updateRiIdentificationRecord(params: RIIdentificationRecordDTO) {
        return this.doPut<RIIdentificationRecordDTO>("ri/updateRiIdentRecord", params);
    }

    createRiIdentificationRecord(params: RIIdentificationRecordDTO) {
        return this.doPut<RIIdentificationRecordDTO>('ri/createRiIdentRecord', params);
    }

    saveRITransactList(params: RITransactListRequestDTO) {
        return this.doPut<RITransactListResponseDTO>("ri/saveRiTransactList", params);
    }

    getRiCriteriaList(params: RICriteriaRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>("ri/getRiCriteriaList", params);
    }

    deleteOrReactivateRiRecord(params: RiRecordDeleteRequestDTO) {
        return this.doPut<BaseDTO>("ri/deleteOrReactivateRiRecord", params);
    }

    riGetRiFirstArticle(params: RICriteriaAuxRequestDTO) {
        return this.doPut<RIFirstArticleResponseDTO>("ri/getRiFirstArticle", params);
    }

    riSaveRiFirstArticle(params: RIFirstArticleRequestDTO) {
        return this.doPut<RIFirstArticleResponseDTO>("ri/saveRiFirstArticle", params);
    }

    riGetPurchasingDetail(params: RICriteriaAuxRequestDTO) {
        return this.doPut<RIPurchaseDetailResponseDTO>('ri/getPurchasingDetail', params);
    }

    riReverseRiRecord(params: RIIdentificationRequestDTO) {
        return this.doPut<RIIdentificationRecordDTO>('ri/reverseRiRecord', params);
    }

    saveRiResult(params: RiResultSaveRequestDTO) {
        return this.doPut<RiResultSaveResponseDTO>('ri/saveRiResult', params);
    }

    getAssociatedSupplierSubtiersList(request: AssociatedSubTierListRequestDTO) {
        return this.doPut<AssociatedSubTierListResponseDTO>('ri/getAssociatedSupplierSubtiersList', request);
    }

    getSIConfig(params: SiCreateBeginRequestDTO) {
        return this.doPut<SiCreateBeginResponseDTO>('Si/createBegin', params);
    }

    getWorkOrderNotes(params: WorkOrderNotesRequestDTO) {
        return this.doPut<WorkOrderNotesResponseDTO>('wo/getWorkOrderNotes', params);
    }

    updateWorkOrderNotes(params: WorkOrderNotesRequestDTO) {
        return this.doPut<WorkOrderNotesResponseDTO>('wo/updateWorkOrderNotes', params);
    }

    getOperationNotes(params: SFEOperationNotesRequestDTO) {
        return this.doPut<SFEOperationNotesResponseDTO>('sf/getOperationNotes', params);
    }

    getAllRoutingOpCodes(params: BaseRequestDTO) {
        return this.doPut<RoutingOpResponseDTO>('getAllRoutingOpCodes', params);
    }

    getWoOpStepRel(params: WoOpStepRelRequestDTO) {
        return this.doPut<WoOpStepRelResponseDTO>('wo/getWoOpStepRel', params);
    }

    validatePartNumAndPopulateData(params: validatePartNumAndPopulateRequestDTO) {
        return this.doPut<validatePartNumAndPopulateResponseDTO>('wo/validatePartNumAndPopulate', params);
    }

    getSfePriority(params: GetSfePriorityRequestDTO) {
        return this.doPut<SfePriorityResponseDTO>("getSfePriority", params);
    }

    deleteSfePriority(params: UpdateOrSaveSfePriorityRequestDTO) {
        return this.doPut<BaseDTO>("deleteSfePriority", params);
    }

    deleteIpRecord(params: IpRecordDeleteRequestDTO) {
        return this.doPut<BaseDTO>("IPInspection/deleteIpRecord", params);
    }

    getProcessCodeByOperationStep(params: GProcessCodeByOperationRequestDTO) {
        return this.doPut<GProcessCodeResponseDTO>('ip/getProcessCodeByOperationStep', params);
    }

    listSpcCriteria(params: SpcCriteriaListRequestDTO) {
        return this.doPut<SpcCriteriaListResponseDTO>('spc/listCriteria', params);
    }

    validateUserSkillLevelForOperation(params: TestInspectListRequestDTO) {
        return this.doPut<ValidateUserSkillsResponseDTO>('validateUserSkillLevelForOperation', params);
    }

    getWitnessTransList(params: SFEWitnessTransRequestDTO) {//not used, for later witness work.
        return this.doPut<SFEWitnessTransResponseDTO>('sf/witnessTransList', params);
    }

    saveSFEWitnessData(params: SFEWitnessTransSaveRequestDTO) {
        return this.doPut<WitnessCompletionResponseDTO>('sf/saveWitnessTrans', params);
    }

    getOpNonWitnessedAsssignedSN(params: SFEWitnessTransRequestDTO) {
        return this.doPut<SerialListResponseDTO>('sf/OperationNotWitnessedAssignedSNList', params);
    }

    getOpWitnessedComplete(params: SFEWitnessTransRequestDTO) {
        return this.doPut<SuccessDTO>('sf/checkOpWitnessedComplete', params);
    }

    getOpNonWitnessedSn(params: SFEWitnessTransRequestDTO) {
        return this.doPut<SerialListResponseDTO>('sf/OperationNotWitnessedSNList', params);
    }

    getOpWitnessTransList(params: SFEWitnessTransRequestDTO) {
        return this.doPut<SFEWitnessTransResponseDTO>('sf/getOpWitnessTransList', params);
    }

    getOpWitnessTransListWithLoginIdDetails(params: SFEWitnessTransRequestDTO) {
        return this.doPut<SFEWitnessTransResponseDTO>('sf/getOpWitnessTransListWithLoginIdDetails', params);
    }

    updateOperationNotes(params: SFEUpdateOperationNotesRequestDTO) {
        return this.doPut<SFEUpdateOperationNotesRequestDTO>('sf/updateOperationNotes', params);
    }

    getSavedCustomElementDataForSn(params: CustomElementGetSaveDataRequestDTO) {
        return this.doPut<CustomElementGetSaveDataResponseDTO>('sn/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForSn(params: CustomElementSaveRequestDto) {
        return this.doPut<CustomElementSaveResponseDTO>('sn/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForSnAll(params: CustomElementGetSaveDataRequestDTO) {
        return this.doPut<CustomElementGetSaveDataResponseDTO>('sn/dataCapture/getSavedDataAll', params);
    }

    getMinStepSn(params: MinStepSnRequestDTO) {
        return this.doPut<MinStepSnResponseDTO>('sf/getMinStepSn', params);
    }

    getWorkOrderOperationStep(params: MinStepSnRequestDTO) {
        return this.doPut<GWorkOrderOperationSteps>('sf/getWorkOrderOperationStep', params);
    }

    startWorkOrderOperation(qryParms: UpdateWorkOrderOperationStepsRequestDTO) {
        return this.doPut<BaseDTO>('sf/startWorkOrderOperation ', qryParms);
    }

    reverseOperationStatus(params: UpdateWorkOrderOperationStepsRequestDTO) {
        return this.doPut<ReverseOpStatusResponseDTO>('sf/reverseWorkOrderOperation', params);
    }

    getSFEInstructionData(params: SFEInstructionDataRequestDTO) {
        return this.doPut<SFEInstructionDataResponseDTO>('sf/getInstructionData', params);
    }

    getTraceableConfigList(params: TcListRequestDTO) {
        return this.doPut<TcConfigListResponseDTO>('tc/list', params);
    }

    deletePieceData(params: DeletePieceDataRequestDTO) {
        return this.doPut<DeletePieceDataResponseDTO>('sn/dataCapture/deletePieceData', params);
    }

    getSavedCustomDataForAllRevision(params: CustomElementGetSaveDataRequestDTO) {
        return this.doPut<CustomElementGetSaveDataResponseDTO>('sn/dataCapture/getSavedCustomDataForAllRevision', params);
    }

    saveOrUpdateActionItem(params: ActionItemSaveUpdateRequestDTO) {
        return this.doPut<ActionItemSaveUpdateResponseDTO>('sf/saveOrUpdateActionItem', params);
    }

    getActionItemHistory(params: ActionItemHistoryRequestDTO) {
        return this.doPut<ActionItemHistoryResponseDTO>('sf/getActionItemHistory', params);
    }

    getTimeLapseOperationData(params: TimeLapseOperationDataRequestDTO) {
        return this.doPut<TimeLapseOperationDataForAllBatchesResponseDTO>('sf/getTimeLapseOperationData', params);
    }

    getTimeLapseWarningData(params: TimeLapseWarningDataRequestDTO) {
        return this.doPut<TimeLapseWarningDataResponseDTO>('sf/getTimeLapseWarningData', params);
    }

    getLowerLevelTransactionTypeList(params: BaseRequestDTO) {
        return this.doPut<TCMAllocationStatusListResponseDTO>("sf/getTransactionTypeList", params);
    }

    getLowerLevelTransactMaterialGridData(params: SFELowerLevelTransactMaterialGridDataRequestDTO) {
        return this.doPut<SFELowerLevelTransactMaterialGridDataResponseDTO>("sf/getLowerLevelTransactMaterialGridData", params);
    }

    updateLotTransactionRecord(params: UpdateLotTransactionRecordRequestDTO) {
        return this.doPut<BaseDTO>("sf/updateLotTransactionRecord", params);
    }

    updateSnTransactionRecord(params: UpdateSnTransactionRecordRequestDTO) {
        return this.doPut<BaseDTO>("sf/updateSnTransactionRecord", params);
    }

    createOutboundRecordNonTcm(params: OutboundRecordCreationNonTcmReqDTO) {
        return this.doPut<BaseDTO>("sfe/outboundRecordCreationNonTcm", params);
    }

    createOrUpdateGWorkOrdersPickListRecord(params: UpdateGWorkOrdersPickListRequestDTO) {
        return this.doPut<BaseDTO>("sf/updateGWorkOrdersPickList", params);
    }

    getSfeBatchRecords(params: GetSfeBatchRecordsRequestDTO) {
        return this.doPut<GetSfeBatchRecordsResponseDTO>('sf/getSfeBatchRecords', params);
    }

    overrideDataSegment(params: DataSegmentOverrideRequestDTO) {
        return this.doPut<BaseDTO>('sf/dataSegmentOverride', params);
    }

    getDataSegmentOverrideList(params: DataSegmentOverrideRequestDTO) {
        return this.doPut<DataSegmentOverrideResponseDTO>('sf/getDataSegmentOverride', params);
    }

    getAllCustomElementsInBatch(params: GetCustomElementsInBatchRequestDTO) {
        return this.doPut<GetCustomElementsInBatchResponseDTO>('dataCapture/getAllElementsForABatch', params);
    }

    validateLowerTcForSingleUseItemNumber(params: ValidateInventoryForSingleUseItemNumberRequestDTO) {
        return this.doPut<ValidateInventoryForSingleUseItemNumberResponseDTO>('tc/validateLowerTcForSingleUseItemNumber', params);
    }

    setSelectedWorkOrderData(data: ShopFloorWorkOrderItem): void {
        this.selectedWorkOrderData = data;
    }

    getSelectedWorkOrderData(): ShopFloorWorkOrderItem {
        return this.selectedWorkOrderData;
    }

    setPreventionMessageForLessSerialCallback(fn: (...args: any[]) => string): void {
        this.preventionMessageForLessSerialCallback = fn;
    }

    getPreventionMessageForLessSerialCallback(): (...args: any[]) => string {
        return this.preventionMessageForLessSerialCallback;
    }

    setNcData(result: NonconformanceDTO): void {
        this.ncData = result;
    }

    getNcData(): NonconformanceDTO {
        return this.ncData;
    }

    setCurrentOperationInfo(data: ShopFloorOperationInfo): void {
        this.currentOperationInfo = data;
    }

    getCurrentOperationInfo(): ShopFloorOperationInfo {
        return this.currentOperationInfo;
    }

    saveSFSessionVars(params: UserSettingsRequestDTO) {
        return this.doPut<UserSettingsResponseDTO>('sf/setSessionVars', params);
    }

    getOperationsList(params: WorkOrderOperationRequestDTO) {
        return this.doPut<WorkOrderOperationsListResponseDTO>('getWorkOrderOperationsList', params);
    }

    saveSkillOverride(params: SkillLevelOverrideDTO) {
        return this.doPut<BaseDTO>('saveSkillOverride', params);
    }

    getAssignedSerialNumbersForWorkOrder(params: SerialNumberByStepRequestDTO) {
        return this.doPut<AssignedSerialNumberForWorkOrderResponseDTO>('sf/getAssignedSerialNumbersForWO', params);
    }

    getSnTransHistForWoStep(params: GetGSerialAssignRecordsRequestDTO) {
        return this.doPut<SnTransHistReponseDTO>('getSnTransHistForWoStep', params);
    }

    getShopRecordToolsData(params: SFEToolUsageRequestDTO) {
        return this.doPut<SFEToolUsageResponseDTO>('sf/shopRecordTools', params);
    }

    validateToolNumber(toolNum: string, gageValidate: string, preventInactiveRecords?: boolean) {
        const params: ToolNumberEnteredValidateRequestDTO = {
            "toolNum": toolNum,
            "gageValidate": gageValidate,
            "businessUnit": this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "preventInactiveRecords": preventInactiveRecords
        };
        return this.doPut<ToolNumberEnteredValidateResponseDTO>('tools/validateToolNumberEntered', params, false);
    }

    sfeSaveTool(params: SFEToolUsageDTO) {
        return this.doPut<SFEToolUsageSaveResponseDTO>('sf/saveTool', params, true);
    }

    sfeDeleteTool(params: SFEToolUsageDTO) {
        return this.doPut<BaseDTO>('sf/deleteTool', params, true);
    }

    getSFEAssetUsageData(params: SFEToolUsageRequestDTO) {
        return this.doPut<SFEToolUsageResponseDTO>('sfe/getSFEAssetUsageTool', params);
    }

    saveSFEAssetuUsageTool(params: SFEToolUsageDTO) {
        return this.doPut<SFEToolUsageSaveResponseDTO>('sfe/saveAssetUsageTool', params, true);
    }

    deleteSFEAssetUsageTool(params: SFEToolUsageDTO) {
        return this.doPut<SFEToolUsageSaveResponseDTO>('sfe/deleteAssetUsageTool', params, true);
    }

    getCustomDataCalcRunTimeDataForSn(params: GetCustomDataCalcRunTimeDataForSnRequestDTO) {
        return this.doPut<GetCustomDataCalcRunTimeDataForSnResponseDTO>('sn/dataCapture/getCustDataCalcRunTimeForSn', params);
    }

    getTraceabilityValidationResult(params: SFETraceabilityValidationRequestDTO) {
        return this.doPut<SFETraceabilityValidationResponseDTO>('sfe/getTraceabilityValidationResult', params);
    }

    updateWoOperationStepMfgPctUpdate(params: WoOperationStepUpdateRequestDTO) {
        return this.doPut<WorkOrderOperationsListResponseDTO>("sf/updateWoOperationStepMfgPctUpdate", params);
    }

    updateCompletionQuantities(params: WoOperationStepCompletionQtyUpdateRequestDTO) {
        return this.doPut<WoOperationStepCompletionQtyUpdateResponseDTO>('sf/woOperationStepCompletionQtyUpdate', params);
    }

    woCloseValidation(params: WorkOrderCompleteRequest) {
        return this.doPut<WorkOrderCompleteResponse>('wo/integration/WOComplete', params);
    }

    completeWorkOrderAfterCompeteAllWoSteps(params: WoOperationStepCompletionQtyUpdateRequestDTO) {
        return this.doPut<WoOperationStepCompletionQtyUpdateResponseDTO>('sf/completeWorkOrderAfterCompeteAllWoSteps', params);
    }

    getGUiAssetSpecData(params: GetGUiAssetSpecDataRequestDTO) {
        return this.doPut<GetGUiAssetSpecDataResponseDTO>('sn/dataCapture/getGUiAssetSpecData', params);
    }

    saveCustomElementsInBatches(params: CustomElementsSaveInBatchRequestDTO) {
        return this.doPut<CustomElementsSaveInBatchResponseDTO>('sn/dataCapture/saveDataInBatches', params);
    }

    getBatchRecordsByPks(params: GetSfeBatchesByPksRequestDTO) {
        return this.doPut<GetSfeBatchRecordsByPksResponseDTO>('sf/getBatchRecordsByPks', params);
    }

    applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params: ApplyCustomElementChangesToAllBatchInAGroupRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('sn/dataCapture/applyCustomChangesToAllBatchInGroupFromShopData', params);
    }

    getMaterialAllocationListWithBlankDataSegment(params: GetMaterialAllocationListRequestDTO) {
        return this.doPut<GetMaterialAllocationListResponseDTO>('im/getMaterialAllocationListWithBlankDataSegment', params);
    }

    saveMaterialAllocationListForDataSegment(params: CureMaterialAllocationRecordRequestDTO) {
        return this.doPut<BaseDTO>("im/saveMaterialAllocationListForDataSegment", params);
    }

    sfeCureMaterialAllocationRecord(params: CureMaterialAllocationRecordRequestDTO) {
        return this.doPut<BaseDTO>('im/sfeCureMaterialAllocationRecord', params);
    }

    getUserPref(params: UserSettingsRequestDTO) {
        return this.doPut<UserSettingsResponseDTO>('web/getUserPreferences', params);
    }

    getConfigurationPartRev(params: UpperLowerPartRevRequestDTO) {
        return this.doPut<UpperLowerPartRevResponseDTO>('tc/getConfigurationPartRev', params);
    }

    saveCustomDataCalcRunTimeDataForSn(params: SaveCustomDataCalcRunTimeForSnRequestDTO) {
        return this.doPut<SaveCustomDataCalcRunTimeForSnResponseDTO>('sn/dataCapture/saveCustDataCalcRunTimeForSn', params);
    }

    getInventoryList(params: TCMInventoryFindFormQueryRequestDTO) {
        return this.doPut<TCMInventoryListDTO>('tcm/getInventoryList', params);
    }

    lookupLotCode(params: TraceableConfigurationLotCodeRequestDTO, hideLoadPanel: boolean = false) {
        return this.doPut<TraceableConfigurationLotCodeResponseDTO>('traceableConfiguration/lookupLotCode', params, hideLoadPanel);
    }

    validateRecordAssetNumber(params: RecordAssetNumberValidationRequestDTO) {
        return this.doPut<BaseDTO>('sf/validateRecordAssetInput', params);
    }

    validateAllRecordAssetElementData(params: ValidateAllRecordAssetElementDataRequestDTO) {
        return this.doPut<BaseDTO>('sf/validateAllRecordAssetElementData', params);
    }

    checkEligibilityToShowRevisionChangeWarning(params: SFEInstructionDataRequestDTO) {
        return this.doPut<CommonBooleanResponseDTO>('sf/checkEligibilityToShowRevisionChangeWarning', params);
    }

    saveRevisionWarningAcknowledgment(params: SFEInstructionDataRequestDTO) {
        return this.doPut<CommonBooleanResponseDTO>('sf/saveRevisionWarningAcknowledgment', params);
    }

    materialAllocationCureValidate(params: WoOperationStepCompletionQtyUpdateRequestDTO) {
        return this.doPut<MatAllocCureValidationForWoResponseDTO>('sf/validateMaterialCureForWorkOrder', params);
    }

    getAllOpenGroupsByBusinessUnit(params: BaseRequestDTO) {
        return this.doPut<GetAllOpenGroupsResponseDTO>('sf/getAllOpenGroupsByBu', params);
    }

    getSfeGroupManagemenWoListing(params: GetGroupManagementWoListRequestDTO) {
        return this.doPut<GetGroupManagementWoListResponseDTO>('sf/getGroupManagementWoListing', params);
    }

    getSfeInstructionDataForGroupManagement(params: SfeInstructionDataForGroupManagementRequestDTO) {
        return this.doPut<SfeInstructinoDataForGroupManagementResponseDTO>('sf/getInstructionDataForGroupManagement', params);
    }

    groupManagementSetWorkingQuantity(params: SfeSetWorkingQuantityRequestDTO) {
        return this.doPut<SfeSetWorkingQuantityResponseDTO>('sf/setWorkingQuantity', params);
    }

    deleteSfeWorkOrderGroupRow(params: SfeWorkOrderGroupDeleteRequestDTO) {
        return this.doPut<BaseDTO>('sf/deleteSfeWorkOrderGroupRow', params);
    }

    createSfeWorkOrderGroups(params: SfeWorkOrderGroupsCreateRequestDTO) {
        return this.doPut<SfeWorkOrderGroupsCreateResponseDTO>('sf/createSfeWorkOrderGroups', params);
    }

    getSavedElementDataForMultipleSn(params: CustomElementGetSaveDataForMultipleStepsRequestDTO) {
        return this.doPut<CustomElementGetSaveDataForMultipleStepsResponseDTO>('sn/dataCapture/getSavedDataForMultipleSteps', params);
    }

    saveSfeGroupNotes(params: SaveSfeGroupNotesRequestDTO) {
        return this.doPut<SfeWorkOrderGroupsCreateResponseDTO>('sf/saveSfeGroupNotes', params);
    }

    getCustomElementsFromBothOpAndSpecInst(params: SFEInstructionDataRequestDTO) {
        return this.doPut<GetCustomElementsFromBothOpAndSpecInstResponseDTO>('sf/getCustomElementsFromBothOpAndSpecInst', params);
    }

    getOriginalOperationGridData(): ShopFloorWorkOrderStep[] {
        return this.originalOperationGridData;
    }

    setOriginalOperationGridData(data: ShopFloorWorkOrderStep[]): void {
        this.originalOperationGridData = data;
    }

    unlockBatchRecord(params: SfeBatchLockRequestDTO, cleanup: boolean = false, hideLoadPanel?: boolean) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('sf/unlockBatchRecord', params, hideLoadPanel);
        } else {
            return this.doPut<RecordLockingResponseDTO>('sf/unlockBatchRecord', params, hideLoadPanel);
        }
    }

    lockBatchRecord(params: SfeBatchLockRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('sf/lockBatchRecord', params, true);
    }

    getSfeMultipleOperationClockOnWarningData(params: SFEClockRequestDTO) {
        return this.doPut<GetSfeMultipleOperarionClockWarningDataResponseDTO>('sf/getMultipleOperationClockWarningData', params);
    }

    getBatchInformationForWorkOrders(params: BatchInformationForWorkOrdersRequestDTO) {
        return this.doPut<SFEWorkOrderListResponseDTO>('sf/getBatchInformationForWorkOrders', params);
    }

    validateOperationCodeForGroupCreation(params: OperationCodeRequestDTO) {
        return this.doPut<GetOperationRecordResponseDTO>('sf/validateOperationCodeForGroupCreation', params);
    }

    getOpAndWoSpecificStepsListForGroupCreation(params: GetOpStepsInfoListForGroupCreationRequestDTO) {
        return this.doPut<GetOpStepsInfoListForGroupCreationResponseDTO>('sf/getOpAndWoSpecificStepsListForGroupCreation', params);
    }

    getSfeOperationQuickGridData() {
        return this.sfeOperationQuickGridData;
    }

    setSfeOperationQuickGridData(data) {
        this.sfeOperationQuickGridData = data;
    }

    getSFSessionVars(params: UserSettingsRequestDTO) {
        return this.doPut<UserSettingsResponseDTO>('sf/getSessionVars', params);
    }

    changeWorkOrderStatusToWIPIfRel(params: GetWorkOrderOperationStepsForMassUpdateRequestDTO) {
        return this.doPut<BaseDTO>('sf/changeWorkOrderStatusToWIPIfRel', params);
    }

    getSFEWorkOrderList(params: QueryRequestDTO) {
        return this.doPut<SFEWorkOrderListResponseDTO>('sf/getWorkOrderList', params);
    }

    getSFETraceableItemList(params: QueryRequestDTO) {
        return this.doPut<SFETraceableItemListResponseDTO>('sf/getTraceableItemList', params);
    }

    getSpecificWOStatus(workOrder: string, operationCode: string, stepOrder: string, subStepOrder: string, serials: string[], partNum: string, isSerialized: boolean) {
        const userData = this.getUser().getUserData();
        const request: WOStatusRequestDTO = {
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "orderNum": workOrder,
            "operation": operationCode,
            "stepOrder": stepOrder,
            "subStepOrder": subStepOrder,
            "serials": serials,
            "partNum": partNum,
            "isSerialized": isSerialized
        };
        return this.doPut<WOStatusResponseDTO>('getWOStatus', request);
    }

    ipCheckSkipLotRecord(params: IpCheckSkipLotRecordRequestDTO) {
        return this.doPut<IpSkipLotSaveUpdateRequestResponseDTO>('ip/ipCheckSkipLotRecord', params);
    }

    updateIpRecord(params: IPInspectionResponseDTO) {
        return this.doPut<IPInspectionResponseDTO>('ip/update', params);
    }

    getIpFaiDetailList(params: IpFaiDetaillistRequestDTO) {
        return this.doPut<IpFaiDetaillistResponseDTO>('IPInspection/getIpFaiDetailList', params);
    }

    getAttachment(params: AttachmentRequestDTO) {
        return this.doPut<AttachmentResponseDTO>('getAttachment', params);
    }

    ipDeleteCriteria(params: DeleteInspectionRowRequestDTO) {
        return this.doPut<DeleteInspectionRowRequestDTO>('IPInspection/delete', params);
    }

    ipSaveTool(params: IpToolUsageDTO) {
        return this.doPut<IpToolUsageSaveResponseDTO>('IPInspection/saveTool', params, true);
    }

    ipDeleteTool(params: IpToolUsageDTO) {
        return this.doPut<BaseDTO>('IPInspection/deleteTool', params, true);
    }

    ipInspectionSave(params: SaveInspectionRowRequestDTO) {
        return this.doPut<SaveInspectionRowRequestDTO>('IPInspection/save', params);
    }

    getSingleCommonCriteriaLookup(qryParms: SingleCommonCriteriaLookupRequestDTO) {
        return this.doPut<SingleCommonCriteriaLookupResponseDTO>('singleCommonCriteriaLookup', qryParms);
    }

    addIpCommonCriteria(params: AddCommonCriteriaRequestDTO) {
        return this.doPut<InsertCommonCriteriaResponseDTO>('ipInspection/addCommonCriteria', params);
    }
    getCustomDataCalcRunTimeData(params: GetCustomDataCalcRunTimeDataRequestDTO) {
        return this.doPut<GetCustomDataCalcRunTimeDataResponseDTO>('ip/getCustomDataCalcRunTimeData', params);
    }

    saveIpNumCustomDataCalcHist(params: SaveIpNumCustDataCalcHistRequestDTO) {
        return this.doPut<SaveIpNumCustDataCalcHistResponseDTO>('ip/saveIpNumCustomDataCalcHist', params);
    }

    modifyBlankIpCriteria(params: IpBlankCritRequestDTO) {
        return this.doPut<IpCriteriaListResponseDTO>('ip/modifyBlankIpCrit', params);
    }
    getIpInspectList(params: InspectListRequestDTO) {
        return this.doPut<InspectListResponseDTO>('IPInspectList', params);
    }
    queryIPInspectList(params: QueryRequestDTO) {
        return this.doPut<InspectListResponseDTO>('ip/queryIPInspectList', params);
    }
    getTotalNcQtyForLinkedNC(params: GetTotalNcQtyForLinkedNCRequestDTO) {
        return this.doPut<GetTotalNcQtyForLinkedNCResponseDTO>('nc/getTotalNcQtyForLinkedNC', params);
    }

    getIpNcHistory(params: IpNcHistoryRequestDTO) {
        return this.doPut<IpNcHistoryResponseDTO>('IPInspection/getIpNcHistory', params);
    }

    getNonconformListByWorkorder(params: NonconformListByWorkorderRequestDTO) {
        return this.doPut<NonconformListByWorkorderResponseDTO>('nc/getNonconformListByWorkorder', params);
    }

    getNonconformList(params: NonconformListRequestDTO) {
        return this.doPut<NonconformListResponseDTO>('nc/getNonconformList', params);
    }

    getConfigurationForNonTraceableIP(params: TcGetLowerRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/getConfigurationForNonTraceableIP', params);
    }

    getOpenNcData(params: NonconformanceListRequestDTO) {
        // request: NonconformanceListRequestDto;
        //request = new NonconformanceListRequestDto();
        // request.orderNum = orderNum;
        // request.serialNumber = serialNumber;
        // request.businessUnit = businessUnit;
        // request.masterBusinessUnit = this.getUser().getUserData().masterBusinessUnit;

        return this.doPut<NonconformanceListResponseDTO>('getOpenNcData', params, true);
    }

    saveOrUpdateSpcSession(params: SpcSessionUpdateRequestDTO) {
        return this.doPut<SpcSessionUpdateResponseDTO>('spc/updateSaveSession', params);
    }

    registerSpcNumResults(params: SpcNumResultsRegisterRequestDTO) {
        return this.doPut<SpcNumResultsRegisterResponseDTO>('spc/registerNumResults', params);
    }

    registerSpcNumResult(params: SpcNumResultRegisterRequestDTO) {
        return this.doPut<SpcNumResultRegisterResponseDTO>('spc/registerNumResult', params);
    }

    getSpcSetup(params: SpcSetupListRequestDTO) {
        return this.doPut<SpcSetupListResponseDTO>('spc/getSpcSetup', params);
    }

    getTraceHistoryList(params: IPInspectionTraceHistRequestDTO) {
        return this.doPut<IPInspectionTraceHistListResponseDTO>('ip/getTraceHistoryList', params);
    }
    checkSerialsForNcHoldStatus(params: NcWorkflowHoldStatusRequestDTO) {
        return this.doPut<NcWorkflowHoldStatusResponseDTO>('nc/checkSerialsForNcHoldStatus', params);
    }

    createTc(params: TcCreateRequestDTO) {
        return this.doPut<TcCreateResponseDTO>('tc/create', params);
    }

    findFaiIpRecords(params: IPFaiRecordRequestDTO) {
        return this.doPut<IpFaiDetaillistResponseDTO>('ip/findFaiRecord', params);
    }

    getIPInspectListForPartNumber(partNumber: string) {
        const params: InspectListRequestForPartNumberDTO = {
            "partNumber": partNumber
        };
        return this.doPut<InspectListResponseDTO>('ip/getIPInspectListForPartNumber', params, true);
    }

    getNCListForPartNumber(partNumber: string, isShowLimitedRecord?: boolean, ncStatus?: string, serialList?: string[]) {
        const params: NonconformanceListRequestDTO = {
            "partNum": partNumber,
            "businessUnit": this.getUser().getUserData().businessUnit,
            "masterBusinessUnit": this.getUser().getUserData().masterBusinessUnit,
            "showLimitedRecord": isShowLimitedRecord,
            "ncStatus": ncStatus,
            "serialsList": serialList
        };
        return this.doPut<NonconformanceListResponseDTO>('getNonconformanceList', params, true);
    }

    getWorkOrderSerialList(params: IPWorkOrderSerialListRequestDTO) {
        return this.doPut<SerialMapDTO>('ip/woSerialList', params);
    }

    getNotCompleteSnOperations(params: WorkOrderSnOperationsListRequestDTO) {
        return this.doPut<WorkOrderSnOperationsListResponseDTO>('sf/getNoncompleteSnOperations', params);
    }

    getSerialDispositionFail(params: SerialDispositionRequestDTO) {
        return this.doPut<SerialListResponseDTO>('serial/dispositionFail', params);
    }

    getSavedCustomElementDataForIp(params: IpCustomDataGetRequestDTO) {
        return this.doPut<IpCustomDataGetResponseDTO>('ip/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForIp(params: IpCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('ip/dataCapture/saveData', params);
    }

    getAutoFillingInspectionProcessCodes(params: AutoFillInspectionProcessCodeRequestDTO) {
        return this.doPut<GetProcessCodesResponseDTO>('ip/getAutoFillingInspectionProcessCodes', params);
    }

    getItemMasterHoldList(params: ItemMasterHoldRequestDTO) {
        return this.doPut<ItemMasterHoldListResponseDTO>('itemMaster/getItemMasterHoldList', params);
    }

    getIpInspectionDetails(qryParms: IPInspectDetailRequestDTO) {
        return this.doPut<IPInspectionResponseDTO>('ip/inspectDetail', qryParms);
    }

    loadIpAttachments(qryParms: IPInspectionResponseDTO) {
        return this.doPut<IPInspectionResponseDTO>('ip/loadAttachments', qryParms, true);
    }

    getIPInstructionsTextList(qryParms: IPInstructionsListRequestDTO) {
        return this.doPut<IPInstructionsListResponseDTO>('IPInspection/instructionslist', qryParms);
    }

    appendToNonconformance(ncNumber: string, businessUnit: string, loginId: string, ipsn: number, defects: DefectDTO[],
        traceableElements: TraceableElementDTO[], operationCode: string, stepOrder: number, stepOrderSub: number) {
        const params: NonconformanceLinkedCreateRequestDTO = {
            "ncnumber": ncNumber,
            "businessUnit": businessUnit,
            "loginId": loginId,
            "modLinkSn": ipsn,
            "defects": defects,
            "traceableElements": traceableElements,
            "operationCode": operationCode,
            "stepOrder": stepOrder,
            "stepOrderSub": stepOrderSub,
            "isFromSFE": true
        };
        return this.doPut<boolean>('appendToNonconformance', params, true);
    }

    reverseNonconformance(ncNumber: string, businessUnit: string, loginId: string) {
        const params: NonconformanceGetRequestDTO = {
            "ncnumber": ncNumber,
            "businessUnit": businessUnit,
            "loginId": loginId
        };
        return this.doPut<boolean>('reverseNonconformance', params, true);
    }

    getIpInspectionDetailsMemo(qryParms: InspectionMemoRequestDTO) {
        return this.doPut<MemoResponseDTO>('IPInspection/memotext', qryParms, true);
    }

    uploadIpCriteriaResults(params: QIFUploadDTO) {
        return this.doPut<SaveInspectionRowRequestDTO>("ip/uploadIpCriteriaResults", params);
    }

    reverseInspectionRecord(params: IpReverseRequestDTO) {
        return this.doPut<BaseDTO>("ip/reverseInspectionRecord", params);
    }

    updateIpKeyData(params: IpModifyKeyDataRequestDTO) {
        return this.doPut<SuccessDTO>('ip/modifyKeyData', params);
    }

    createIpRecord(params: IPInspectionResponseDTO) {
        return this.doPut<IPInspectionResponseDTO>('ip/create', params);
    }

    unlockIP(params: SaveInspectionRowRequestDTO, cleanup) {
        if (cleanup) {
            return this.doSyncPut<RecordLockingResponseDTO>('ip/unlockLogout', params);
        } else {
            return this.doPut<RecordLockingResponseDTO>('Inspection/Unlock', params);
        }
    }
    getCharManagementActivePartNumRelList(params: CharManagementActivePartNumRelListRequestDTO) {
        return this.doPut<CharManagementActivePartNumRelListResponseDTO>("getCharManagementActivePartNumRelList", params);
    }

    getCharManagementAllBubbles(params: CharManagementAllBubblesRequestDTO) {
        return this.doPut<CharManagementBubblesDTO>("getCharManagementAllBubbles", params);
    }

    queryCharManagement(params: CharManagementQueryRequestDTO) {
        return this.doPut<CharManagementQueryResponseDTO>("queryCharManagement", params);
    }

    getServerIpInfo(params: BaseRequestDTO = { "businessUnit": this.getUser().getUserData().businessUnit }) {
        return this.doPut<ServerIpResponseDTO>("getServerIp", params);
    }

    getCharManagementPartNumbers(params: CharManagementDataRequestDTO) {
        return this.doPut<CharManagementPartNumbersDTO>("getCharManagementPartNumbers", params);
    }

    getNextDateInRange(params: DateRequestDTO) {
        return this.doPut<DateResponseDTO>('getNextDateInRange', params);
    }

    getFmeData(params: FailureModeEffectsRequestDTO) {
        return this.doPut<FailureModeEffectsResponseDTO>('fme/getFmeData', params);
    }

    getFmeAuxiliaryData(params: BaseRequestDTO) {
        return this.doPut<FmeAuxiliaryDataResponseDTO>('fme/getFmeAuxiliaryData', params);
    }

    getSavedCustomElementDataForFme(params: FmeCustomDataGetRequestDTO) {
        return this.doPut<FmeCustomDataGetResponseDTO>('fme/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForFme(params: FmeCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('fme/dataCapture/saveData', params);
    }

    getFmeTypesToCreate(params: BaseRequestDTO) {
        return this.doPut<FmeTypeResponseDTO>('fme/getFmeTypesToCreate', params);
    }

    processToNextFMEStatus(params: FmeProcessStatusRequestDTO) {
        return this.doPut<FmeCreateOrUpdateResponseDTO>('fme/processToNextStatus', params);
    }

    getFmeTypeHist(params: FmeTypeRequestDTO) {
        return this.doPut<FmeTypeHistResponseDTO>('fme/getFmeTypeHist', params);
    }

    saveOrUpdateFmeRecord(params: FmeCreateOrUpdateRequestDTO) {
        return this.doPut<FmeCreateOrUpdateResponseDTO>('fme/createOrUpdate', params);
    }

    reverseFmeRecord(params: FmeReverseRequestDTO) {
        return this.doPut<FmeCreateOrUpdateResponseDTO>('fme/reverseFmeRecord', params);
    }

    getFmeTypeToRptTypeRelList(params: BaseRequestDTO) {
        return this.doPut<FmeTypeToRptTypeRelListResponseDTO>('fme/getFmeTypeToRptTypeRelList', params);
    }

    reassignFmeRecord(params: ReassignFmeRequestDTO) {
        return this.doPut<FmeCreateOrUpdateResponseDTO>('fme/reassignFmeRecord', params);
    }

    deleteFme(params: FmeDeleteRequestDTO) {
        return this.doPut<BaseDTO>('fme/delete', params);
    }

    queryRIList(params: QueryRequestDTO) {
        return this.doPut<RIListResponseDTO>("ri/queryRIList", params);
    }

    getIntervalControl(params: GetIntervalControlRequestDTO) {
        return this.doPut<GetIntervalControlResponseDTO>('itemMaster/getIntervalControl', params);
    }

    saveUpdateIntervalControl(params: SaveUpdateIntervalControlRequestDTO) {
        return this.doPut<GetIntervalControlResponseDTO>('itemMaster/saveUpdateIntervalControl', params);
    }

    getOpportunityCountDataForItemMaster(params: GetPnToOpeationRelListRequestDTO) {
        return this.doPut<GetPnToOpeationRelListResponseDTO>('itemMaster/getOpportunityCountList', params);
    }

    getAlternatePartListForItemMaster(params: GetAlternatePartListRequestDTO) {
        return this.doPut<GetAlternatePartListResponseDTO>('itemMaster/getAlernatePartList', params);
    }

    getItemMasterAuditTrail(params: ItemMasterHoldRequestDTO) {
        return this.doPut<ItemMasterHoldListResponseDTO>('itemMaster/getItemMasterHoldAuditList', params);
    }

    createOrUpdateItemMaster(params: SaveItemMasterRequestDTO) {
        return this.doPut<SaveItemMasterRequestDTO>('itemMaster/createOrUpdateItemMaster', params);
    }

    massUpdateItemMaster(params: SaveItemMasterMassUpdateRequestDTO) {
        return this.doPut<SaveItemMasterMassUpdateResponseDTO>('itemMaster/massUpdateItemMaster', params);
    }

    activateDeactivateItemMasterRecord(params: SaveItemMasterRequestDTO) {
        return this.doPut<SaveItemMasterRequestDTO>('itemMaster/deactivateActivateItemMasterRecord', params);
    }

    saveOrUpdateOpportunityCount(params: CreateOrUpdateOpportunityCountRequestDTO) {
        return this.doPut<BaseDTO>('itemMaster/createOrUpdateOpportunityCount', params);
    }

    deleteOpportunityCount(params: CreateOrUpdateOpportunityCountRequestDTO) {
        return this.doPut<BaseDTO>('itemMaster/deleteOpportunityCount', params);
    }

    saveOrUpdateItemMasterHold(params: CreateOrUpdateItemMasterHoldRequestDTO) {
        return this.doPut<CreateOrUpdateItemMasterHoldRequestDTO>('itemMaster/holdOrReleasePart', params);
    }

    saveUpdateRelatedSegment(params: SaveUpdateRelatedSegmentRequestDTO) {
        return this.doPut<GetRelatedSegmentListResponseDTO>('itemMaster/saveUpdateRelatedSegment', params);
    }

    getRelatedSegmentList(params: GetRelatedSegmentListRequestDTO) {
        return this.doPut<GetRelatedSegmentListResponseDTO>('itemMaster/getRelatedSegmentList', params);
    }

    getBUObject(params: getBUObjectRequestDTO) {
        return this.doPut<BusinessUnitDTO>('getBUObj', params);
    }

    getItemMasterUiConfig(params: GetItemMasterUiConfigRequestDTO) {
        return this.doPut<GetItemMasterUiConfigResponseDTO>('securityGroup/getItemMasterUiConfig', params);
    }

    getRiCommonCriteriaUsageList(params: CriteriaBaseRequestDTO) {
        return this.doPut<RiCommonCritUsageListResponseDTO>("ri/getRiCommonCriteriaUsageList", params);
    }

    getRiCommCritHistory(params: CriteriaBaseRequestDTO) {
        return this.doPut<RiCommonCritListResponseDTO>("ri/getRiCommCritHistory", params);
    }

    saveUpdateDeleteRiCommonCriteriaRecord(params: SaveDeleteRiCommonCritRequestDTO) {
        return this.doPut<SaveDeleteRiCommonCritRequestDTO>("ri/saveDeleteRiCommonCriteria", params);
    }

    getTransactionInFromSupplierList(params: GetTransactionInFromSupplierListRequestDTO) {
        return this.doPut<GetTransactionInFromSupplierListResponseDTO>('gt/getTransactionInFromSupplierList', params);
    }

    getTransactionInFromTransferList(params: GetTransactionInFromTransferListRequestDTO) {
        return this.doPut<GetTransactionInFromTransferListResponseDTO>('gt/getTransactionInFromTransferList', params);
    }

    getTransactionInByEmployeeList(params: GetTransactionInByEmployeeListRequestDTO) {
        return this.doPut<GetTransactionInByEmployeeListResponseDTO>('gt/getTransactionInByEmployeeList', params);
    }

    getTransactionInFromCustomerList(params: GetTransactionInFromCustomerListRequestDTO) {
        return this.doPut<GetTransactionInFromCustomerListResponseDTO>('gt/getTransactionInFromCustomerList', params);
    }

    saveGtTransactionInFromSupplier(params: SaveGtTransactionInFromSupplierRequestDTO) {
        return this.doPut<SaveGtTransactionInFromSupplierResponseDTO>('gt/saveGtTransactionInFromSupplier', params);
    }

    saveGtTransactionInFromCustomer(params: SaveGtTransactionInFromCustomerRequestDTO) {
        return this.doPut<SaveGtTransactionInFromCustomerResponseDTO>('gt/saveGtTransactionInFromCustomer', params);
    }

    checkInTransactionInByEmployee(params: SaveGtTransactionInByEmployeeRequestDTO) {
        return this.doPut<GtTransactionInByEmployeeResponseDTO>('gt/checkInTransactionInByEmployee', params);
    }

    saveGtTransactionInTransferIn(params: SaveGtTransactionInTransferInRequestDTO) {
        return this.doPut<SaveGtTransactionInTransferInResponseDTO>('gt/saveGtTransactionInTransferIn', params);
    }

    getgtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO) {
        return this.doPut<GtPreventMaintenanceResponseListDTO>("gt/getGtPreventMaintenance", params);
    }

    getPurchasingDetailList(params: PurchasingDetailListRequestDTO) {
        const userData = this.getUser().getUserData();
        let internalUser = (userData.restrictSupplier == null ? true : false);
        params.internalUser = internalUser;
        return this.doPut<PurchasingDetailListResponseDTO[]>('SupplierManagement/getPurchasingDetailList', params);
    }

    getPurchasingDetail(params: PurchasingDetailRequestDTO) {
        return this.doPut<PurchasingDetailResponseDTO>('SupplierManagement/getPurchasingDetail', params);
    }

    getPurchasingDetailShipment(params: PurchasingDetailRequestDTO) {
        return this.doPut<PurchasingDetailResponseDTO>('SupplierManagement/getPurchasingDetailDataShipment', params);
    }

    getPurchasingDetailReceipts(params: PurchasingDetailRequestDTO) {
        return this.doPut<PurchasingDetailResponseDTO>('SupplierManagement/getPurchasingDetailDataReceipts', params);
    }

    processMassUpdate(params: PurchasingDetailMassUpdateRequestDTO) {
        return this.doPut<PurchasingDetailMassUpdateResponseDTO>('SupplierManagement/purchasingDetailMassUpdate', params);
    }

    getRouteCodeList(params: BaseRequestDTO) {
        return this.doPut<GRouteCodeResponseDTO[]>('SupplierManagement/getRouteCodeList', params);
    }

    // bidCalculator services start
    getSupplierData(params: BidCalculatorRequestDTO) {
        return this.doPut<BidCalculatorResponseDTO>("SupplierManagement/getSupplierData", params);
    }
    getPartInfo(params: GItemMasterPartInfoRequestDTO) {
        return this.doPut<GItemMasterPartInfoResponseDTO>("SupplierManagement/getPartInfo", params);
    }
    // bidCalculator services end

    getMenuItemAccessMap(params: MenuItemAccessMapRequestDTO) {
        return this.doPut<MenuItemAccessMapResponseDTO>('getMenuItemAccessMap', params);
    }

    saveUpdatePartGroup(params: PartGroupUpdateRequestDTO) {
        return this.doPut<PartGroupUpdateResponseDTO>('cm/updateSavePartGroup', params);
    }

    getPurchasingDetailClauseList(params: PurchasingDetailClauseListRequestDTO) {
        return this.doPut<PurchasingDetailClauseListResponseDTO[]>('SupplierManagement/getPurchasingDetailClauseCodeList', params);
    }

    getRskTypeCurrentList(params: RskTypeRequestDTO) {
        return this.doPut<RskTypeResponseDTO>('rsk/getRskTypeList', params);
    }

    getRskTypeHistList(params: RskTypeRequestDTO) {
        return this.doPut<RskTypeHistListResponseDTO>('rsk/getRskTypeHistList', params);
    }

    saveOrUpdateRskType(params: RskTypeSaveOrUpdateRequestDTO) {
        return this.doPut<RskTypeSaveOrUpdateResponseDTO>('rsk/saveOrUpdateRskType', params);
    }

    deleteRskType(params: RskTypeDeleteRequestDTO) {
        return this.doPut<BaseDTO>('rsk/deleteRskType', params);
    }

    getRskTypeApprGroupRelList(params: RskTypeRequestDTO) {
        return this.doPut<RskTypeApprGroupRelListResponseDTO>('rsk/getRskTypeApprGroupRelList', params);
    }

    updateSaveRskApprGroupRelRecord(params: RskTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<RskTypeApprGroupRelUpdateSaveResponseDTO>('rsk/updateSaveRskApprGroupRelRecord', params);
    }

    deleteRskTypeApprGroupRelRecord(params: RskTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('rsk/deleteRskTypeApprGroupRelRecord', params);
    }

    getRskTypeCaTypeRelList(params: RskCaTypeRelListRequestDTO) {
        return this.doPut<RskCaTypeRelListResponseDTO>('rsk/getRskTypeCaTypeRelList', params);
    }

    updateSaveRskTypeRelCaTypeRecord(params: RskCaTypeRelSaveUpdateRequestDTO) {
        return this.doPut<RskCaTypeRelSaveUpdateResponseDTO>('rsk/updateSaveRskTypeRelCaTypeRecord', params);
    }

    deleteRskTypeCaTypeRelRecord(params: RskCaTypeRelSaveUpdateRequestDTO) {
        return this.doPut<BaseDTO>('rsk/deleteRskTypeCaTypeRelRecord', params);
    }

    getRskTypePotentialAreasOfImpactList(params: RskTypeRequestDTO) {
        return this.doPut<RskTypePotAreaOfImpactResponseDTO>('rsk/getRskTypePotAreaOfImpactList', params);
    }

    updateSaveRskTypePotAreaOfImpactRecord(params: RskTypePotAreaOfImpactUpdateSaveRequestDTO) {
        return this.doPut<RskTypePotAreaOfImpactUpdateSaveResponseDTO>('rsk/updateSaveRskTypePotAreaOfImpactRecord', params);
    }

    deleteRskTypePotAreaOfImpactRecord(params: RskTypePotAreaOfImpactUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('rsk/deleteRskTypePotAreaOfImpactRecord', params);
    }

    getRskTypeRelProcessReportList(params: RskProcessReportTypeRelListRequestDTO) {
        return this.doPut<RskProcessReportTypeRelListResponseDTO>('rsk/getRskTypeRelProcessReportList', params);
    }

    updateSaveRskTypeRelProcessReportRecord(params: RskTypeRelProcessReportTypeSaveUpdateRequestDTO) {
        return this.doPut<RskTypeRelProcessReportTypeSaveUpdateResponseDTO>('rsk/updateSaveRskTypeRelProcessReportRecord', params);
    }

    deleteRskTypeRelProcessReportType(params: RskTypeRelProcessReportTypeDeleteRequestDTO) {
        return this.doPut<BaseDTO>('rsk/deleteRskTypeRelProcessReportType', params);
    }

    //Business Unit
    saveOrUpdateBusinessUnit(params: SaveOrUpdateBusinessUnitRequestDTO) {
        return this.doPut<SaveOrUpdateBusinessUnitRequestDTO>("saveOrUpdateBusinessUnit", params);
    }

    getToolForBuCreate(params: BaseRequestDTO) {
        return this.doPut<getToolForBuCreateRequestDTO>("getToolForBuCreate", params);
    }

    getBusinessUnitHistory(params: BaseRequestDTO) {
        return this.doPut<BusinessUnitListResponseDTO>("getBusinessUnitHistory", params);
    }

    getAllBusinessUnitList() {
        return this.doPut<BusinessUnitListResponseDTO>("getAllBusinessUnitObjList");
    }

    getAllTimeZoneList() {
        return this.doPut<TimeZoneListDTO>('getAllTimeZoneList', {});
    }

    runOnceAgentBackgroundProcessHostToStg(params: AgentProcessRequestDTO) {
        return this.doPut<BaseDTO>("interface/processAgent", params, true);
    }

    testSMTPConnection(params: SmtpConnectionTestRequestDTO) {
        return this.doPut<BaseDTO>("interface/testSMTPConnection", params);
    }

    getAgentMaintenanceGridColumns(params: GetAgentMaintenanceGridColumnsRequestDTO) {
        return this.doPut<GetAgentMaintenanceGridColumnsresponseDTO>('interface/getAgentMaintenanceGridColumns', params);
    }

    getAgentMaintenanceGridData(params: GetAgentMaintenanceGridDataRequestDTO) {
        return this.doPut<GetAgentMaintenanceGridDataResponseDTO>('interface/getAgentMaintenanceGridData', params);
    }

    saveAgentMaintenanceGridData(params: SaveAgentGridMaintenanceDataRequestDTO) {
        return this.doPut<BaseDTO>('interface/saveOrUpdateAgentGridMaintenanceData', params);
    }

    deleteAgentMaintenanceGridData(params: SaveAgentGridMaintenanceDataRequestDTO) {
        return this.doPut<BaseDTO>('interface/deleteAgentGridMaintenanceData', params);
    }

    testDbConnection(params: DbConnectionRequestDTO) {
        return this.doPut<BaseDTO>('interface/testDbConnection', params);
    }

    getMrpTypes() {
        return this.doPut<MrpTypesResponseDTO>('interface/getMrpTypes');
    }

    geMrpVersions(params: MrpVersionsRequestDTO) {
        return this.doPut<MrpVersionsResponseDTO>('interface/getMrpVersions', params);
    }

    saveInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.doPut<ResponseDTO>('interface/saveProfile', params);
    }

    deleteInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.doPut<ResponseDTO>('interface/deleteProfile', params);
    }
    testSoapMethod(params: SoapConnectionRequestDTO) {
        return this.doPut<CpwwsgenericmoduleServiceClientBaseResponseDTO>('interface/testSoapMethod', params);
    }

    getAgentLog(params: AgentsInfoRequestDTO) {
        return this.doPut<AgentLogListResponseDTO>('interface/getAgentLog', params, true);
    }

    testRestConnection(params: RestConnectionRequestDTO) {
        return this.doPut<BaseDTO>('interface/testRestConnection', params);
    }

    testD365RestConnection(params: D365RestConnectionRequestDTO) {
        return this.doPut<BaseDTO>('interface/testD365RestConnection', params);
    }

    testDelaConnection(params: any) {
        return this.doPost<any>('sm/dela/config/test-connection', params);
    }

    startDelaBatchJob() {
        return this.doPost<any>('sm/dela/admin/batch/start', {}, true);
    }

    getBatchJobStatus() {
        return this.doGet<any>('sm/dela/admin/batch/status');
    }

    stopDelaBatchJob() {
        return this.doPost<any>('sm/dela/admin/batch/stop', {}, true);
    }

    getSkippedDocuments() {
        return this.doGet<any>('sm/dela/admin/batch/skipped-documents');
    }

    retrySkippedDocuments() {
        return this.doPost<any>('sm/dela/admin/batch/retry-skipped', {}, true);
    }

    getDelaEnabledStatus() {
        return this.doGet<any>('sm/dela/admin/batch/config/enabled');
    }

    enableDelaScheduler() {
        return this.doPost<any>('sm/dela/admin/batch/scheduler/enable', {}, true);
    }

    disableDelaScheduler() {
        return this.doPost<any>('sm/dela/admin/batch/scheduler/disable', {}, true);
    }

    //Global product Parameters
    getGSetup(params?) {
        return this.doPut<GSetupDTO>("gSetup/get", params);
    }

    updateGSetup(params: GSetupDTO) {
        return this.doPut<GSetupDTO>("gSetup/update", params);
    }

    getGSetupHist() {
        return this.doPut<GSetupHistDTO>("gSetup/hist");
    }

    getAgentsAdministrationInfo(params: AgentsAdministrationRequestDTO) {
        return this.doPut<AgentsAdministrationResponseDTO>('interface/getAgentsAdministrationInfo', params);
    }

    getVersionInfo() {
        return this.doPut<VersionInfoResponse>('getBuildVersionDetails', {});
    }

    getSendCompleteInspectionEnabled(params: BaseRequestDTO) {
        return this.doPut<RefreshSendAndCompleteResponseAndBUDTO>('interface/getSendCompleteInspectionEnabled', params);
    }

    refreshAgentServers() {
        return this.doPut<AgentServersResponseDTO>('interface/refreshAgentServers');
    }

    removeAgentServers(params: AgentServersResponseDTO) {
        return this.doPut<AgentServersResponseDTO>('interface/removeAgentServers', params);
    }
    checkInConsumableTransaction(params: ConsumableTransactionRequestDTO) {
        return this.doPut<ConsumableTransactionResponsetDTO>('gt/checkInConsumableTransaction', params);
    }

    checkOutConsumableTransaction(params: ConsumableTransactionRequestDTO) {
        return this.doPut<ConsumableTransactionResponsetDTO>('gt/checkOutConsumableTransaction', params);
    }

    saveOrUpdateSpecificInstructionData(params: SaveSpecificInstructionRequestDTO) {
        return this.doPut<SaveSpecificInstructionResponseDTO>('saveorupdatespecificinstructiondata', params);
    }

    getSpecificInstructionQueryResult(params: SFEInstructionDataRequestDTO) {
        return this.doPut<SpecificInstructionQueryResponseDTO>('getspecificinstructionqueryresult', params);
    }

    getSpecificInstructiosForPlan(params: GetSpecificInstructiosForPlanRequestDTO) {
        return this.doPut<GetSpecificInstructiosForPlanResponseDTO>("gd/getSpecificInstructiosForPlan", params);
    }

    getSnSetup() {
        return this.doPut<snSetupResponseDTO>("sf/snSetup");
    }

    deletespecificinstructiondata(params: DeleteSpecificInstructionRequestDTO) {
        return this.doPut<SuccessDTO>('deletespecificinstructiondata', params);
    }

    getSpecInstOperationInfo(params: GetSpecInstOperationInfoRequestDTO) {
        return this.doPut<GetSpecInstOperationInfoResponseDTO>('getSpecInstOperationInfo', params);
    }

    getCustomElementsByPkList(params: GetCustomElementRequestDTO) {
        return this.doPut<GetCustomElementsResponseDTO>('dataCapture/getCustomElementsByPkList', params);
    }

    saveUpdateAssetTransaction(params: GtTransSaveRequestDTO) {
        return this.doPut<GtTransSaveResponseDTO>("cm/saveOrUpdateAssetTransaction", params);
    }

    queryGtAssetTrans(params: QueryRequestDTO) {
        return this.doPut<GtAssetTransactionsResponseDTO>("gt/queryAssetTrans", params);
    }

    listAssetTransaction(params: GtCustTransRequestDTO) {
        return this.doPut<GtCustTransResposesListDTO>("cm/getGtCustTransList", params);
    }

    getSystemDelimiter() {
        if (this.systemDelimiter && this.systemDelimiter.length == 0) {
            // TODO eventually get this from db settings
            this.systemDelimiter = ",";
        }
        return this.systemDelimiter;
    }

    getSupplierRecovery(params: SupplierRecoveryRequestDTO) {
        return this.doPut<SupplierRecoveryList>('supplierMaster/supplierRecoveryList', params);
    }

    getSupplierRecoveryDocumentTypeList(params: BaseRequestDTO) {
        return this.doPut<List<SupplierRecoveryDocTypeResponseDTO>>('supplierMaster/getSupplierRecoveryDocumentTypeList', params);
    }

    getToolFamilyList(params: GtToolFamilyRequestDTO) {
        return this.doPut<GtToolFamilyListResponseDTO>('gt/getToolFamilyList', params);
    }

    saveOrUpdateGtType(params: GtTypeRequestDTO) {
        return this.doPut<GtTypeResponseDTO>('cm/updateSaveGtType', params);
    }

    deleteGtType(params: GtTypeRequestDTO) {
        return this.doPut<BaseDTO>('cm/deleteGtTypeRecord', params);
    }

    gtTypeHistoryList(params: GtTypeRequestDTO) {
        return this.doPut<GtTypeResponseDTO>('cm/getGtTypeHist', params);
    }

    processClauseDelete(params: PurchasingDetailClauseDeleteRequestDTO) {
        return this.doPut<PurchasingDetailClauseDeleteResponseDTO>('SupplierManagement/deletePurchasingDetailClause', params);
    }

    processClauseInsert(params: PurchasingDetailClauseCreateRequestDTO) {
        return this.doPut<PurchasingDetailClauseCreateResponseDTO>('SupplierManagement/createPurchasingDetailClause', params);
    }

    updatePurchaseDetail(params: PurchasingDetailUpdateRequestDTO) {
        return this.doPut<PurchasingDetailUpdateResponseDTO>('SupplierManagement/purchasingDetailUpdate', params);
    }

    deletePO(params: PurchasingDetailRequestDTO) {
        return this.doPut<BaseDTO>('SupplierManagement/deletePO', params);
    }

    getPoAuditTrail(params: PurchasingDetailRequestDTO) {
        return this.doPut<PurchasingDetailAuditTrailResponseDTO>('SupplierManagement/getPoAuditTrail', params);
    }

    reprocessPoLineItemRecords(params: PurchasingDetailMassUpdateRequestDTO) {
        return this.doPut<PurchasingDetailMassUpdateResponseDTO>("SupplierManagement/reprocessPoLineItemRecords", params);
    }

    reactivatePO(params: PurchasingDetailRequestDTO) {
        return this.doPut<BaseDTO>('SupplierManagement/reactivatePO', params);
    }

    getInspectionPlans(params: InspectionPlanRequestDTO) {
        return this.doPut<InspectionPlanResponseDTO>('SupplierManagement/getInspectionPlans', params);
    }

    saveOrUpdateSecurityGroup(params: SecurityGroupSaveRequestDTO) {
        return this.doPut<SecurityGroupSaveResponseDTO>("securityGroup/saveOrUpdate", params);
    }

    getLoggedInUsersHist(params: LoggedInUsersRequestDTO) {
        return this.doPut<LoggedInUsersHistResponseDTO>('getLoggedInUsersHist', params);
    }
    updateItemMasterUiConfig(params: UpdateItemMasterUiConfigRequestDTO) {
        return this.doPut<GetItemMasterUiConfigResponseDTO>('securityGroup/updateItemMasterUiConfig', params);
    }

    getSecurityGroupQueryResult(params: SecurityGroupFindFormRequestDTO) {
        return this.doPut<SecurityGroupQueryResponseDTO>("securityGroup/query", params);
    }
    getLoggedInUsersList(params: LoggedInUsersRequestDTO) {
        return this.doPut<LoggedInUsersResponseDTO>('getLoggedInUsersList', params);
    }

    getModuleLicenseUsageData(params: BaseRequestDTO) {
        return this.doPut<LoggedInUsersResponseDTO>("getModuleLicenseUsageData", params);
    }
    getSecGrpToRskTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToRskTypeRelResponseDTO>("securityGroup/rskTypeRel/list", params);
    }

    updateSecGrpToRskTypeRel(params: SecGrpToRskTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToRskTypeRelResponseDTO>("securityGroup/rskTypeRel/update", params);
    }

    getActiveTypeList(params: GetActiveTypeListRequestDTO) {
        return this.doPut<ObjectListResponseDTO>("securityGroup/getAllActiveType", params);
    }

    getSecGrpToSprTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToSprTypeRelResponseDTO>("securityGroup/sprTypeRel/list", params);
    }

    updateSecGrpToSprTypeRel(params: SecGrpToSprTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToSprTypeRelResponseDTO>("securityGroup/sprTypeRel/update", params);
    }

    getSecGrpToLoginIdList(params: SecGrpToLoginIdListRequestDTO) {
        return this.doPut<SecGrpToLoginIdListResponseDTO>("securityGroup/loginId/list", params);
    }

    getSecGrpToNcTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToNcTypeRelResponseDTO>("securityGroup/ncTypeRel/list", params);
    }

    updateSecGrpToNcTypeRel(params: SecGrpToNcTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToNcTypeRelResponseDTO>("securityGroup/ncTypeRel/update", params);
    }

    saveRskTaskPlans(params: RskTaskPlanSaveRequestDTO) {
        return this.doPut<RskTaskPlanListResponseDTO>('rsk/saveRskTaskPlans', params);
    }

    getRskApprovalsList(params: RskApprovalsListRequestDTO) {
        return this.doPut<RskApprovalsListResponseDTO>('rsk/getRskApprovalsList', params);
    }

    createOrUpdateRskApproval(params: RskApprovalsCreateOrUpdateRequestDTO) {
        return this.doPut<RskApprovalsCreateOrUpdateResponseDTO>('rsk/createOrUpdateRskApproval', params);
    }

    updateRskApprovalCommentsAndAttach(params: RskApprovalCommentsAttachRequestDTO) {
        return this.doPut<RskApprovalCommentsAttachResponseDTO>('rsk/updateRskApprovalCommentsAndAttach', params);
    }

    saveRskApprovalList(params: RskApprovalListSaveRequestDTO) {
        return this.doPut<RskApprovalsListResponseDTO>('rsk/saveRskApprovalList', params);
    }

    getRskActionHistoryList(params: RskActionHistoryListRequestDTO) {
        return this.doPut<RskActionHistoryListResponseDTO>('rsk/getRskActionHistoryList', params);
    }

    getRskSubscriptionList(params: RskSubscriptionListRequestDTO) {
        return this.doPut<RskSubscriptionListResponseDTO>("subscription/getRskSubscriptionList", params);
    }

    updateSaveRskSubscriptionRelation(params: RskSubscriptionSaveUpdateRequestDTO) {
        return this.doPut<RskSubscriptionSaveUpdateResponseDTO>("subscription/updateSaveRskSubscriptionRelation", params);
    }

    deleteRskSubscriptionRelation(params: RskSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>("subscription/deleteRskSubscriptionRelation", params);
    }

    getSecGrpToGtTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToGtTypeRelResponseDTO>("securityGroup/gtTypeRel/list", params);
    }

    updateSecGrpToGtTypeRel(params: SecGrpToGtTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToGtTypeRelResponseDTO>("securityGroup/gtTypeRel/update", params);
    }

    updateSecGrpToFmeTypeRel(params: SecGrpToFmeTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToFmeTypeRelResponseDTO>("securityGroup/fmeTypeRel/update", params);
    }

    getSecGrpToFmeTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToFmeTypeRelResponseDTO>("securityGroup/fmeTypeRel/list", params);
    }

    getSecGrpToDmTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToDmTypeRelResponseDTO>("securityGroup/dmTypeRel/list", params);
    }

    updateSecGrpToDmTypeRel(params: SecGrpToDmTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToDmTypeRelResponseDTO>("securityGroup/dmTypeRel/update", params);
    }

    getSecGrpToDispCdRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToDispCdRelResponseDTO>("securityGroup/dispCdRel/list", params);
    }

    updateSecGrpToDispCdRel(params: SecGrpToDispCdRelSaveRequestDTO) {
        return this.doPut<SecGrpToDispCdRelResponseDTO>("securityGroup/dispCdRel/update", params);
    }

    getSecGrpToCmTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToCmTypeRelResponseDTO>("securityGroup/cmTypeRel/list", params);
    }

    updateSecGrpToCmTypeRel(params: SecGrpToCmTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToCmTypeRelResponseDTO>("securityGroup/cmTypeRel/update", params);
    }

    getSecGrpToChTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToChTypeRelResponseDTO>("securityGroup/chTypeRel/list", params);
    }

    updateSecGrpToChTypeRel(params: SecGrpToChTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToChTypeRelResponseDTO>("securityGroup/chTypeRel/update", params);
    }

    getSecGrpToCaTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToCaTypeRelResponseDTO>("securityGroup/caTypeRel/list", params);
    }

    updateSecGrpToCaTypeRel(params: SecGrpToCaTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToCaTypeRelResponseDTO>("securityGroup/caTypeRel/update", params);
    }

    getSecGrpToApqTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToApqTypeRelResponseDTO>("securityGroup/apqTypeRel/list", params);
    }

    updateSecGrpToApqTypeRel(params: SecGrpToApqTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToApqTypeRelResponseDTO>("securityGroup/apqTypeRel/update", params);
    }

    getSecGrpToApprRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToApprRelListResponseDTO>("securityGroup/apprGrpRel/list", params);
    }

    updateSecGrpToApprRel(params: SecGrpToApprRelSaveRequestDTO) {
        return this.doPut<SecGrpToApprRelListResponseDTO>("securityGroup/apprGrpRel/update", params);
    }

    getSecGrpToAmTypeRelList(params: SecGrpRelListRequestDTO) {
        return this.doPut<SecGrpToAmTypeRelResponseDTO>("securityGroup/amTypeRel/list", params);
    }

    updateSecGrpToAmTypeRel(params: SecGrpToAmTypeRelSaveRequestDTO) {
        return this.doPut<SecGrpToAmTypeRelResponseDTO>("securityGroup/amTypeRel/update", params);
    }

    listSpcSubgroups(params: SpcSubgroupListRequestDTO) {
        return this.doPut<SpcSubgroupListResponseDTO>('spc/listSubgroups', params);
    }

    listSpcPoints(params: SpcPointListRequestDTO) {
        return this.doPut<SpcPointListResponseDTO>('spc/listPoints', params);
    }

    getSfeClock(params: SFEClockRequestDTO) {
        return this.doPut<SFEClockResponseDTO>('sf/getClockedTime', params);
    }

    updateSaveSrReceiver(params: SrReceiverUpdateRequestDTO) {
        return this.doPut<SrReceiverUpdateResponseDTO>('sr/updateSaveSrReceiver', params);
    }

    saveRiComment(params: SaveRiCommentRequestDTO) {
        return this.doPut<SaveRiCommentResponseDTO>('ri/saveRiComment', params);
    }

    updateSaveRiTransact(params: RiTransactUpdateRequestDTO) {
        return this.doPut<RiTransactUpdateResponseDTO>('ri/updateSaveRiTransact', params);
    }

    validateDocumentReassignmentUser(params: PortalRequestDTO) {
        return this.doPut<ValidateFieldsResponseDTO>("validateDocumentReassignmentUser", params).pipe(map(response => response.body));
    }

    validateDmDocumentReassignmentUser(params: PortalRequestDTO) {
        return this.doPut<ValidateFieldsResponseDTO>("validateDmDocumentReassignmentUser", params).pipe(map(response => response.body));
    }

    queryClassSchedule(params: QueryRequestDTO) {
        return this.doPut<TmClassListResponseDTO>('tm/queryClassSchedule', params);
    }

    applyUpdatePersonnelToSkillRelationRecords(params: UpdatePersonnelToSkillRecordsRequestDTO) {
        return this.doPut<UpdatePersonnelToSkillRecordsResponseDTO>('tm/updatePersonnelToSkillRecords', params);
    }

    saveUpdateClassScheduling(params: SaveClassSchedulingRequestDTO) {
        return this.doPut<TmClassListResponseDTO>('tm/saveOrUpdateClassScheduling', params);
    }

    getPersonnelIdDeptNum(params: PersonnelToDeptNumRequestDTO) {
        return this.doPut<PersonnelToDeptNumResponseDTO>('tm/getPersonnelIdDeptNum', params);
    }

    getTmTrainingClassHist(params: TmClassHistRequestDTO) {
        return this.doPut<TmClassHistResponseDTO>('tm/getTmTrainingClassHist', params);
    }

    checkOutTransactionOutToSupplier(params: SaveGtTransactionOutRequestDTO) {
        return this.doPut<GtTransactionOutToSupResponseDTO>('gt/checkOutTransactionOutToSupplier', params);
    }

    checkOutTransactionOutToCustomer(params: SaveGtTransactionOutRequestDTO) {
        return this.doPut<GtTransactionOutToCustResponseDTO>('gt/checkOutTransactionOutToCustomer', params);
    }

    checkOutTransactionOutByEmployee(params: SaveGtTransactionOutRequestDTO) {
        return this.doPut<GtTransactionOutByEmployeeResponseDTO>('gt/checkOutTransactionOutByEmployee', params);
    }

    checkOutTransactionOutToTransfer(params: SaveGtTransactionOutRequestDTO) {
        return this.doPut<GtTransactionOutToTransResponseDTO>('gt/checkOutTransactionOutToTransfer', params);
    }

    getDateOfExpectedReturnForCheckOut(params: DateOfExpectedReturnForGtCheckOutRequestDTO) {
        return this.doPut<DateOfExpectedReturnForGtCheckOutResponseDTO>('gt/getDateOfExpectedReturnForCheckOut', params);
    }

    validateAssetNumberWithStatus(params: FindFormAssetNumberRequestDTO) {
        return this.doPut<FindFormAssetNumberResponseDTO>('tools/validateToolNumberWithStatus', params);
    }

    getToolForLabelPrinting(params: GetToolsForLabelRequestDTO) {
        return this.doPut<GetToolsForLabelResponseDTO>('gt/getToolForLabelPrinting', params);
    }

    saveImCustomElementData(params: CustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>("im/dataCapture/saveData", params);
    }

    getSavedCustomElementDataForItemMaster(params: CustomDataGetRequestDTO) {
        return this.doPut<ItemMasterCustomDataGetResponseDTO>("im/dataCapture/getSavedData", params);
    }

    getLowerLevelListByPartNumber(params: GetTcBomRecordsRequestDTO) {
        return this.doPut<LowerLevelListResponseDTO>('tc/getLowerLevelListByPartNumber', params);
    }

    updateTcBomRecordsForItemMasterTcReqChange(params: UpdateTcBomRecordsRequestDTO) {
        return this.doPut<BaseDTO>('tc/updateTcBomRecordsForItemMasterTcReqChange', params);
    }

    queryFmeList(params: QueryRequestDTO) {
        return this.doPut<FmeListResponseDTO>('fme/queryFmeList', params);
    }

    getFmeTypeApprGroupRelList(params: FmeTypeRequestDTO) {
        return this.doPut<FmeTypeApprGroupRelListResponseDTO>('fme/getFmeTypeApprGroupRelList', params);
    }

    updateSaveFmeApprGroupRelRecord(params: FmeTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<FmeTypeApprGroupRelUpdateSaveResponseDTO>('fme/updateSaveFmeApprGroupRelRecord', params);
    }

    deleteFmeTypeApprGroupRelRecord(params: FmeTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.doPut<BaseDTO>('fme/deleteFmeTypeApprGroupRelRecord', params);
    }

    getFmeTypeCaTypeRelList(params: FmeCaTypeRelListRequestDTO) {
        return this.doPut<FmeCaTypeRelListResponseDTO>('fme/getFmeTypeCaTypeRelList', params);
    }

    updateSaveFmeCaTypeRelRecord(params: FmeCaTypeRelSaveUpdateRequestDTO) {
        return this.doPut<FmeCaTypeRelSaveUpdateResponseDTO>('fme/updateSaveFmeCaTypeRelRecord', params);
    }

    deleteFmeTypeCaTypeRelRecord(params: FmeCaTypeRelSaveUpdateRequestDTO) {
        return this.doPut<BaseDTO>('fme/deleteFmeTypeCaTypeRelRecord', params);
    }

    getFmeTypeReportTypeRelList(params: FmeProcessReportTypeRelListRequestDTO) {
        return this.doPut<FmeProcessReportTypeRelListResponseDTO>('fme/getFmeTypeReportTypeRelList', params);
    }

    updateSaveFmeReportTypeRelRecord(params: FmeProcessReportTypeRelSaveUpdateRequestDTO) {
        return this.doPut<FmeProcessReportTypeRelSaveUpdateResponseDTO>('fme/updateSaveFmeReportTypeRelRecord', params);
    }

    deleteFmeTypeReportTypeRelRecord(params: FmeProcessReportTypeRelSaveUpdateRequestDTO) {
        return this.doPut<BaseDTO>('fme/deleteFmeTypeReportTypeRelRecord', params);
    }

    getFmeSubscriptionList(params: FmeSubscriptionListRequestDTO) {
        return this.doPut<FmeSubscriptionListResponseDTO>('subscription/getFmeSubscriptionList', params);
    }

    updateSaveFmeSubscriptionRelation(params: FmeSubscriptionSaveUpdateRequestDTO) {
        return this.doPut<FmeSubscriptionSaveUpdateResponseDTO>('subscription/updateSaveFmeSubscriptionRelation', params);
    }

    deleteFmeSubscriptionRelation(params: FmeSubscriptionDeleteRequestDTO) {
        return this.doPut<BaseDTO>('subscription/deleteFmeSubscriptionRelation', params);
    }

    getFmeApprovalsList(params: FmeApprovalsListRequestDTO) {
        return this.doPut<FmeApprovalsListResponseDTO>('fme/getFmeApprovalsList', params);
    }

    createOrUpdateFmeApproval(params: FmeApprovalsCreateOrUpdateRequestDTO) {
        return this.doPut<FmeApprovalsCreateOrUpdateResponseDTO>('fme/createOrUpdateFmeApproval', params);
    }

    updateFmeApprovalCommentsAndAttach(params: FmeApprovalCommentsAttachRequestDTO) {
        return this.doPut<FmeApprovalCommentsAttachResponseDTO>('fme/updateFmeApprovalCommentsAndAttach', params);
    }

    saveFmeApprovalList(params: FmeApprovalsListSaveRequestDTO) {
        return this.doPut<FmeApprovalsListResponseDTO>('fme/saveApprovalList', params);
    }

    getFmeTaskPlanList(params: FmeTaskPlanListRequestDTO) {
        return this.doPut<FmeTaskPlanListResponseDTO>('fme/getFmeTaskPlanList', params);
    }

    saveFmeTaskPlans(params: FmeTaskPlanSaveRequestDTO) {
        return this.doPut<FmeTaskPlanListResponseDTO>('fme/saveFmeTaskPlans', params);
    }

    getFmeActionHistoryList(params: FmeActionHistoryListRequestDTO) {
        return this.doPut<FmeActionHistoryListResponseDTO>('fme/getFmeActionHistoryList', params);
    }

    fmeSaveMemo(params: FmeSaveMemoRequestDTO) {
        return this.doPut<FmeSaveMemoResponseDTO>('fme/saveMemo', params);
    }

    getCustomerPartRel(params: GCustomerPartRequestDTO) {
        return this.doPut<GCustomerPartResponseDTO>("customer/getCustomerPartRel", params);
    }

    assignSerialNumbersToWO(params: SerialAssignRequestDTO) {
        return this.doPut<AssignedSerialNumberForWorkOrderResponseDTO>('sf/assignSerialNumbersToWO', params);
    }

    autoGenerateSerialNumbers(params: SerialAssignRequestDTO) {
        return this.doPut<SerialAssignResponseDTO>('sf/autoGenerateSerialNumbers', params);
    }

    autoAssignCustSerialNumbers(params: SerialAssignRequestDTO) {
        return this.doPut<AssignedSerialNumberForWorkOrderResponseDTO>('sf/autoAssignCustSerialNumbers', params);
    }

    reassignSerialNumbersToWO(params: SerialAssignRequestDTO) {
        return this.doPut<AssignedSerialNumberForWorkOrderResponseDTO>('sf/reassignSerialNumbersToWO', params);
    }

    unassignSerialNumbersFromWO(params: SerialAssignRequestDTO) {
        return this.doPut<AssignedSerialNumberForWorkOrderResponseDTO>('sf/unassignSerialNumbersFromWO', params);
    }

    getTraceableBOMLower(params: TcBOMLowerRequestDTO) {
        return this.doPut<TcBOMLowerResponseDTO>('tc/getTraceableBOMLower', params);
    }

    getGSerialAssignRecord(params: SerialAssignGetRequestDTO) {
        return this.doPut<SerialAssignGetResponseDTO>('sf/getGSerialAssignRecord', params); // returns single record based off SN, PN & BU
    }

    getCharManagementBubbles(params: CharManagementDataRequestDTO) {
        return this.doPut<CharManagementBubblesDTO>('getCharManagementBubbles', params);
    }

    completeCharManagement(params: CharManagementSaveRequestDTO) {
        return this.doPut<CharManagementCompleteResponseDTO>('completeCharManagement', params);
    }

    setServerIpAddress(address: string) {
        this.serverIpAddress = address;
    }
    getServerIpAddress() {
        return this.serverIpAddress;
    }

    getCharManagementDrawingFile(params: CharManagementDataRequestDTO) {
        return this.doPutBlob('getCharManagementDrawingFile', params);
    }

    updateCharManagementDrawing(file, additionalAttributes: CharManagementDrawingUploadRequestDTO) {
        return this.uploadFileMultipart<BaseDTO>('uploadCharManagementDrawing', file, additionalAttributes);
    }

    getAgentInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.doPut<AgentInfoListResponseDTO>("interface/getAgentInfo", params);
    }

    getAgentsInfo(params: AgentsInfoRequestDTO) {
        return this.doPut<AgentInfoListResponseDTO>('interface/getAgentsInfo', params);
    }

    updateHostOrganizationForAgents(params: UpdateHostOrganizationRequestDTO) {
        return this.doPut<AgentInfoListResponseDTO>("interface/updateHostOrganizationForAgents", params);
    }

    fetchSoapMethodXml() {
        return this.doPut<BaseDTO>('interface/fetchSoapMethodXml');
    }

    saveAgentsAdministrationInfo(params: AgentsAdministrationSaveRequestDTO) {
        return this.doPut<BaseDTO>('interface/saveAgentsAdministrationInfo', params);
    }

    resendErroredEmail(params: ResendErroredEmailRequest) {
        return this.doPut<EmailMsgResponseDTO>("interface/resendErroredEmail", params);
    }

    getEmailMsg(params: EmailMsgRequestDTO) {
        return this.doPut<EmailMsgResponseDTO>("interface/getEmailMsg", params);
    }

    getActiveDirectoryAttributesList(params: ActiveDirectoryConnectionTestReqDTO) {
        return this.doPut<ActiveDirectoryStgTableMapRespDTO>('interface/getActiveDirectoryAttributesList', params);
    }

    getStgTableColumnsAndActiveDirMapping(params: ActiveDirectoryStgTableMapReqDTO) {
        return this.doPut<ActiveDirectoryStgTableMapRespDTO>('interface/getStgTableMappingWithActiveDir', params);
    }

    testActiveDirectoryConnection(params: ActiveDirectoryConnectionTestReqDTO) {
        return this.doPut<BaseDTO>('interface/testActiveDirectoryConnection', params);
    }

    saveAgentOverwriteSettings(params: GetAgentOverwriteSettingsResponseDTO) {
        return this.doPut<GetAgentOverwriteSettingsResponseDTO>("interface/saveAgentOverwriteSettings", params);
    }

    getAgentOverwriteSettings(params: GetAgentOverwriteSettingsRequestDTO) {
        return this.doPut<GetAgentOverwriteSettingsResponseDTO>("interface/getAgentOverwriteSettings", params);
    }

    forStopBackgroundProcessdAgent(params: AgentProcessRequestDTO) {
        return this.doPut<BaseDTO>("interface/forceStopAgent", params, true);
    }

    deleteFirstReceipt(params: FaiDTO) {
        return this.doPut<FaiDTO>('fai/deleteFirstReceipt', params);
    }

    queryFai(params: FaiDTO) {
        return this.doPut<FaiListDTO>('fai/queryFai', params);
    }

    saveFirstReceipt(params: FaiDTO) {
        return this.doPut<FaiDTO>('fai/saveFirstReceipt', params);
    }

    getIpRecord(params: IpRecordRequestDTO) {
        return this.doPut<IpRecordResponseDTO>("ip/getIpRecord", params);
    }

    saveOrUpdateDefaultCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO) {
        return this.doPut<GtCalCriteriaSpecificCalibrationResponseDTO>("cm/saveOrUpdateSpecificCalibration", params);
    }

    getProgramNcrApprovalData(params: ProgramListRequestDTO) {
        return this.doPut<ProgramNcrApprovalDataResponseDTO>('ncGeneral/getProgramNcrApprovalData', params);
    }

    getSpecificCalibrationList(params: GtCalCriteriaSpecificCalibrationRequestDTO) {
        return this.doPut<GtCalCriteriaSpecificCalibrationResponseDTO>("cm/getSpecificCalibration", params);
    }

    getSpecificCalibrationHist(params: GtCalCriteriahstRequestDTO) {
        return this.doPut<GtCalCriteriahstResponseListDTO>("cm/getSpecificCalibrationHist", params);
    }

    getSrCategoryData(params: SrCategoryRequestDTO) {
        return this.doPut<SrCategoryResponseDTO>('configuration/suppliercategory/get', params);
    }

    deleteSrCategory(params: SrCategoryUpdateRequestDTO) {
        return this.doPut<SrCategoryUpdateResponseDTO>('configuration/suppliercategory/delete', params);
    }

    checkForDupplicateCategory(params: SrCategoryRequestDTO) {
        return this.doPut<DuplicateSrCategoryResponseDTO>('configuration/suppliercategory/getduplicatecategory', params);
    }

    getSupplierListData(params: QueryRequestDTO) {
        return this.doPut<SupplierListResponseDTO>('supplierMaster/getSupplierList', params);
    }

    getTestInspectList(qryParms: TestInspectListRequestDTO) {
        return this.doPut<TestInspectListResponseDTO>('testinspect/gettestinspectlist', qryParms);
    }

    getTestInspectCreateSetup(parms: TestInspectCreateSetupRequestDTO) {
        return this.doPut<TestInspectCreateSetupResponseDTO>('testInspect/getSetup', parms).pipe(map(response => response.body));
    }

    getSerialReworkOrScrap(params: SerialReworkRequestDTO) {
        return this.doPut<SerialReworkResponseDTO>('testInspect/serialRework', params, false);
    }

    getSupplierFromReceiver(params: SupplierFromReceiverRequestDTO) {
        return this.doPut<SupplierFromReceiverResponseDTO>('testInspect/getSupplierFromReceiver', params, false);
    }

    getSerialRework(params: SerialReworkRequestDTO) {
        return this.doPut<SerialReworkResponseDTO>('testInspect/serialRework', params, false);
    }

    getSerialScrap(params: SerialReworkRequestDTO) {
        return this.getSerialRework(params);
    }

    getComponentRefDesFromBOM(params: ComponentRefDesFromBOMRequestDTO) {
        return this.doPut<ComponentRefDesFromBOMResponseDTO>('testInspect/getComponentRefDesFromBOM', params, false);
    }

    getComponentPartFromBOM(params: ComponentPartFromBOMRequestDTO) {
        return this.doPut<ComponentPartFromBOMResponseDTO>('testInspect/getComponentPartFromBOM', params, false);
    }

    getOpenNcSnList(params: OpenNcSnListRequestDTO) {
        return this.doPut<OpenNcSnListResponseDTO>('testInspect/getOpenNcSnList', params);
    }

    validateTestInspect(params: TestInspectValidationRequestDTO) {
        return this.doPut<TestInspectValidationResponseDTO>('testInspectValidate/validateTestInspect', params, false);
    }

    saveTestInspect(params: TestInspectSaveRequestDTO) {
        return this.doPut<TestInspectSaveResponseDTO>('testInspect/saveTestInspect', params, false);
    }

    checkPartNumber(params: ValidatePNReqestDTO) {
        return this.doPut<PartNumberValidationResponseDTO>('validatePartNumber ', params);
    }

    deleteProgramToNcrApprovalCode(params: ProgramNcrApprovalRelDeleteRequestDTO) {
        return this.doPut<ProgramNcrApprovalDataResponseDTO>('ncGeneral/deleteProgramToNcrApprovalCode', params);
    }

    saveProgramToNcrApprovalCode(params: ProgramNcrApprovalRelSaveRequestDTO) {
        return this.doPut<ProgramNcrApprovalDataResponseDTO>('ncGeneral/saveProgramToNcrApprovalCode', params);
    }

    getProjectNcrApprovalData(params: ProjectListRequestDTO) {
        return this.doPut<ProjectNcrApprovalDataResponseDTO>('ncGeneral/getProjectNcrApprovalData', params);
    }

    saveProjectToNcrApprovalCode(params: ProjectNcrApprovalRelSaveRequestDTO) {
        return this.doPut<ProjectNcrApprovalDataResponseDTO>('ncGeneral/saveProjectToNcrApprovalCode', params);
    }

    deleteProjectToNcrApprovalCode(params: ProjectNcrApprovalRelDeleteRequestDTO) {
        return this.doPut<ProjectNcrApprovalDataResponseDTO>('ncGeneral/deleteProjectToNcrApprovalCode', params);
    }

    deleteRoutingData(params: RoutingDataRequestDTO) {
        return this.doPut<BaseDTO>('deleteRoutingData', params);
    }

    getRoutingList(params: RoutingListRequestDTO) {
        return this.doPut<RoutingListResponseDTO>('getRoutingList', params);
    }

    getOpenWorkOrdersForRoutingScreenMassUpdate(params: GetRouteOperationStepsForMassUpdateRequestDTO) {
        return this.doPut<GetOpenWorkOrdersResponseDTO>('getOpenWorkOrdersForRoutingScreenMassUpdate', params);
    }

    getRoutingListWithPagination(params: RoutingListRequestDTO) {
        return this.doPut<RoutingListResponseDTO>('getRoutingListWithPagination', params);
    }

    getWoOpStepRelForWorkInstrcutionMassUpdate(params: GetWorkOrderOperationStepsForMassUpdateRequestDTO) {
        return this.doPut<GetWorkOrderOperationStepsForMassUpdateResponseDTO>('getWoOpStepRelForWorkInstrcutionMassUpdate', params);
    }

    massUpdateRoutingForWorkOrder(params: MassUpdateRoutingWorkOrderRequestDTO) {
        return this.doPut<GetWorkOrderOperationStepsForMassUpdateResponseDTO>('massUpdateRoutingForWorkOrder', params);
    }

    saveUpdateGtProcess(params: SaveUpdateGtProcessRequestDTO) {
        return this.doPut<GtProcessResponseDTO>('gt/saveUpdateGtProcess', params);
    }

    // RECONCILIATION: Validate GT Process selections against current query criteria
    validateGtProcessSelections(params: GtProcessSelectionValidationRequestDTO): Observable<HttpResponse<GtProcessSelectionValidationResponseDTO>> {
        return this.doPut<GtProcessSelectionValidationResponseDTO>('gt/validateSelections', params);
    }

    getRiInstructionMemoText(params: InspectionMemoRequestDTO) {
        return this.doPut<MemoResponseDTO>('RIInspection/memotext', params);
    }

    saveRiMaster(params: RiMasterSaveRequestDTO) {
        return this.doPut<SuccessDTO>('ri/saveRiMaster', params);
    }

    saveCustomElementDataForRi(params: RiCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('ri/dataCapture/saveData', params);
    }

    validateInspectionCompleteForInventoryList(params: RiResultSaveRequestDTO) {
        return this.doPut<AssociatedInventoryResponseDTO>("ri/validateInspectionCompleteForInventoryList", params);
    }

    getPartStatusRecord(params: PartStatusRequestDTO) {
        return this.doPut<PartStatusResponseDTO>('sm/getPartStatusRecord', params);
    }

    updateAssociatedInventories(params: UpdateAssociatedInventoriesRequestDTO) {
        return this.doPut<BaseDTO>("ri/updateAssociatedInventories", params);
    }

    updateSiRecordTotalQty(params: UpdateSiRecordTotalQtyRequestDTO) {
        return this.doPut<BaseDTO>('ri/updateSiRecordTotalQty', params);
    }

    skipRiInspect(params: RiSkipLotRequestDTO) {
        return this.doPut<RIIdentificationRecordDTO>("ri/skipRiInspect", params);
    }

    getRiRecordAuditList(params: RiRecordAuditListRequestDTO) {
        return this.doPut<RiRecordAuditListResponseDTO>('ri/getRiRecordAuditList', params);
    }

    getRiTransactHistList(params: RiTransactHistListRequestDTO) {
        return this.doPut<RiTransactHistListResponseDTO>('ri/getRiTransactHistList', params);
    }

    getAssociatedInventories(params: AssociatedInventoryRequestDTO) {
        return this.doPut<AssociatedInventoryResponseDTO>("ri/getAssociatedInventories", params);
    }

    getSIRecord(params: SiRecordsRequestDTO) {
        return this.doPut<SiRecordsResponseDTO>('Si/getSIRecords', params);
    }

    setSICreate(params: SiCreateRequestDTO) {
        return this.doPut<SiCreateResponseDTO>('Si/create', params);
    }

    getRiMaster(params: RiMasterRequestDTO) {
        return this.doPut<RiMasterResponseDTO>('ri/getRiMaster', params);
    }

    saveRiSubTierAssociation(params: SaveRiSubTierAssociationRequestDTO) {
        return this.doPut<BaseDTO>('ri/saveRiSubTierAssociation', params);
    }

    reProcessForAutomation(params: ReprocessForAutomationReqDTO) {
        return this.doPut<ReprocessForAutomationRespDTO>('ri/reprocessForAutomation', params);
    }

    massReassignRi(params: RiMassReassignRequestDTO) {
        return this.doPut<RiMassReassignResponseDTO>('ri/massReassign', params);
    }

    queryRiFai(params: RiFaiRequestDTO) {
        return this.doPut<RiFaiResultDTO>('ri/queryRiFai', params);
    }

    riRecordsinRange(params: RiFaiRequestDTO) {
        return this.doPut<SuccessDTO>('ri/queryRecordsInRange', params);
    }

    getManufacturer(params: ManufacturerRequestDTO, hideLoadPanel = false) {
        return this.doPut<ManufacturerUpdateResponseDTO>('cm/getManufacturer', params, hideLoadPanel);
    }

    getSupplierSubtiersList(request: SupplierListRequestDTO) {
        return this.doPut<SubtierSupplierListResponseDTO>('supplierMaster/getSubtierSuppliersList', request);
    }

    riGetRiNcHistory(params: RiNcHistoryRequestDTO) {
        return this.doPut<RiNcHistoryResponseDTO>('ri/getRiNcHistory', params);
    }

    getSiRecordsByPOWithRemainingQty(params: SelectSiRecordRequestDTO) {
        return this.doPut<SelectSiRecordResponseDTO>('ri/getSiRecordsByPOWithRemainingQty', params);
    }

    getRiInspectAuxData(params: RICriteriaAuxRequestDTO) {
        return this.doPut<RICriteriaAuxResponseDTO>("ri/getRiInspectAuxData", params);
    }

    getCommonCriteriaListForRiProcess(params: BusinessUnitOnlyRequestDTO) {
        return this.doPut<RiCommonCritListResponseDTO>("ri/commonCriteriaList", params);
    }

    riAddCritToInspection(params: RICriteriaInsertRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>("ri/addCritToInspection", params);
    }

    riAddBlankCriteria(params: RIBlankCritInsertRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>("ri/addBlankCritToInspect", params);
    }

    modifyBlankCriteria(params: RIBlankCritModRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>("ri/modifyBlankCrit", params);
    }

    riDeleteCriteria(params: RIDeleteCriteriaRequestDTO) {
        return this.doPut<SuccessDTO>("ri/deleteCriteria", params);
    }

    uploadRiCriteriaResults(params: QIFUploadDTO) {
        return this.doPut<RICriteriaListResponseDTO>("ri/uploadRiCriteriaResults", params);
    }

    getRiCustomDataCalcRunTimeData(params: GetCustomDataCalcRunTimeDataRequestDTO) {
        return this.doPut<GetCustomDataCalcRunTimeDataResponseDTO>('ri/getRiCustomDataCalcRunTimeData', params);
    }

    saveRiNumCustomDataCalcHist(params: SaveRiNumCustomDataCalcHistRequestDTO) {
        return this.doPut<SaveRiNumCustomDataCalcHistRequestDTO>('ri/saveRiNumCustomDataCalcHist', params);
    }

    riDeleteCriteriaRow(params: RIInspectSaveRequestDTO) {
        return this.doPut<SuccessDTO>('ri/deleteCriteriaRow', params);
    }

    riAddRemainingCriteriaRows(params: RIInspectSaveRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>('ri/addRemainingCriteriaRows', params);
    }

    riAddCriteriaRow(params: RIInspectSaveRequestDTO) {
        return this.doPut<RICriteriaListResponseDTO>('ri/addCriteriaRow', params);
    }

    getConfigurationForNonTraceableRI(params: TcGetLowerRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/getConfigurationForNonTraceableRI', params);
    }

    splitRiTransact(params: RITransactSplitRequestDTO) {
        return this.doPut<RITransactListResponseDTO>("ri/splitRiTransact", params);
    }

    getViewDpmResultsQueryResult(params: ViewDPMResultsQueryRequestDTO) {
        return this.doPut<ViewDpmResultsQueryResponseDTO>('sn/viewDpmResultsQuery', params);
    }

    getInspectionRecordsList(params: IpRecordsByDpmSnRequestDTO) {
        return this.doPut<IpRecordListResponseDTO>('sn/getIpRecordsByDpmSn', params);
    }

    getTransactionsHistory(params: SnTransactionsRequestDTO) {
        return this.doPut<SnTransactionsResponseDTO>('sf/getTransactionsHistory', params);
    }

    getSnSpecInstructionsForSnTransHist(params: SnSpecInstructionsRequestDTO) {
        return this.doPut<SnSpecInstructionsResponseDTO>('sn/getSnSpecInstructionsForSnTransHist', params);
    }

    getTraceElementTransactionsAuditTrail(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return this.doPut<GetTraceStatusInternCustSnRelHistResponseDTO>('sn/getTraceElementTransactionsAuditTrail', params);
    }

    updateDelTraceElemTransactions(params: SnTransHistUpdateDelRequestDTO) {
        return this.doPut<SnTransHistUpdateDelRequestDTO>('sn/updateDelTraceElemTransactions', params);
    }

    getRiFaiTransact(params: RiFaiTransactRequestDTO) {
        return this.doPut<RiFaiTransactResponseDTO>('ri/getRiFaiTransact', params);
    }

    deleteRiFAI(params: RiFaiSaveUpdateDTO) {
        return this.doPut<RiFaiSaveUpdateDTO>('ri/deleteRiFAI', params);
    }

    riFaiSaveUpdate(params: RiFaiSaveUpdateDTO) {
        return this.doPut<RiFaiSaveUpdateDTO>('ri/riFaiSaveUpdate', params);
    }

    getTraceElementStatusQueryResult(params: TraceElementStatusQueryRequestDTO) {
        return this.doPut<TraceElementStatusQueryResponseDTO>('sn/getTraceElementStatusQueryResult', params);
    }

    updateDelTraceElementStatus(params: TraceElementStatusUpdateDeleteRequestDTO) {
        return this.doPut<TraceElementStatusUpdateDeleteRequestDTO>('sn/updateDelTraceElementStatus', params);
    }

    getTraceElementStatusHistory(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return this.doPut<GetTraceStatusInternCustSnRelHistResponseDTO>('sn/getTraceElementStatusHistory', params);
    }

    SaveOrUpdateSpecificCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO) {
        return this.doPut<GtCalCriteriaSpecificCalibrationResponseDTO>("cm/saveOrUpdateSpecificCalibration", params);
    }

    deleteSpecificCalibration(params: GtCalCriteriaSpecificCalibrationRequestDTO) {
        return this.doPut<GtCalCriteriaSpecificCalibrationResponseDTO>("cm/deleteGtSpecificCrit", params);
    }

    existingCriteriaList(params: ExistingCriteriaRequestDTO) {
        return this.doPut<ExistingCriteriaResponseDTO>('gt/existingCriteriaList', params);
    }

    validateGtCritsFromCopyWiz(params: CopyGtCalCritsRequestDTO) {
        return this.doPut<CopyGtCalCritsRequestDTO>('gt/validateGtCritsFromCopyWiz', params);
    }

    createMultipleGtCriteriaFromCopyWiz(params: CopyGtCalCritsRequestDTO) {
        return this.doPut<BaseDTO>('gt/createMultipleGtCriteriaFromCopyWiz', params);
    }

    tcUlCompletionValidation(params: TcCheckUlValidationRequestDTO) {
        return this.doPut<TcCheckUlValidationResponseDTO>('tc/checkUlValidation', params);
    }

    getTcShelfLifeUpdateData(params: TcShelfLifeUpdateDataRequestDTO) {
        return this.doPut<TcShelfLifeUpdateDataResponseDTO>('tc/getTcShelfLifeUpdateData', params);
    }

    getLatestInventoryShelfLifeData(params: TcLatestInventoryShelfLifeDataRequestDTO) {
        return this.doPut<TcLatestInventoryShelfLifeDataResponseDTO>('tc/getLatestInventoryShelfLifeData', params);
    }

    updateInventoryFromTC(params: TcInventoryUpdateRequestDTO) {
        return this.doPut<BaseDTO>('tc/updateInventoryFromTC', params);
    }

    getTcmInventoryListByInventories(params: TcmInventoryListMassCompeletionRequestDTO) {
        return this.doPut<TcmInventoryListResponseDTO>('tcm/getTcmInventoryListMassCompletion', params);
    }

    getValidationResultForUpplorLevel(params: ConfigHistReportRequestDTO) {
        return this.doPut<BaseDTO>('tc/getValidationResultForUpplorLevel', params);
    }

    getTcSetup(qryParms: TraceableConfigurationSetupRequestDTO) {
        return this.doPut<TraceableConfigurationSetupResponseDTO>('traceableConfiguration/setup', qryParms);
    }

    queryTraceableList(params: QueryRequestDTO) {
        return this.doPut<TcConfigListResponseDTO>('tc/queryTcList', params);
    }

    getTcCompletionApprovalRecords(params: TcCompletionApprovalRecordsRequestDTO) {
        return this.doPut<SnUpperLevelListRepsonseDTO>('tc/getTcCompletionApprovalRecords', params);
    }

    massApproveTc(params: TcMassApproveRequestDTO) {
        return this.doPut<TcMassApproveCompleteResponseDTO>('tc/massApproveTc', params);
    }

    massCompleteTc(params: TcMassCompleteRequestDTO) {
        return this.doPut<TcMassApproveCompleteResponseDTO>('tc/massCompleteTc', params);
    }

    getLowerLevelListByUlsnList(params: TcLowerLevelListsForMassCompleteRequestDTO) {
        return this.doPut<TcLowerLevelListsForMassCompleteResponseDTO>('tc/getLowerLevelListByUlsnList', params);
    }

    filterTraceableConfiguration(params: TcFilterRequestDTO) {
        return this.doPut<TcFilterResponseDTO>('tc/filter', params);
    }

    getTraceableConfig(params: TcGetLowerRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/get', params);
    }

    getTraceableDrillDownData(params: TcGetLowerRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/getTcDrillDownData', params);
    }

    getDrillUpTraceableConfig(params: TcGetLowerRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/drillup', params);
    }

    getTcLowerLevelAudit(params: TraceableConfigurationLowerLevelAuditTrailRequestDTO) {
        return this.doPut<TraceableConfigurationLowerLevelAuditTrailRepsonseDTO>('traceableConfiguration/snLowerLevelAuditTrail', params);
    }

    getTcUpperLevelAudit(params: TraceableConfigurationUpperLevelAuditTrailRequestDTO) {
        return this.doPut<TcConfigListResponseDTO>('traceableConfiguration/snUpperLevelAuditTrail', params);
    }

    getTcLowerAudit(params: TcGetLowerAuditRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/getLowerAudit', params);
    }

    updateSnUpperLevel(params: UpdateSnUpperLevelRequestDTO) {
        return this.doPut<UpdateSnUpperLevelResponseDTO>('traceableConfiguration/updateSnUpperLevel', params);
    }

    completeTraceableConfigureation(params: traceableConfigurationCompleteRequestDTO) {
        return this.doPut<TcGetResponseDTO>('tc/complete', params);
    }

    updateTcLowerLevel(params: TraceableConfigurationUpdateLowerLevelRequestDTO) {
        return this.doPut<TraceableConfigurationUpdateLowerLevelResponseDTO>('traceableConfiguration/updateLowerLevel', params);
    }

    getNcSerialList(params: NcSerialListRequestDTO) {
        return this.doPut<NcSerialListResponseDTO>('nc/getNcSerialList', params);
    }

    checkLowerLevelRowInputs(qryParms: TraceableConfigurationPickListRequestDTO) {
        return this.doPut<LowerLevelRowValidationResponseDTO>('traceableConfiguration/validateLowerLevelRowInputs ', qryParms);
    }

    checkTcLlDups(qryParms: TraceableConfigurationGetRequestDTO) {
        return this.doPut<UlLlDupCheckResponseDTO>('traceableConfiguration/checkDupSNPNinLL', qryParms);
    }

    validateLowerLevel(qryParms: ValidateLowerLevelRequestDTO) {
        return this.doPut<ValidateLowerLevelResponseDTO>('traceableConfiguration/validateLowerLevel', qryParms);
    }

    deleteTcRecord(params: TcGetRequestDTO) {
        return this.doPut<BaseDTO>('tc/deleteRecord', params);
    }

    saveCustomElementDataForTraceableConfig(params: CustomElementTraceableConfigReqDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('tc/dataCapture/saveData', params);
    }

    getSavedCustomElementDataForTraceableConfig(params: TraceableConfigCustomDataRequestDTO) {
        return this.doPut<TraceableConfigCustomDataResponseDTO>('tc/dataCapture/getSavedData', params);
    }

    createIndependentTcRecord(params: StandaloneTcCreateRequestDTO) {
        return this.doPut<TcCreateResponseDTO>('tc/standaloneCreate', params);
    }

    getGtAssteRecordedHistList(params: GtResultToolUsageHistRequestDTO) {
        return this.doPut<GtResultToolUsageHistResponseDTO>('gt/assetsRecordedHistList', params, true);
    }

    getSrSetup(params: SrCategoryRequestDTO) {
        return this.doPut<SrCategoryResponseDTO>('configuration/suppliercategory/byName', params);
    }

    getInspToLotQtyList(params: GetInspToLotQtyListRequestDTO) {
        return this.doPut<GetInspToLotQtyListResponseDTO>('cm/getInspToLotQtyList', params);
    }

    saveSrCategory(params: SrCategoryUpdateRequestDTO) {
        return this.doPut<SrCategoryUpdateResponseDTO>('configuration/suppliercategory/update', params);
    }

    inspToLotQtySaveOrUpdate(params: InspToLotQtySaveOrUpdateRequestDTO) {
        return this.doPut<GetInspToLotQtyListResponseDTO>('cm/InspToLotQtySaveOrUpdate', params);
    }

    getMaintenanceDetailsHistoryList(params: GtIntervalResultRequestDTO) {
        return this.doPut<GtIntervalResultResponseListDTO>('gt/getMaintenanceDetails', params).pipe(map(response => response.body));
    }

    saveOrUpdateGtIntervalResult(params: SaveGtIntervalResultRequestDTO) {
        return this.doPut<SuccessDTO>('gt/saveOrUpdateMaintenanceDetails', params).pipe(map(response => response.body));
    }

    getDmViewerBusinessUnitObjList(params: DMDocumentQueryRequestDTO) {
        return this.doPut<DMViewerBUResponseDTO>("getDmViewerBusinessUnitObjList", params);
    }

    getWarehouseItemRelationList(params: GetWarehouseItemRelationListRequestDTO) {
        return this.doPut<GetWarehouseItemRelationListResponseDTO>("cm/getWarehouseItemRelationList", params);
    }

    updateWarehouseItemRelations(params: WarehouseMassUpdateRequestDTO) {
        return this.doPut<SuccessDTO>("cm/updateWarehouseItemRelations", params);
    }

    getSupplierDashboard(params: SupplierDashboardRequestDTO) {
        return this.doPut<SupplierDashboardReponseDTO>('dashboard/getSupplierRatingSummary', params);
    }

    dashboardGet(params: SFSWorkListQueryRequestDTO) {
        console.log("data for dashboardget svc called");
        const userData = this.getUser().getUserData();
        let request: SFSWorkListQueryRequestDTO = {};
        request.businessUnit = userData.businessUnit;
        request.partNumber = params.partNumber;
        request.workOrder = params.workOrder;
        request.workCenter = params.workCenter;
        request.currentOperation = params.currentOperation;
        request.lastOperation = params.lastOperation;
        request.dateReleased = params.dateReleased;
        request.factoryCode = params.factoryCode;
        request.warehouse = params.warehouse;
        request.serialNumber = params.serialNumber;
        request.workOrderStatus = params.workOrderStatus;
        request.maxRecordCount = userData.setupObj.maxRecordCount; //not in the query form how to get
        // them
        request.masterBusinessUnit = userData.masterBusinessUnit;
        request.projectAccess = params.projectAccess;
        request.activateProjAccs = params.activateProjAccs;
        request.sigNumOfPrjCh = params.sigNumOfPrjCh;
        request.inclNullProjects = params.inclNullProjects;
        request.loginId = params.loginId;
        console.log(request);

        // // do more error checking
        return this.doPut<SFSWorkListQueryResponseDTO>('sfs/worklistquery', request);
    }

    getDashboardSerials(params: WorkOrderSerialsAndStatusRequestDTO) {
        console.log("Calling getDashboardSerials");
        const userData = this.getUser().getUserData();
        let request: WorkOrderSerialsAndStatusRequestDTO = {};
        request.businessUnit = userData.businessUnit;
        request.workOrder = params.workOrder;
        request.partNum = params.partNum;
        request.masterBusinessUnit = params.masterBusinessUnit;
        return this.doPut<WorkOrderSerialsAndStatusResponseDTO>('sfs/getWorkOrderSerialsAndStatus', request);
    }

    getDashboardPreferences(params: DashboardQueryDTO) {
        return this.doPut<ChartDTO[]>('dashboard/getDashboardPreferences', params);
    }

    updateDashboardPrefs(params: SQMDashboardPrefsDTO) {
        return this.doPut<UserSavedQueryResponseDTO>('sqm/updateSQMDashboardPreferences', params);
    }

    loadCharts(params: DashboardQueryDTO) {
        return this.doPut<Map<string, Object>[]>('dashboard/loadChartData', params);
    }

    getActionCountData(params: DashboardCountRequestDTO) {
        return this.doPut<DashboardCountResponseDTO>('dashboard/getActionCounts', params);
    }

    getDataForDashboardChart(params: DashboardQueryDTO, hideLoadPanel?: boolean) {
        return this.doPut<Map<string, Object>[]>("dashboard/loadChartData", params, hideLoadPanel);
    }

    getAllChartsForUserType(params: DashboardQueryDTO) {
        return this.doPut<DashboardResponseDTO[]>("dashboard/getCharts", params);
    }

    getDashboardPreferencesForUserType(params: DashboardQueryDTO) {
        return this.doPut<DashboardResponseDTO[]>("dashboard/getCharts", params);
    }

    assignChartToDashboard(params: DashboardQueryDTO) {
        return this.doPut<string>("dashboard/assignChartToDashboard", params);
    }

    addChartToDashboard(params: DashboardQueryDTO) {
        return this.doPut<boolean>('dashboard/addChartToDashboard', params);
    }

    removeChartFromDashboard(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/removeChartFromDashboard", params);
    }

    getAllCharts(params?) {
        return this.doPut<DashboardResponseDTO[]>('dashboard/listAllCharts');
    }

    getDrillDownData(params: DashboardQueryDTO) {
        return this.doPut<DashboardDrillDownDTO>("dashboard/drillDown", params);
    }

    getSupervisedLoginIdList(params: SupervisedLoginIdRequestDTO) {
        return this.doPut<SupervisedLoginIdResponseDTO>('getSupervisedLoginIdList', params);
    }

    getDashboardTrendData(params: DashboardCountRequestDTO) {
        return this.doPut<DashboardTrendDataListResponseDTO>('dashboard/getDashboardTrendData', params);
    }

    deleteDashboardTrendRow(params: DashboardUserTrendDeleteRequestDTO) {
        return this.doPut<DashboardTrendDataListResponseDTO>('dashboard/deleteDashboardTrendRow', params);
    }

    getDashboardConfigListForCreate() {
        return this.doPut<GDashboardConfigListForCreateResponseDTO>('dashboard/getDashboardConfigListForCreate');
    }

    saveCopyWizardGtMasterRecords(params: CopyWizardGtmasterRecordsSaveRequestDTO) {
        return this.doPut<CopyWizardGtmasterRecordsSaveResponseDTO>('gt/saveOrUpdateCopyWizardGtmasterRecords', params);
    }

    saveUpdateGTMaster(params: GtMasterRequestDTO) {
        return this.doPut<GtMasterResponseDTO>('gt/saveOrUpdateGtmaster', params);
    }

    lockGtMaster(params: RecordLockingRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('gt/lockGtMaster', params, true);
    }

    unlockGtMaster(params: RecordLockingRequestDTO) {
        return this.doPut<RecordLockingResponseDTO>('gt/unlockGtMaster', params);
    }

    validateGtMaster(params: GtMasterRequestDTO) {
        return this.doPut<GtMasterResponseDTO>('gt/validateGtMaster', params);
    }

    getSavedCustomElementDataForGt(params: GtCustomDataGetRequestDTO) {
        return this.doPut<GtCustomDataGetResponseDTO>('gt/dataCapture/getSavedData', params);
    }

    saveCustomElementDataForGt(params: GtCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('gt/dataCapture/saveData', params);
    }

    recordLockStatusWithValue(params: RecordLockingRequestDTO) {
        return this.doPut<RecordLockStatusDTO>('recordLockStatusWithValue', params);
    }

    queryGtMaster(params: QueryRequestDTO) {
        return this.doPut<GtMasterResponseListDTO>("gt/queryGtMaster", params);
    }

    getgtMasterRevisiomHistory(params: GtMasterHistRequestDTO) {
        return this.doPut<GtMasterHistResponseListDTO>("gt/getGtMasterHist", params);
    }

    massUpdateGtMaster(params: GTMasterMassUpdateRequestDTO) {
        return this.doPut<BaseDTO>("massUpdateGtMaster", params);
    }

    saveUpdateDeleteGtRoomLocationRel(params: GtAssetToStockRoomSaveUpdateDeleteRequestDTO) {
        return this.doPut<GtAssetToStockRoomResponseDTO>('gt/saveUpdateDeleteGtRoomLocationRel', params);
    }

    getTestStationAuditTrail(params: GtTestStationAuditRequestDTO) {
        return this.doPut<GtTestStaionAuditTrailResponseDTO>('gt/getTestStationAuditTrail', params);
    }

    getgtMasterTestStation(params: GtTstStationRequestDTO) {
        return this.doPut<GtTstStationResponseListDTO>("gt/getGtTstStation", params);
    }

    saveAndUpdateGtTstStation(params: GtTstStationRequestListDTO) {
        return this.doPut<GtTstStationResponseListDTO>('gt/saveAndUpdateGtTstStation', params);
    }

    getgtMasterStnToolRelation(params: GtStdUsedRequestDTO) {
        return this.doPut<GtStdUsedResponeListDTO>("gt/getGtStdUsed", params);
    }

    saveAndUpdareGtStdUsed(params: GtStdUsedRequestListDTO) {
        return this.doPut<GtStdUsedResponeListDTO>('gt/saveAndUpdareGtStdUsed', params);
    }

    updateGtEscalationVoidDocument(params: GtPreventMaintenanceRequestDTO) {
        return this.doPut<GtPreventMaintenanceResponseListDTO>("gt/saveOrUpdateGtPreventMaintenance", params);
    }

    getGtMasterToolUsage(params: GtMasterUsageRequestDTO) {
        return this.doPut<GtMasterUsageResponseListDTO>("gt/getGtMasterUsage", params);
    }

    getTraceableIndenturedLists(params: TraceableIndenturedListsRequestDTO) {
        return this.doPut<TraceableIndenturedListsResponseDTO>('getTraceableIndenturedLists', params);
    }

    getTcManageIndentureList(params: TraceableIndenturedViewRequestDTO) {
        return this.doPut<TraceableIndenturedViewResponseDTO>('getTraceableIndenturedView', params);
    }

    updateGSerialAssign(params: updateGSerialAssignRequestDTO) {
        return this.doPut<updateGSerialAssignResponse>('serial/updateGSerialAssign', params);
    }

    getCheckDeviceApproval(qryParms: DeviceApprovalRequestDTO) {
        return this.doPut<DeviceApprovalResponseDTO>('checkDeviceApproval', qryParms);
    }

    getapproveDeviceApproval(qryParms: ApproveDeviceApprovalRequestDTO) {
        return this.doPut<DeviceApprovalResponseDTO>('approveDeviceApproval', qryParms);
    }

    getSnUpperLevelHistory(params: TcGetRequestDTO) {
        return this.doPut<SnUpperLevelListRepsonseDTO>('deviceApproval/snUpperLevelHistory', params);
    }

    updateDrillDownOperations(params: UpdateDrillDownOperationsRequestDTO) {
        return this.doPut<BaseDTO>('traceableConfiguration/updateDrillDownOperations', params);
    }

    getSnProcReportTypeList() {
        return this.doPut<SnProcReportTypeListDTO>('sn/getSnProcReportTypeList');
    }

    getSupplierSites(request: SupplierSiteCodeRequestDTO) {
        return this.doPut<SupplierSiteCodeListDTO>('sm/getSupplierSites', request);
    }

    validateGVendor(params: ValidateGVendorsRequestDTO) {
        return this.doPut<ValidateGVendorsResponseDTO>('sm/validateGVendors', params);
    }

    reactivateSupplier(params: BaseSupplierRequestDTO) {
        return this.doPut<SmCreateOrUpdateResponseDTO>('sm/reactivateSupplier', params);
    }

    deleteSmRecord(params: BaseSupplierRequestDTO) {
        return this.doPut<SmCreateOrUpdateResponseDTO>('sm/supplier/delete', params);
    }

    saveSmRecord(params: SmCreateOrUpdateRequestDTO) {
        return this.doPut<SmCreateOrUpdateResponseDTO>('sm/createOrUpdate', params);
    }

    getSavedCustomElementDataForSr(params: SrCustomDataGetRequestDTO) {
        return this.doPut<SrCustomDataGetResponseDTO>('sr/dataCapture/getSavedData', params);
    }

    getSupplierType(params: CodeRequestDTO) {
        return this.doPut<SupplierTypeListingResponseDTO>('configuration/supplierType/list', params);
    }

    getSupplierSubtiers(request: SupplierListRequestDTO) {
        return this.doPut<SubtierSupplierResponseDTO>('supplierMaster/getSubtierSuppliers', request);
    }

    previewSrQICRanks(params: SrQICRanksPreviewRequestDTO) {
        return this.doPut<SrQICRanksPreviewResponseDTO>('sm/previewSrQICRanks', params);
    }

    getSupplierStatus(request: BaseSupplierRequestDTO) {
        return this.doPut<SupplierStatusListResponseDTO>('supplierMaster/supplierStatus/list', request);
    }

    saveSupplierStatus(request: SupplierStatusUpdateRequestDTO, hideLoadPanel) {
        return this.doPut<SupplierStatusListResponseDTO>('supplierMaster/supplierStatus/update', request, hideLoadPanel);
    }

    validatePartAndMfgPart(params: PartValidateRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<ResultAndMessage>('sm/validatePart', params, hideLoadPanel);
    }

    saveSmAddress(params: SiteDetailsCreateOrUpdateRequestDTO) {
        return this.doPut<SiteDetailsCreateOrUpdateResponseDTO>('sm/createOrUpdateSiteDetails', params);
    }

    getSMPartCertification(params: BaseSupplierRequestDTO) {
        return this.doPut<SrPnCertListDTO>('sm/supplierPartCertifications/list', params);
    }

    updatePartCertification(params: SupplierPartCertificationListDTO, hideLoadPanel?: boolean) {
        return this.doPut<SrPnCertListDTO>('sm/supplierPartCertifications/update', params, hideLoadPanel);
    }

    getPnCertParams(params: SrCategoryRequestDTO, hideLoadPanel?: boolean) {
        return this.doPut<SrPnCertParamsResponseDTO>('sm/supplierPartCertifications/params', params, hideLoadPanel);
    }

    getQualitativeAnalysisData(params: SrQICRanksRequestDTO) {
        return this.doPut<SrQICRanksResponseDTO>('sm/getQualitativeAnalysisData', params);
    }

    saveQualitativeAnalysisData(params: SrQICRanksSaveRequestDTO) {
        return this.doPut<SrQICRanksSaveResponseDTO>('sm/updateSrQICRanks', params);
    }

    getSrQicRanksAudit(params: SrQICRanksAuditRequestDTO) {
        return this.doPut<SrQICRanksAuditResponseDTO>('sm/getSrQICRanksAudit', params);
    }

    deleteGDmVendorRel(params: DmDocumentSaveRequestDTO) {
        return this.doPut<GDmVendorRelResultDTO>('sm/deleteGDmVendorRel', params);
    }

    getDmDocumentList(params: DmDocumentRequestDTO) {
        return this.doPut<DmDocumentListResultDTO>('sm/dmDocumentList', params);
    }

    addGDmVendorRel(params: DmDocumentSaveRequestDTO) {
        return this.doPut<DMRepositoryResultDTO>('sm/addGDmVendorRel', params);
    }

    getCommodityStatusList(params: SrCommodityStatusRequestDTO) {
        return this.doPut<SrCommodityStatusListResponseDTO>('sm/commodityStatusList', params);
    }

    saveCommodityStatus(params: SrCommodityStatusSaveRequestDTO) {
        return this.doPut<SrCommodityStatusSaveResponseDTO>('sm/saveCommodityStatus', params);
    }

    processCommodityStatusMassUpdate(params: SrCommodityStatusMassUpdateRequestDTO) {
        return this.doPut<SrCommodityStatusMassUpdateResponseDTO>('sm/commodityStatusMassUpdate', params);
    }

    deleteCommodityStatus(params: SrCommodityStatusSaveRequestDTO) {
        return this.doPut<boolean>('sm/deleteCommodityStatus', params);
    }

    getCommCodeList(params: CodeRequestDTO) {
        return this.doPut<CommCodeListResponseDTO>('sm/getCommCodeList', params);
    }

    getHostOrganizationList(params: CodeRequestDTO) {
        return this.doPut<GBusinessUnitResponseDTO>('sm/getHostOrganization', params);
    }

    getGVendor(params: GVendorRequestDTO) {
        return this.doPut<GVendorResultDTO>('sm/getGVendor', params);
    }

    deletePartStatus(params: PartStatusSaveRequestDTO) {
        return this.doPut<boolean>('sm/deletePartStatus', params);
    }

    getPartStatusList(params: PartStatusRequestDTO) {
        return this.doPut<PartStatusListResponseDTO>('sm/partStatusList', params);
    }

    processPartStatusMassUpdate(params: PartStatusMassUpdateRequestDTO) {
        return this.doPut<PartStatusMassUpdateResponseDTO>('sm/partStatusMassUpdate', params);
    }

    getCapabilities(params: CodeRequestDTO) {
        return this.doPut<CapabilityCodesListResponseDTO>('configuration/capability/list', params);
    }

    getProcessCapabilities(params: BaseSupplierRequestDTO) {
        return this.doPut<SupplierProcessCapabilityListResponseDTO>('supplierMaster/supplierProcessCapability/list', params);
    }

    updateProcessCapabilities(params: ProcessCapabilityUpdateRequestDTO, hideLoadPanel: boolean) {
        return this.doPut<ProcessCapabilityUpdateResponseDTO>('supplierMaster/supplierProcessCapability/update', params, hideLoadPanel);
    }

    addSupplierSubtier(params: SubtierSupplierAddDTO) {
        return this.doPut<SubtierSupplierListResponseDTO>('supplierMaster/addSubtierSupplier', params);
    }

    delSupplierSubtier(params: SubtierSupplierDeleteDTO) {
        return this.doPut<SubtierSupplierListResponseDTO>('supplierMaster/delSubtierSupplier', params);
    }

    saveCustomElementDataForSr(params: SrCustomDataSaveRequestDTO) {
        return this.doPut<CustomElementSaveResponseDTO>('sr/dataCapture/saveData', params);
    }

    getSiteDetails(params: SiteDetailsRequestDTO) {
        return this.doPut<SiteDetailsResultDTO>('supplierMaster/getSiteDetails', params);
    }

    getSiteDetailsList(params: BaseSupplierRequestDTO) {
        return this.doPut<SiteDetailsListResultDTO>('sm/getSiteDetailsList', params);
    }

    getReportSetupRecord(params: VendorReportSetupRequestDTO) {
        return this.doPut<VendorReportSetupResponseDTO>('sm/getReportSetupRecord', params);
    }

    saveReportSetupRecord(params: VendorReportSetupSaveRequestDTO) {
        return this.doPut<VendorReportSetupSaveResponseDTO>('sm/saveReportSetupRecord', params);
    }

    getSurveyRecord(params: VendorSurveyRequestDTO) {
        return this.doPut<VendorSurveyResponseDTO>('sm/getSurveyRecord', params);
    }

    saveSurveyRecord(params: VendorSurveyCreateOrUpdateRequestDTO) {
        return this.doPut<VendorSurveyCreateOrUpdateResponseDTO>('sm/saveSurveyRecord', params);
    }

    getCurrentRating(request: BaseSupplierRequestDTO) {
        return this.doPut<SupplierRatingDTO>('SupplierPerformance/getCurrentRatings', request);
    }

    getSMRatingHistory(params: SupplierRatingHistoryRequestDTO) {
        return this.doPut<SupplierRatingListDTO>('SupplierPerformance/getRatingHistory', params);
    }

    getSupplierAuditList(params: BaseSupplierHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/supplierHistory', params).pipe(map(response => response.body));
    }

    getSupplierProcessCapabilitiesForHist(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/supplierProcessCapability/history', params).pipe(map(response => response.body));
    }

    getPartStatusBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/getPartStatusBySupplierRevision', params).pipe(map(response => response.body));
    }

    getSupplierAddressBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/supplierAddress/history', params).pipe(map(response => response.body));
    }

    getSupplierReportSetupBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/supplierReportSetup/history', params).pipe(map(response => response.body));
    }

    getSupplierStatusHistBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/supplierStatus/history', params).pipe(map(response => response.body));
    }

    getCommodityStatusBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/getCommodityStatusBySupplierRevision', params).pipe(map(response => response.body));
    }

    getSupplierCurrentRatingBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/currentRating/history', params).pipe(map(response => response.body));
    }

    getDocumentsForSupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/getDocumentsForSupplierRevision', params).pipe(map(response => response.body));
    }

    getSupplierSurveyResultsBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/surveyResults/history', params).pipe(map(response => response.body));
    }

    getSubtiersForSupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/getSubtiersForSupplierRevision', params).pipe(map(response => response.body));
    }

    getPartCertificationBySupplierRevision(params: BaseSupplierChildHistoryRequestDTO) {
        return this.doPut<BaseSupplierHistoryListResponseDTO>('sm/getPartCertificationBySupplierRevision', params).pipe(map(response => response.body));
    }

    reactivateSmAddress(params: SiteDetailsReactivateRequestDTO) {
        return this.doPut<SiteDetailsCreateOrUpdateResponseDTO>('sm/reactivateSiteDetails', params);
    }

    saveCaSupplierRecoveryPopupData(params: caSupplierRecoverySaveRequestDTO) {
        return this.doPut<CaSupplierRecoveryDataDTO>("ca/saveCaSupplierRecoveryPopupData", params).pipe(map(response => response.body));
    }

    getDefectCodeListByOperation(params: TestInspectDefectCodeListRequestDTO) {
        return this.doPut<TestInspectDefectCodeResponseDTO>('testInspect/getDefectCodeListByOperation', params);
    }

    getTestInspectionSetup(params: TestInspectCreateSetupRequestDTO) {
        return this.doPut<TestInspectCreateSetupResponseDTO>('testInspect/getTestInspectSetup', params);
    }

    getCaSupplierRecoveryPopupData(params: CaClsLetterRequestDTO) {
        return this.doPut<CaSupplierRecoveryDataDTO>("ca/getCaSupplierRecoveryPopupData", params).pipe(map(response => response.body));
    }

    getCaSupplierRecoveryDocumentTypes(params: CaClsLetterRequestDTO) {
        return this.doPut<CaSupplierRecoveryDataDTO>("ca/getCaSupplierRecoveryDocumentTypes", params).pipe(map(response => response.body));
    }

    getgtProcessData(params: GtProcessRequestDTO) {
        return this.doPut<GtProcessResponseDTO>('gt/gtProcessData', params);
    }

    reverseCalibrationRecord(params: GtReverseRequestDTO) {
        return this.doPut<BaseDTO>('gt/reverseCalibrationRecord', params);
    }

    getSkillLevelListByLoginId(params: SkillLevelListByLogInIdRequestDTO) {
        return this.doPut<SkillLevelListByLoginIdResponseDTO>('tm/getSkillLevelListByLoginId', params);
    }

    gtProcessDeleteCritRow(params: DeleteGtProcessRowRequestDTO) {
        return this.doPut<GtProcessResponseDTO>('gt/gtProcessDeleteCritRow', params);
    }

    queryGtProcessList(params: QueryRequestDTO) {
        return this.doPut<GtProcessResponseListDTO>("gt/queryGtProcessList", params);
    }

    getGtCalibrationRecord(params: GtProcCalibPmResultsRequestDTO) {
        return this.doPut<GtProcCalibResultsResponseDTO>('gt/getGtCalibrationRecord', params);
    }

    getGtCalResultList(params: GtCalResultRequestDTO) {
        return this.doPut<GtCalResultResponseDTO>('gt/getGtCalResultList', params);
    }

    getGtStdToolsUsed(params: GtProcCalibPmResultsRequestDTO) {
        return this.doPut<StandardToolUsedResponseList>('gt/getGtStdToolsUsed', params);
    }

    getGtStdToolsUsedHistoryList(params: GtProcCalibPmResultsRequestDTO) {
        return this.doPut<StandardToolUsedHistoryResponseDTO>('gt/getGtStdToolsUsedHistoryList', params);
    }

    saveUpdateDeleteCalibStdTools(params: GtCalibStdToolSaveUpdateRequestDTO) {
        return this.doPut<GtCalibStdToolSaveUpdateRequestDTO>('gt/saveUpdateDeleteCalibStdTools', params);
    }

    updateGtCalibResultRecord(params: GtUpdateCaliResultsRequestDTO) {
        return this.doPut<GtProcCalibResultsResponseDTO>('gt/updateGtCalibResultRecord', params);
    }

    getGtPmSchedulingList(params: GtProcCalibPmResultsRequestDTO) {
        return this.doPut<GtPrevMaintSchedulingResponseDTO>('gt/getGtPmSchedulingList', params);
    }

    getHostInventoryList(params: QueryRequestDTO) {
        return this.doPut<TcmHostInventoryListResponseDTO>('tcm/getHostInventoryList', params);
    }

    getTestInspectSerialAssign(params: TestInspectSerialRequestDTO) {
        return this.doPut<TestInspectSerialResponseDTO>('testInspect/getTestInspectSerialAssign', params);
    }

    queryPersonnelToSkillRel(params: QueryRequestDTO) {
        return this.doPut<PersonnelToSkillRelationQueryResponseDTO>('tm/queryPersonnelToSkillRel', params);
    }

    getSkillLevelListByPersonnel(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.doPut<SkillRelationRecordsListResponseDTO>('tm/getSkillLevelListByPersonnel', params);
    }

    saveUpdateDeletePersonnelToSkillRel(params: PersonnelToSkillRelationSaveUpdateDelRequestDTO) {
        return this.doPut<BaseDTO>('tm/saveUpdateDeletePersonnelToSkillRel', params);
    }

    getSkillToEmpTestList(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.doPut<SkillsTestResultsResponseDTO>('tm/getSkillToEmpTestList', params);
    }

    getTmEmptToSkillHistoryList(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.doPut<EmployeeToSkillRelationHistoryResponseDTO>('tm/tmEmptToSkillHistoryList', params);
    }
    getUserFavorites(params: UserSettingsRequestDTO) {
        return this.doPut<UserSettingsResponseDTO>('web/getUserFavorites', params).pipe(map(response => response.body));
    }

    getGtMenuItemAccess(params: GtMenuItemAccessRequestDTO) {
        return this.doPut<MenuItemAccessMapRespDTO>("getGtMenuItemAccess", params).pipe(map(response => response.body));
    }

    getGtPwadmin(params: GtPwadminRequestDTO) {
        return this.doPut<GtPwadminResponseDTO>("gt/getGtPwadmin", params).pipe(map(response => response.body));
    }

    getSFEPwAdminApp(params: pwAdminRequestDTO) {
        return this.doPut<sfePwAdminResponseDTO>('sf/pwAdmin', params).pipe(map(response => response.body));
    }

    getUserFromServer() {
        return this.doPut<UserLoginResponseDTO>('sqm/getUser', {});
    }

    getUserFromServerWhenChangeBusinessUnit(params: UserLoginRequestDTO) {
        return this.doPut<UserLoginResponseDTO>('sqm/getUser', params, null);
    }

    getLanguage(language: getLanguageRequestDTO) {
        return this.doPut<Object>('iframe/getLangProps', language);
    }

    checkWhoRespInternal(params: UserLoginRequestDTO) {
        return this.doPut<boolean>('checkWhoRespInternal', params).pipe(map(response => response.body));
    }

    setDefaultBusinessUnit(BUInfo: setDefaultBURequestDTO) {
        return this.doPut<setDefaultBUResponseDTO>('setDefaultBU', BUInfo).pipe(map(response => response.body));
    }

    saveUserPref(params: UserSettingsRequestDTO) {
        return this.doPut<UserSettingsResponseDTO>('web/setUserPreferences', params).pipe(map(response => response.body));
    }

    changePassword(userInfo: UserChangePasswordRequestDTO) {
        return this.doPut<UserChangePasswordResponseDTO>('changePassword', userInfo).pipe(map(response => response.body));
    }

    createPin(pinInfo: { pin: string; confirmPin: string }) {
        return this.doPut<UserChangePasswordResponseDTO>('createPin', pinInfo).pipe(map(response => response.body));
    }

    verifyPin(pinInfo: { pin: string }) {
        return this.doPost<UserChangePasswordResponseDTO>('verifyPin', pinInfo).pipe(map(response => response.body));
    }

    changeOtherPassword(userInfo: OtherUserChangePasswordRequestDTO) {
        return this.doPut<UserChangePasswordResponseDTO>('changeOtherUserPassword', userInfo).pipe(map(response => response.body));
    }

    changeOtherUserPin(userInfo: OtherUserChangePinRequestDTO) {
        return this.doPut<UserChangePasswordResponseDTO>('changeOtherUserPin', userInfo).pipe(map(response => response.body));
    }

    checkPinHistory(userInfo: OtherUserChangePinRequestDTO) {
        return this.doPut<UserChangePasswordResponseDTO>('checkPinHistory', userInfo).pipe(map(response => response.body));
    }

    authenticatePin(userInfo: OtherUserChangePinRequestDTO) {
        return this.doPut<UserChangePasswordResponseDTO>('authenticatePin', userInfo).pipe(map(response => response.body));
    }

    changePin(userInfo: OtherUserChangePinRequestDTO) {
        return this.doPut<UserChangePasswordResponseDTO>('changePin', userInfo).pipe(map(response => response.body));
    }

    supervisorAuthenticateForSamlUsers(params: SupervisorAuthenticateRequestDTO) {
        return this.doPut<SupervisorAuthenticateResponseDTO>('sf/supervisorValidateForSamlUsers', params).pipe(map(response => response.body));
    }

    loginSuccess(loginId: string, businessUnit: string) {
        let params: UserLoginRequestDTO = {
            "loginId": loginId,
            "businessUnit": businessUnit
        };
        return this.doPut<UserLoginResponseDTO>('loginSuccess', params);
    }

    saveUserFavorites(params: UserSettingsRequestDTO) {
        return this.doPut<UserSettingsResponseDTO>('web/setUserFavorites', params).pipe(map(response => response.body));
    }

    getServerLogs(params: ServerLogRequestDTO) {
        return this.doPut<ServerLogResponseDTO>('getServerLogs', params);
    }

    getServerLogsForEmail(params: ServerLogRequestDTO) {
        return this.doPut<AttachmentResponseDTO>('getServerLogsForEmail', params);
    }

    sendServerLogEmail(params: EmailWithAttachmentSendDTO) {
        return this.doPut<BaseDTO>('sendServerLogEmail', params);
    }

    deleteServerLogEmailAttachments(params: AttachmentRequestDTO, hideLoadPanel: boolean) {
        return this.doPut<BaseDTO>('deleteServerLogEmailAttachments', params, hideLoadPanel);
    }

    getAllowedbusinessUnitList(params: BaseRequestDTO) {
        return this.doPut<AllowedBusinessUnitList>('bu/getBusinessUnitHistory', params);
    }

    testQuery(params: TestQueryRequestDTO) {
        return this.doPut<TestQueryResponseDTO>('dashboard/testQuery', params);
    }

    testDefinedQuery(params: GDashboardConfigWebQuery) {
        return this.doPut<TestQueryResponseDTO>('dashboard/testDefinedQuery', params);
    }

    getColumnListForFreeForm(params: DashboardQueryDTO) {
        return this.doPut<ColumnListResponseDTO>('dashboard/getColumnList', params);
    }

    getDefaultDashboardEmailTemplate(params: BaseRequestDTO) {
        return this.doPut<DefaultDashboardNotificationTemplateDTO>('dashboard/getDefaultDashboardEmailTemplate', params);
    }

    getQueries() {
        return this.doPut<DashboardResponseDTO[]>("dashboard/getQueries", {});
    }

    getQueryDetails(params: DashboardQueryDTO) {
        return this.doPut<DashboardResponseDTO>("dashboard/getQuery", params);
    }

    getDataManagerDataSources() {
        return this.doPut<DashboardResponseDTO>("dashboard/queryTypes", {});
    }

    getOperatorsForQueryType(params: QuerySetupRequestDTO) {
        return this.doPut<QuerySetupResponseDTO>("query/getQuerySetup", params);
    }

    getCharts(params: DashboardQueryDTO) {
        return this.doPut<DashboardResponseDTO[]>('dashboard/getCharts', params);
    }

    getFieldsForQueryType(params: DashboardQueryDTO) {
        return this.doPut<QFieldDTO[]>("dashboard/getFieldsForQueryType", params);
    }

    deactivateChart(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/disableChart", params);
    }

    getChart(params: DashboardQueryDTO) {
        return this.doPut<DashboardResponseDTO>("dashboard/getChart", params);
    }

    saveChart(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/saveChart", params);
    }

    updateChart(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/updateChart", params);
    }

    insertDashboardTrendRow(params: DashboardUserTrendInsertRequestDTO) {
        return this.doPut<DashboardTrendDataListResponseDTO>('dashboard/insertDashboardTrendRow', params);
    }

    reorderDashboardTrendRows(params: ReorderDashboardTrendRequestDTO) {
        return this.doPut<DashboardTrendDataListResponseDTO>('dashboard/reorderDashboardTrendRows', params);
    }

    getActionCountsForApporvalGroup(params: DashboardCountRequestDTO) {
        return this.doPut<DashboardCountResponseDTO>('dashboard/getActionCountsForApprovalGroup', params);
    }

    refreshTrendData(params: RefreshDataRequestDTO) {
        return this.doPut<DashboardTrendDataListResponseDTO>('dashboard/refreshTrendData', params);
    }

    saveChartOrdersForDashboard(params: SaveChartOrdersInGDashboardUserWebRequestDTO) {
        return this.doPut<BaseDTO>('dashboard/saveChartOrdersInGDashboardUserWeb', params);
    }

    getDataForDashboardQuery(params) {
        return this.doPut('dashboard/refreshChartData', params);
    }

    deleteChart(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/removeChartFromDashboard", params, true); // should be doPost
    }

    getDashboardModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.doPut<MdPwadminResponseDTO>('getmodulesetupdata', params);
    }

    getOperatorStatus(params: SFEDashboardOperatorRequestDTO) {
        return this.doPut<SFEDashboardOperatorResponseDTO>('SFEDashboard/getOperatorStatus', params);
    }

    getOperatorRecentActivity(params: SFEDashboardRecentActivityRequestDTO) {
        return this.doPut<SFEDashboardRecentActivityResponseDTO>('SFEDashboard/getOperatorRecentActivity', params);
    }

    getOperatorNcActivity(params: SFEDashboardRecentActivityRequestDTO) {
        return this.doPut<SFEDashboardNcActivityResponseDTO>('SFEDashboard/getOperatorNcActivity', params);
    }

    getOperatorSkills(params: SFEDashboardRecentActivityRequestDTO) {
        return this.doPut<SFEDashboardSkillsResponseDTO>('SFEDashboard/getOperatorSkills', params);
    }

    getWorkAssignments(params: SFEDashboardOperatorRequestDTO) {
        return this.doPut<SFEDashboardWorkAssignmentsResponseDTO>('SFEDashboard/getWorkAssignments', params);
    }

    saveSfeOperator(params: SFEDashboardSaveOperatorRequestDTO) {
        return this.doPut<BaseDTO>('SFEDashboard/saveSfeOperator', params);
    }

    saveOrUpdateAccessControlModule(params) {
        return this.doPut('saveaccesscontrolmoduledata', params);
    }

    saveOrUpdateAdvProductQualityModule(params) {
        return this.doPut('saveOrUpdateAdvProductQualityModule', params);
    }

    saveOrUpdateAuditManagementModule(params) {
        return this.doPut('saveauditmanagementmoduledata', params);
    }

    saveOrUpdateComplaintHandlingModule(params) {
        return this.doPut('savecomplainthandlingmoduledata', params);
    }

    saveOrUpdateCorrectiveActionModule(params) {
        return this.doPut('savecorrectiveactionmoduledata', params);
    }

    saveOrUpdateDocumentManagementModule(params) {
        return this.doPut('savedocumentmanagementmoduledata', params);
    }

    saveOrUpdateFailureModeEffectsModule(params) {
        return this.doPut('saveOrUpdateFailureModeEffectsModule', params);
    }

    saveOrUpdateGageAndToolModule(params) {
        return this.doPut('savegageandtoolmoduledata', params);
    }

    saveOrUpdateInProcessInspectionModule(params) {
        return this.doPut('saveinprocessinspectionmoduledata', params);
    }

    saveOrUpdatemasterDataModule(params) {
        return this.doPut("savemasterdatamoduledata", params);
    }

    saveOrUpdateNonConformanceModule(params) {
        return this.doPut('savenonconformancemoduledata', params);
    }

    getModuleSetupDataForTM(params: ModuleSetupRequestDTO) {
        return this.doPut<TmPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForSFE(params: ModuleSetupRequestDTO) {
        return this.doPut<sfePwAdminResponseDTO>('getmodulesetupdata', params);
    }

    getModuleSetupDataForRI(params: ModuleSetupRequestDTO) {
        return this.doPut<RiPwadminResponseDTO>('getmodulesetupdata', params);
    }

    saveOrUpdateTrainingManagementModule(params: SaveTrainingManagementModuleDTO) {
        return this.doPut<TmPwAdminResponseDTO>('savetrainingmanagementmoduledata', params);
    }

    saveOrUpdateTemperatureControlledInventoryModule(params: TcmPwAdminResponseDTO) {
        return this.doPut<BaseDTO>('savetemperaturecontrolledinventorymoduledata', params);
    }

    getModuleSetupDataForSR(params: ModuleSetupRequestDTO) {
        return this.doPut<SrPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    saveOrUpdateSupplierRatingModule(params: SaveSupplierRatingModuleDTO) {
        return this.doPut<SrPwAdminResponseDTO>('savesupplierratingmoduledata', params);
    }

    getModuleSetupDataForSPC(params: ModuleSetupRequestDTO) {
        return this.doPut<SpcPwAdminResponseDTO>('getmodulesetupdata', params);
    }

    saveOrUpdateStatisticalProcessControlModule(params: SaveStatisticalProcessControlModuleDTO) {
        return this.doPut<SpcPwAdminResponseDTO>('savestatisticalprocesscontrolmoduledata', params);
    }

    saveOrUpdateShopFloorExecutionModule(params) {
        return this.doPut('saveshopfloorexecutionmoduledata', params);
    }

    saveOrUpdateReceivingInspectionModule(params) {
        return this.doPut('savereceivinginspectionmoduledata', params);
    }

    saveOrUpdateRiskManagementModule(params) {
        return this.doPut('saveOrUpdateRiskManagementModule', params);
    }

    saveOrUpdateSerialNumberModule(params) {
        return this.doPut('saveserialnumbermoduledata', params);
    }

    getTraceElemTransactionsQueryResult(params: TraceElemTransactionsQueryRequestDTO) {
        return this.doPut<TraceElemTransactionsQueryResponseDTO>('sn/getTraceElemTransactionsQueryResult', params);
    }

    setGridLayout(user, gridName: string, configName: string, gridSetting) {
        if (gridName && user) {
            let gridSettingDeepCopy = lodash.cloneDeep(gridSetting);
            if (gridSettingDeepCopy.selectedRowKeys) {
                delete gridSettingDeepCopy.selectedRowKeys;
            }
            if (gridSettingDeepCopy.filterValue) {
                delete gridSettingDeepCopy.filterValue;
            }
            if (gridSettingDeepCopy.columns) {
                for (let i = 0; i < gridSettingDeepCopy.columns.length; i++) {
                    if (gridSettingDeepCopy.columns[i].filterValues) {
                        delete gridSettingDeepCopy.columns[i].filterValues;
                    }
                    if (gridSettingDeepCopy.columns[i].sortIndex) {
                        delete gridSettingDeepCopy.columns[i].sortIndex;
                    }
                    if (gridSettingDeepCopy.columns[i].sortOrder) {
                        delete gridSettingDeepCopy.columns[i].sortOrder;
                    }
                }
            }
            let settings = JSON.stringify(gridSettingDeepCopy);

            const params: GridLayoutDTO = {
                "loginId": user.getLoginId(),
                "moduleId": 'WEB',
                "screenName": gridName,
                "configName": configName,
                "ldata": settings
            };

            this.gridLayoutConfigCache = {};
            return firstValueFrom(this.doPut<SetGridLayoutResponseDTO>('setGridLayout', params, true).pipe(map(response => response.body)));
        } else {
            return new Promise((resolve, reject) => {
                resolve({});
            });
        }
    }

    updateGridLayoutCofig(user, gridName: string, gUserSettingsPk: number, configName: string, gridSetting, isPublic: boolean, securityGroups: string[], whereFrom?: string) {
        if (gridSetting.selectedRowKeys) {
            delete gridSetting.selectedRowKeys;
        }
        let settings = JSON.stringify(gridSetting);
        const params: GridConfigDTO = {
            "loginId": user.getLoginId(),
            "businessUnit": user.getUserData().businessUnit,
            "screenName": gridName,
            "gUserSettingsPk": gUserSettingsPk,
            "configName": configName,
            "ldata": settings,
            "isPublic": isPublic,
            "securityGroups": securityGroups,
            "whereFrom": whereFrom
        };
        this.gridLayoutConfigCache = {};
        return this.doPut<GridConfigUpdateResponseDTO>('updateGridLayout', params, true).pipe(
            map(response => response.body)
        );
    }

    deactivateDataSet(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/deleteQuery", params).pipe(
            map(response => response.body)
        );
    }

    getRoutingStepRelation(params: RoutingDataRequestDTO) {
        return this.doPut<RoutingStepRelationResponseDTO>('getRoutingStepRelation', params).pipe(
            map(res => res.body)
        );
    }

    getWorkInstructionList(params: WorkInstructionListRequestDTO) {
        return this.doPut<WorkInstructionListResponseDTO>('getWorkInstructionList', params);
    }

    getWorkinstructionListForWorkOrder(params: WorkinstructionListForWorkOrderRequestDTO) {
        return this.doPut<WorkInstructionListResponseDTO>("getWorkinstructionListForWorkOrder", params);
    }

    cancelChangeEvent(params: any) {
        return this.doPut<any>("gd/cancelChangeEvent", params);
    }

    workInstChangeEvent(params: any) {
        return this.doPut<any>('workInstChangeEvent', params);
    }

    workInstCancelEvent(params: any) {
        return this.doPut<any>('workInstCancelEvent', params);
    }

    getWorkInstructionChangeEvents(params: any) {
        return this.doPut<any>('wo/workInstChangeEvents', params);
    }

    workOrderPlanApprovalUpdate(params: any) {
        return this.doPut<any>('workOrderPlanApprovalUpdate', params);
    }

    workOrderChangeCommentsSaveOrUpdate(params: any) {
        return this.doPut<WorkInstChangeEventResponseDTO>('workOrderChangeCommentsSaveOrUpdate', params);
    }

    updateWorkOrderHoldStep(params: any) {
        return this.doPut<any>('wo/updateWorkOrderHoldStep', params);
    }

    getBUList(loginId: ChangeBURequestDTO) {
        return this.doPut<ChangeBUResponseDTO>('changeBU', loginId).pipe(map(response => response.body));
    }

    copyStepsToWorkOrder(params: CopyStepsToWorkOrderRequestDTO) {
        return this.doPut<SaveWorkOrderResponseDTO>('gd/copyStepsToWorkOrder', params).pipe(map(response => response.body));
    }

    getGWorkOrderOperationStepList(params: WoOpStepRelRequestDTO) {
        return this.doPut<GworkOrderOperationStepListResponseDTO>('wo/getGWorkOrderOperationStepList', params).pipe(map(response => response.body));
    }

    saveOrUpdateReasonCode(params: AllocationStatusReasonCodeListDTO) {
        return this.doPut<AllocationStatusReasonCodeListDTO>('tcm/cm/allocationStatus/saveOrUpdateReasonCode', params);
    }

    getSerialNumberAssignmentsQueryResult(params: InternalCustSerialNumRelQueryRequestDTO) {
        return this.doPut<SerialNumberAssignmentsQueryResultListResponseDTO>('sn/getSerialNumberAssignmentsQueryResult', params);
    }

    modifyKeyDataSnAssignment(params: ModifyKeyDataSnAssignmentsRequestDTO) {
        return this.doPut<ModifyKeyDataSnAssignmentsRequestDTO>('sn/modifyKeyDataSnAssignment', params);
    }

    setSpecificInstructionScopeForRenderingDs(scope: any) {
        this.specificInstructionScopeForRenderingDS = scope;
    }

    getSpecificInstructionScopeForRenderingDs() {
        return this.specificInstructionScopeForRenderingDS;
    }

    getDmNotificationList(params: DmNotificationListRequestDTO) {
        return this.doPut<DmNotificationsListDTO>('dm/getDmNotificationList', params).pipe(map(response => response.body));
    }

    saveQuery(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/saveQuery", params);
    }

    updateQuery(params: DashboardQueryDTO) {
        return this.doPut<boolean>("dashboard/updateQuery", params);
    }

    nonconformanceCreateFromLinked(params: NonconformanceLinkedCreateRequestDTO) {
        return this.doPut<NonconformanceDTO>('Nonconformances/CreateFromLinked', params);
    }

    getOpenWorkOrdersForWorkInstructionMassUpdate(params: GetWorkOrderOperationStepsForMassUpdateRequestDTO) {
        return this.doPut<GetOpenWorkOrdersResponseDTO>('getOpenWorkOrdersForWorkInstructionMassUpdate', params);
    }

    massUpdateWorkInstructionForWorkOrder(params: MassUpdateWorkInstructionWorkOrderRequestDTO) {
        return this.doPut<WorkOrderResponseDTO>('massUpdateWorkInstructionForWorkOrder', params);
    }

    saveGSkillOverride(params: SaveGSkillLevelOverrideRequestDTO) {
        return this.doPut<BaseDTO>('cm/saveGSkillLevelOverride', params);
    }

    getAmTypeToPfCodeRelList(params: AmTypeToPfCodeRelListRequestDTO) {
        return this.doPut<AmTypeToPfCodeRelListResponseDTO>('audit/getAmTypeToPfCodeRelList', params);
    }

    saveAmTypeToPfCodeRel(params: SaveAmTypeToPfCodeRelRequestDTO) {
        return this.doPut<AmTypeToPfCodeRelListResponseDTO>('audit/saveAmTypeToPfCodeRel', params);
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO) {
        return this.doPut<LocationFactoryRelListResponseDTO>('ncGeneral/getLocationFactoryRelList', params);
    }

    saveUpdateLocationFactoryRel(params: LocationFactoryRelSaveUpdateRequestDTO) {
        return this.doPut<LocationFactoryRelListResponseDTO>('ncGeneral/saveUpdateLocationFactoryRel', params);
    }

    deleteLocationFactoryRel(params: LocationFactoryRelDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ncGeneral/deleteLocationFactoryRel', params);
    }

    getLocationWorkCenterRelList(params: LocationCodeListRequestDTO) {
        return this.doPut<LocationWorkCenterRelListResponseDTO>('ncGeneral/getLocationWorkCenterRelList', params);
    }

    saveUpdateLocationWorkCenterRel(params: LocationWorkCenterRelSaveUpdateRequestDTO) {
        return this.doPut<LocationWorkCenterRelListResponseDTO>('ncGeneral/saveUpdateLocationWorkCenterRel', params);
    }

    deleteLocationWorkCenterRel(params: LocationWorkCenterRelDeleteRequestDTO) {
        return this.doPut<BaseDTO>('ncGeneral/deleteLocationWorkCenterRel', params);
    }
    save5WhyPopupData(params: Common5WhyPopupResponseDTO) {
        return this.doPut<BaseDTO>('save5WhyPopupData', params);
    }

    get5WhyPopupData(params: Get5WhyPopupRequestDTO) {
        return this.doPut<Common5WhyPopupResponseListDTO>('get5WhyPopupData', params);
    }

    getDmWhereUsedList(params: DmDocumentManagementRequestDTO) {
        return this.doPut<DmWhereUsedResponseDTO>('dm/getDmWhereUsedList', params);
    }

    updateDmWhereUsedList(params: DmWhereUsedRequestDTO) {
        return this.doPut<BaseDTO>('dm/updateDmWhereUsedList', params);
    }

    applyDmWhereUsedChanges(params: DmWhereUsedChangeRequestDTO) {
        return this.doPut<BaseDTO>('dm/applyDmWhereUsedChanges', params).pipe(map(response => response.body));
    }

    saveGenericUserSettings(params: UserSettingsGenericRequestDTO): Observable<UserSettingsResponseDTO> {
        return this.doPut<UserSettingsResponseDTO>('web/setGUserSettings', params).pipe(map(response => response.body));
    }

    getGenericUserSettings(params: UserSettingsGenericRequestDTO): Observable<UserSettingsResponseDTO> {
        return this.doPut<UserSettingsResponseDTO>('web/getGUserSettings', params).pipe(map(response => response.body));
    }

    getNextStatusAssignToCm(params: CmProcessToNextStatusRequestDTO) {
        return this.doPut<ApprovalGroupResponseDTO>('cm/getNextStatusAssignTo', params);
    }

    findIpTypeList(params: FindFormIpTypeRequestDTO): Observable<InspectTypeListResponseDTO> {
        return this.doPut<InspectTypeListResponseDTO>('find/getIpTypeList', params).pipe(map(response => response.body));
    }

    evaluateFAIRecords(params: IpFaiReportRequestDTO) {
        return this.doPut<IpRecordResponseDTO>('ip/getFAIRecordsEvaluation', params);
    }

    evaluateRIFAIRecords(params: RiFaiReportRequestDTO) {
        return this.doPut<IpRecordResponseDTO>('ri/getFAIRecordsEvaluation', params);
    }

    getLinkedNCCount(params: GetTotalNcQtyForLinkedNCRequestDTO) {
        return this.doPut<GetLinkedNCCountResponseDTO>('nc/getLinkedNCCount', params);
    }

    downloadSupplierMasterReportReport(params: GVendorRequestDTO) {
        return this.doPut<NcKeyTaskDataResponseDTO>('supplierMasterReport', params);
    }

    validateRelationWithDmAndSmUsingPn(params: DmVendorRelValidationRequestDTO) {
        return this.doPut<DmDocumentListResultDTO>('sm/validateRelationWithDmAndSmUsingPn', params);
    }

    validateRiInitialization(params: RICriteriaRequestDTO) {
        return this.doPut<BaseDTO>('ri/validateInitialization', params);
    }

    saveTipPopupData(params: TipPopupRequestResponseDTO) {
        return this.doPut<BaseDTO>('saveTipPopupData', params);
    }

    saveTipPopupGridData(params: TipPopupRequestResponseDTO) {
        return this.doPut<TipPopupRequestResponseDTO>('saveTipPopupGridData', params);
    }

    deleteTipPopupGridData(params: TipPopupRequestResponseDTO) {
        return this.doPut<BaseDTO>('deleteTipPopupGridData', params);
    }

    getTipPopupData(params: TipPopupRequestDTO) {
        return this.doPut<TipPopupRequestResponseDTO>('getTipPopupData', params);
    }

    getCombinedAttachmentGrp(params: AllCombineAttachmentRequestDTO) {
        return this.doPut<CombineAttachmentResponseDTO>('getCombinedAttachmentGrp', params);
    }

    getDmViewerGridConfigFromGSetup(params?) {
        return this.doPut<GSetupDTO>("getDmViewerGridConfigFromGSetup", params);
    }

    getSplitterSettings(params: GetSplitterSettingsRequestDTO) {
        return this.doPut<SplitterSettingsDTO>("getSplitterSettings", params);
    }

    setSplitterSettings(params: SplitterSettingsDTO) {
        return this.doPut<SetSplitterSettingsResponseDTO>('setSplitterSettings', params);
    }

    sendTaskPlanAssignEmails(params: TaskPlanEmailRequestDTO) {
        return this.doPut<BaseDTO>('sendTaskPlanAssignEmails', params);
    }

    snDeleteToolList(params: SnToolUsageListDTO) {
        return this.doPut<BaseDTO>('sn/deleteToolList', params);
    }

    getCaTypesToGenerateCa(params: CaTypesRequestDTO): Observable<HttpResponse<CaTypesResponseDTO>> {
        return this.doPut<CaTypesResponseDTO>('ca/getCaTypesToGenerateCa', params);
    }

    getPlanAssociatedLockedRecordsStatus(params: ManufacturingPlanRequestDTO) {
        return this.doPut<ManufacturingPlanResponseDTO>("gd/getPlanAssociatedLockedRecordsStatus", params);
    }

    getLatestManufacturingPlan(params: ManufacturingPlanRequestDTO) {
        return this.doPut<SaveUpdateManufacturingPlanResponseDTO>('gd/getLatestManufacturingPlan', params);
    }

    getLoginIdListWithPagination(params: FindFormLoginIdRequestDTO) {
        return this.doPut<FindFormLoginIdResponseDTO>('find/getLoginIdListWithPagination', params).pipe(map(response => response.body));
    }

    findCustomElementsPagination(params: FindCustomElementsRequestDTO) {
        return this.doPut<FindCustomElementsResponseDTO>('dataCapture/findElementsPagination', params).pipe(map(response => response.body));
    }
}
