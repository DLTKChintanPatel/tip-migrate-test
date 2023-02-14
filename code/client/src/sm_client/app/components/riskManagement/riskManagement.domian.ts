import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { GCategory } from "../../common/dataservice/domain/GCategory.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { RskProcessQueryParams } from "./rskList/rskList.component";

export type RskDomainEvents = "CREATE_RSK" | "SAVE_RSK" | "RSK_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS";

export type RskDateTypeKeys = 'cmDateCreat'|'dateModified'|'dueDate'|'cmExtension'|'dateRiskCompleted'|'processDateWp'|'processDateAppr'|'processDateWcl'|'processDateCls'|'nextEscDate'

// export interface ExtendedCmRecord extends Omit<CmRecord, CmDateTypeKeys>, CmAdditionalInfoDTO {
//     'cmDateCreat'?: Date | string;
//     'dateModified'?: Date | string;
//     'dueDate'?: Date | string;
//     'cmExtension'?: Date | string;
//     'dateRiskCompleted'?: Date | string;
//     'processDateWp'?: Date | string;
//     'processDateAppr'?: Date | string;
//     'processDateWcl'?: Date | string;
//     'processDateCls'?: Date | string;
//     'nextEscDate'?: Date | string;
// }

// export interface CmData extends Omit<ChangeManagementResponseDTO, "cmRecord"> {
//     cmRecord?: ExtendedCmRecord,
// }

@Injectable ({
        providedIn: "root"
    })
export class RiskManagementDomain extends EventQueueService<RskDomainEvents,any> implements DomainInterface {
    userData: any;
    currentGridResults: any[];
    originalCmGridData: any[];
    selectedCmListRow: any;
    allSelectedCmListRows: any[];
    currentCmRecordIndex: number;
    query: RskProcessQueryParams;
    isCmCreating: boolean;
    isCmUpdating: boolean;
    headerInfo: any;
    originalCurrentSelectedRow: any;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    cmData: any;
    categoryList: GCategory[];
    changeDispositionList: any[];
    changeClassificationList: any[];
    changePriorityList: any[];
    riskAssessmentLevelList: string[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: number[];
    showDetail: boolean;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    lockedByOther: boolean;
    supplierRestrictionObj: any;
    defaultContacts: any[];
    processingGridDataEdited: boolean;
    cmPwadmin: any;
    CHANAGE_MANAGEMENT_ENUMS: any;
    cmTaskPlanGridData: any[];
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

    setCmRecord ( cmRecord: any ) {
        this.cmData.cmRecord = cmRecord;
    }

    getCmRecord (): any {
        return this.cmData.cmRecord;
    }

    setCmData ( result: any ) {
        this.cmData = result;
    }

    getCmData () {
        return this.cmData;
    }

    setCmType ( cmType: any ) {
        this.cmData.cmType = cmType;
    }

    getCmType (): any {
        return this.cmData.cmType;
    }

    setIsCmRecordViewOnly ( isViewOnly: boolean ) {
        this.cmData.isCmViewOnly = isViewOnly;
    }

    isCmRecordViewOnly () {
        return this.cmData.isCmViewOnly;
    }

    setCmRecordAdditionalInfo ( additionalInfo: any ) {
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

    setSelectedListRow(cmRecord: any) {
        this.selectedCmListRow = cmRecord;
    }

    getSelectedListRow() {
        return this.selectedCmListRow;
    }

    setHeaderInfo(rowData: any | any) { //To-Do change type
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

    setOriginalCurrentSelectedRow(record: any) {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList() {
        return this.categoryList;
    }

    getRiskAssessmentLevelList() {
        return this.riskAssessmentLevelList;
    }
}
