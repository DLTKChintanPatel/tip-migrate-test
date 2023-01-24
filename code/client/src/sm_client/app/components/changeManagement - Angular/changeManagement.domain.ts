import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { TempEmptyModel } from "../../common/dataservice/domain/tempEmptyModel.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";

export type CMDomainEvents = "CREATE_APQ" | "SAVE_APQ" | "APQ_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS";


@Injectable ({
        providedIn: "root"
    })
export class ChangeManagementDomain extends EventQueueService<CMDomainEvents,any> implements DomainInterface {
    userData: any;
    currentGridResults: TempEmptyModel[];
    originalApqGridData: TempEmptyModel[];
    selectedApqListRow: TempEmptyModel;
    allSelectedApqListRows: TempEmptyModel[];
    currentApqRecordIndex: number;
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
    categoryList: TempEmptyModel[];
    riskAssessmentLevelList: string[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: number[];
    showTaskPlanningDetail: boolean;
    apqTaskPlanGridData: TempEmptyModel[];
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TempEmptyModel[] = []
    lockedByOther: any;
    supplierRestrictionObj: any;
    defaultContacts: any[];
    constructor () {
        super();
        this.userData = {};
        this.currentGridResults = [];
        this.originalApqGridData = [];
        this.selectedApqListRow = null;
        this.allSelectedApqListRows = [];
        this.currentApqRecordIndex = 0;
        this.query = null;
        this.isApqCreating = false;
        this.isApqUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.apqPwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.apqData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.currentTab = "";
        this.defaultContacts = [];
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
        this.showTaskPlanningDetail = false;
        this.apqTaskPlanGridData = [];
        this.allAttachmentBarSettings = [];
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled: boolean ) {
        this.processEnabled = processEnabled;
    }

    setApqRecord ( apqRecord: TempEmptyModel ) {
        this.apqData.apqRecord = apqRecord;
    }

    getApqRecord () {
        return this.apqData.apqRecord;
    }

    setApqData ( result: TempEmptyModel ) {
        this.apqData = result;
    }

    getApqData () {
        return this.apqData;
    }

    setApqType ( apqType: TempEmptyModel ) {
        this.apqData.apqType = apqType;
    }

    getApqType () {
        return this.apqData.apqType;
    }

    setIsApqRecordViewOnly ( isViewOnly: boolean ) {
        this.apqData.isViewOnly = isViewOnly;
    }

    isApqRecordViewOnly () {
        return this.apqData.isViewOnly;
    }

    setApqRecordAdditionalInfo ( additionalInfo: TempEmptyModel ) {
        this.apqData.additionalInfo = additionalInfo;
    }

    getApqRecordAdditionalInfo () {
        return this.apqData.additionalInfo;
    }

    setIsApqCreating(value: boolean) {
        this.isApqCreating = value;
    }

    setIsApqUpdating(value: boolean) {
        this.isApqUpdating = value;
    }

    setSelectedListRow(apqRecord: TempEmptyModel) {
        this.selectedApqListRow = apqRecord;
    }

    getSelectedListRow() {
        return this.selectedApqListRow;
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
}