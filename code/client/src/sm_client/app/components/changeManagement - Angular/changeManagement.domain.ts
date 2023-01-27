import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { CmChangeClassification } from "../../common/dataservice/domain/cmChangeClassification.model";
import { CmChangeDisposition } from "../../common/dataservice/domain/cmChangeDisposition.model";
import { CmChangePriority } from "../../common/dataservice/domain/cmChangePriority.model";
import { CmPwadmin } from "../../common/dataservice/domain/cmPwadmin.model";
import { CmRecord } from "../../common/dataservice/domain/cmRecord.model";
import { CmTypeHist } from "../../common/dataservice/domain/cmTypeHist.model";
import { GCategory } from "../../common/dataservice/domain/GCategory.model";
import { TempEmptyModel } from "../../common/dataservice/domain/tempEmptyModel.model";
import { ChangeManagementResponseDTO } from "../../common/dataservice/dto/changeManagementResponseDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";

export type CmDomainEvents = "CREATE_CM" | "SAVE_CM" | "CM_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS";


@Injectable ({
        providedIn: "root"
    })
export class ChangeManagementDomain extends EventQueueService<CmDomainEvents,any> implements DomainInterface {
    userData: any;
    currentGridResults: TempEmptyModel[];
    originalCmGridData: TempEmptyModel[];
    selectedCmListRow: TempEmptyModel;
    allSelectedCmListRows: TempEmptyModel[];
    currentCmRecordIndex: number;
    query: TempEmptyModel;
    isApqCreating: boolean;
    isApqUpdating: boolean;
    headerInfo: TempEmptyModel;
    originalCurrentSelectedRow: TempEmptyModel;
    apqPwadmin: TempEmptyModel;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    apqData: TempEmptyModel;
    cmData: ChangeManagementResponseDTO;
    categoryList: GCategory[];
    changeDispositionList: CmChangeDisposition[];
    changeClassificationList: CmChangeClassification[];
    changePriorityList: CmChangePriority[];
    riskAssessmentLevelList: string[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: number[];
    showDetail: boolean;
    apqTaskPlanGridData: TempEmptyModel[];
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TempEmptyModel[] = []
    lockedByOther: any;
    supplierRestrictionObj: any;
    defaultContacts: any[];
    isCmCreating: boolean;
    isCmUpdating: boolean;
    processingGridDataEdited: boolean;
    cmPwadmin: CmPwadmin;
    CHANAGE_MANAGEMENT_ENUMS: any;
    constructor () {
        super();
        this.userData = {};
        this.currentGridResults = [];
        this.originalCmGridData = [];
        this.selectedCmListRow = null;
        this.allSelectedCmListRows = [];
        this.currentCmRecordIndex = 0;
        this.query = null;
        this.isApqCreating = false;
        this.isApqUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.apqPwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.cmData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.currentTab = "";
        this.defaultContacts = [];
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
        this.apqPwadmin = {};
        this.apqData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showDetail = false;
        this.apqTaskPlanGridData = [];
        this.allAttachmentBarSettings = [];
        this.isCmCreating = false;
        this.isCmUpdating = false;
        this.processingGridDataEdited = false;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled: boolean ) {
        this.processEnabled = processEnabled;
    }

    setCmRecord ( cmRecord: CmRecord ) {
        this.cmData.cmRecord = cmRecord;
    }

    getCmRecord () {
        return this.cmData.cmRecord;
    }

    setCmData ( result: ChangeManagementResponseDTO ) {
        this.cmData = result;
    }

    getCmData () {
        return this.cmData;
    }

    setApqType ( cmType: CmTypeHist ) {
        this.cmData.cmType = cmType;
    }

    getCmType () {
        return this.cmData.cmType;
    }

    setIsCmRecordViewOnly ( isViewOnly: boolean ) {
        this.cmData.isCmViewOnly = isViewOnly;
    }

    isCmRecordViewOnly () {
        return this.cmData.isCmViewOnly;
    }

    setApqRecordAdditionalInfo ( additionalInfo: TempEmptyModel ) {
        this.apqData.additionalInfo = additionalInfo;
    }

    getApqRecordAdditionalInfo () {
        return this.apqData.additionalInfo;
    }

    setIsCmCreating(value: boolean) {
        this.isCmCreating = value;
    }

    setIsCmUpdating(value: boolean) {
        this.isCmUpdating = value;
    }

    setSelectedListRow(apqRecord: TempEmptyModel) {
        this.selectedCmListRow = apqRecord;
    }

    getSelectedListRow() {
        return this.selectedCmListRow;
    }

    setHeaderInfo(rowData: TempEmptyModel | TempEmptyModel) {
        if ( rowData ) {
            this.headerInfo.apqnumber = rowData.apqnumber;
            this.headerInfo.apqStatus = rowData.apqStatus;
            this.headerInfo.apqWhoResp = rowData.apqWhoResp;
            this.headerInfo.apqsn = rowData.apqsn;
            this.headerInfo.apqRev = rowData.apqRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = dateToFrmtDateDetailedWithoutAmPm(rowData.dateModified);
            this.headerInfo.apqSupplier = rowData.apqSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.apqPn = rowData.apqPn;
            this.headerInfo.partDescription = rowData.partDescription;
            this.headerInfo.dueDate = dateToFrmtDateDetailedWithoutAmPm(rowData.dueDate);
            this.headerInfo.apqExtension  = dateToFrmtDateDetailedWithoutAmPm(rowData.apqExtension);
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.apqnumber = null;
        this.headerInfo.apqStatus = null;
        this.headerInfo.apqWhoResp = null;
        this.headerInfo.apqsn = null;
        this.headerInfo.apqRev = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.apqSupplier = null;
        this.headerInfo.siteCode = null;
        this.headerInfo.businessUnit = null;
        this.headerInfo.hasTaskPlan = false;
    }

    setOriginalCurrentSelectedRow(record: TempEmptyModel) {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList() {
        return this.categoryList;
    }

    getRiskAssessmentLevelList() {
        return this.riskAssessmentLevelList;
    }

    getCmRecordAdditionalInfo () {
        return this.cmData.additionalInfo;
    }
}