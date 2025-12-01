import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { CmChangeClassification } from "src/sm_client/app/common/dataservice/domain/cmChangeClassification.model";
import { CmChangeDisposition } from "src/sm_client/app/common/dataservice/domain/cmChangeDisposition.model";
import { CmChangePriority } from "src/sm_client/app/common/dataservice/domain/cmChangePriority.model";
import { CmPwadmin } from "src/sm_client/app/common/dataservice/domain/cmPwadmin.model";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { CmTaskPlan } from "src/sm_client/app/common/dataservice/domain/cmTaskPlan.model";
import { CmTypeHist } from "src/sm_client/app/common/dataservice/domain/cmTypeHist.model";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/gCategory.model";
import { TempEmptyModel } from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import { ChangeManagementResponseDTO } from "src/sm_client/app/common/dataservice/dto/changeManagementResponseDTO.model";
import { CmAdditionalInfoDTO } from "src/sm_client/app/common/dataservice/dto/cmAdditionalInfoDTO.model";
import { CmListResultDTO } from "src/sm_client/app/common/dataservice/dto/cmListResultDTO.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CmProcessQueryParams } from "./cmList/cmList.component";
import { DomainInterface } from "../../interfaces/domain.interface";

export type CmDomainEvents = "CREATE_CM" | "SAVE_CM" | "CM_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS" | "RECORD_REFRESHED";

export type CmDateTypeKeys = 'cmDateCreat'|'dateModified'|'dueDate'|'cmExtension'|'dateRiskCompleted'|'processDateWp'|'processDateAppr'|'processDateWcl'|'processDateCls'|'nextEscDate'

export interface ExtendedCmRecord extends Omit<CmRecord, CmDateTypeKeys>, CmAdditionalInfoDTO {
    'cmDateCreat'?: Date | string;
    'dateModified'?: Date | string;
    'dueDate'?: Date | string;
    'cmExtension'?: Date | string;
    'dateRiskCompleted'?: Date | string;
    'processDateWp'?: Date | string;
    'processDateAppr'?: Date | string;
    'processDateWcl'?: Date | string;
    'processDateCls'?: Date | string;
    'nextEscDate'?: Date | string;
}

export interface CmData extends Omit<ChangeManagementResponseDTO, "cmRecord"> {
    cmRecord?: ExtendedCmRecord,
}

@Injectable ({
        providedIn: "root"
    })
export class ChangeManagementDomain extends EventQueueService<CmDomainEvents,any> implements DomainInterface {
    userData: any;
    currentGridResults: CmListResultDTO[];
    originalCmGridData: CmListResultDTO[];
    selectedCmListRow: CmListResultDTO;
    allSelectedCmListRows: CmListResultDTO[];
    currentCmRecordIndex: number;
    query: CmProcessQueryParams;
    qfQuery: CmProcessQueryParams;
    isCmCreating: boolean;
    isCmUpdating: boolean;
    headerInfo: CmListResultDTO;
    originalCurrentSelectedRow: CmListResultDTO;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    cmData: CmData;
    categoryList: GCategory[];
    changeDispositionList: CmChangeDisposition[];
    changeClassificationList: CmChangeClassification[];
    changePriorityList: CmChangePriority[];
    riskAssessmentLevelList: string[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: any[];
    showDetail: boolean;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    lockedByOther: boolean;
    supplierRestrictionObj: any;
    defaultContacts: SupplierContactDTO[];
    processingGridDataEdited: boolean;
    cmPwadmin: CmPwadmin;
    CHANAGE_MANAGEMENT_ENUMS: any;
    cmTaskPlanGridData: CmTaskPlan[];
    doNotCheckRecordLockStatus: boolean;
    isRecordRefreshing: boolean = false;
    gridSettings: any;
    
    constructor () {
        super();
        this.userData = {};
        this.currentGridResults = [];
        this.originalCmGridData = [];
        this.selectedCmListRow = null;
        this.allSelectedCmListRows = [];
        this.currentCmRecordIndex = 0;
        this.query = null;
        this.isCmCreating = false;
        this.isCmUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.cmData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.currentTab = "";
        this.defaultContacts = [];
        this.cmTaskPlanGridData = [];
        this.CHANAGE_MANAGEMENT_ENUMS = {
            "screenNames": {
                "Header":         "changemanagement",
                "List":           "cmList",
                "Identification": "cmIdentification",
                "Approvals":      "cmApproval",
                "Closure":        "cmClosure"
            },
            "ModuleShortName":         "CM",
            "CustomDataSegmentModule": "CM",
            "cmStyles":                {
                "documentManagementChangeRequest":     "DOCUMENT_MANAGEMENT_CHANGE_REQUEST",
                "engineeringChangeRequest":            "ENGINEERING_CHANGE_REQUEST",
                "manufacturingOrQualityChangeRequest": "MANUFACTUING_OR_QUALITY_CHANGE_REQUEST",
                "manufacturingPlanChangeRequest":      "MANUFACTURING_PLAN_CHANGE_REQUEST",
                "standardChangeRequest":               "STANDARD_CHANGE_REQUEST",
                "supplierChangeRequest":               "SUPPLIER_CHANGE_REQUEST"
            }
        };
        this.clear ();
    }
    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }
    setUserData(userData: any) {
        this.userData = userData;
    }    
    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        this.cmPwadmin = {};
        this.cmData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showDetail = false;
        this.allAttachmentBarSettings = [];
        this.processingGridDataEdited = false;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled: boolean ) {
        this.processEnabled = processEnabled;
    }

    setCmRecord ( cmRecord: ExtendedCmRecord ) {
        this.cmData.cmRecord = cmRecord;
    }

    getCmRecord (): ExtendedCmRecord {
        return this.cmData.cmRecord;
    }

    setCmData ( result: CmData ) {
        this.cmData = result;
    }

    getCmData () {
        return this.cmData;
    }

    setCmType ( cmType: CmTypeHist ) {
        this.cmData.cmType = cmType;
    }

    getCmType (): CmTypeHist {
        return this.cmData.cmType;
    }

    setIsCmRecordViewOnly ( isViewOnly: boolean ) {
        this.cmData.isCmViewOnly = isViewOnly;
    }

    isCmRecordViewOnly () {
        return this.cmData.isCmViewOnly;
    }

    setCmRecordAdditionalInfo ( additionalInfo: CmAdditionalInfoDTO ) {
        this.cmData.additionalInfo = additionalInfo;
    }

    getCmRecordAdditionalInfo () {
        return this.cmData.additionalInfo;
    }

    setIsCmCreating(value: boolean) {
        this.isCmCreating = value;
    }

    setIsCmUpdating(value: boolean) {
        this.isCmUpdating = value;
    }

    setSelectedListRow(cmRecord: CmListResultDTO) {
        this.selectedCmListRow = cmRecord;
    }

    getSelectedListRow() {
        return this.selectedCmListRow;
    }

    setHeaderInfo(rowData: TempEmptyModel | TempEmptyModel) {
        if ( rowData ) {
            this.headerInfo.cmnumber = rowData.cmnumber;
            this.headerInfo.cmStatus = rowData.cmStatus;
            this.headerInfo.cmWhoResp = rowData.cmWhoResp;
            this.headerInfo.cmsn = rowData.cmsn;
            this.headerInfo.cmRev = rowData.cmRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = dateToFrmtDateDetailedWithoutAmPm(rowData.dateModified);
            this.headerInfo.cmSupplier = rowData.cmSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.cmPn = rowData.cmPn;
            this.headerInfo.partDescription = rowData.partDescription;
            this.headerInfo.dueDate = dateToFrmtDateDetailedWithoutAmPm(rowData.dueDate);
            this.headerInfo.cmExtension  = dateToFrmtDateDetailedWithoutAmPm(rowData.cmExtension);
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.cmnumber = null;
        this.headerInfo.cmStatus = null;
        this.headerInfo.cmWhoResp = null;
        this.headerInfo.cmsn = null;
        this.headerInfo.cmRev = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.cmSupplier = null;
        this.headerInfo.siteCode = null;
        this.headerInfo.businessUnit = null;
        //this.headerInfo.hasTaskPlan = false; What is for cmTask?
    }

    setOriginalCurrentSelectedRow(record: CmListResultDTO) {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList() {
        return this.categoryList;
    }

    getRiskAssessmentLevelList() {
        return this.riskAssessmentLevelList;
    }

    getGridSettings() {
        return this.gridSettings;
    }

    setGridSettings(gridSettings) {
        this.gridSettings = gridSettings;
    }
}
