import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { ApqPwadmin } from "src/sm_client/app/common/dataservice/domain/apqPwadmin.model";
import { ApqRecord } from "src/sm_client/app/common/dataservice/domain/apqRecord.model";
import { ApqTaskPlan } from "src/sm_client/app/common/dataservice/domain/apqTaskPlan.model";
import { ApqTypeHist } from "src/sm_client/app/common/dataservice/domain/apqTypeHist.model";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/GCategory.model";
import { AdvProductQualityResponseDTO } from "src/sm_client/app/common/dataservice/dto/advProductQualityResponseDTO.model";
import { ApqAdditionalInfoDTO } from "src/sm_client/app/common/dataservice/dto/apqAdditionalInfoDTO.model";
import { ApqListResultDTO } from "src/sm_client/app/common/dataservice/dto/apqListResultDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ApqProcessQueryParams } from "./apqList/apqList.component";
import { DomainInterface } from "../../interfaces/domain.interface";

export type APQDomainEvents = "CREATE_APQ" | "SAVE_APQ" | "APQ_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS" | "RECORD_REFRESHED";

export type ApqProcessHeaderInfo = {
    apqnumber?: string,
    apqStatus?: string,
    apqWhoResp?: string,
    apqsn?: number,
    apqRev?: string,
    revision?: number,
    whoModified?: string,
    dateModified?: string,
    apqSupplier?: string,
    siteCode?: string,
    businessUnit?: string,
    apqPn?: string,
    partDescription?: string,
    dueDate?: string,
    apqExtension?: string,
    hasTaskPlan?: boolean,
    taskPlanData?: ApqTaskPlan[]
}

export interface ApqData extends Omit<AdvProductQualityResponseDTO, "apqRecord"> {
    apqRecord?: ExtendedApqRecord,
    isViewOnly?: boolean
}

export type ApqDateTypeKeys = 'apqDateCreat'|'dateModified'|'dueDate'|'apqExtension'|'dateRiskCompleted'|'processDateWp'|'processDateAppr'|'processDateWcl'|'processDateCls'|'nextEscDate'

export interface ExtendedApqRecord extends Omit<ApqRecord, ApqDateTypeKeys>, ApqAdditionalInfoDTO {
    'apqDateCreat'?: Date | string;
    'dateModified'?: Date | string;
    'dueDate'?: Date | string;
    'apqExtension'?: Date | string;
    'dateRiskCompleted'?: Date | string;
    'processDateWp'?: Date | string;
    'processDateAppr'?: Date | string;
    'processDateWcl'?: Date | string;
    'processDateCls'?: Date | string;
    'nextEscDate'?: Date | string;
}

export type RecordSubscriptions = {
    topicSn?: number,
    scope?: any
}

@Injectable({
    providedIn: "root"
})
export class AdvProductQualityDomain extends EventQueueService<APQDomainEvents,any> implements DomainInterface{
    userData: any;
    currentGridResults: ApqListResultDTO[];
    originalApqGridData: ApqListResultDTO[];
    selectedApqListRow: ApqListResultDTO;
    allSelectedApqListRows: ApqListResultDTO[];
    currentApqRecordIndex: number;
    query: ApqProcessQueryParams;
    qfQuery: ApqProcessQueryParams;
    isApqCreating: boolean;
    isApqUpdating: boolean;
    headerInfo: ApqProcessHeaderInfo;
    originalCurrentSelectedRow: ApqListResultDTO;
    apqPwadmin: ApqPwadmin;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    apqData: ApqData;
    categoryList: GCategory[];
    riskAssessmentLevelList: string[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: RecordSubscriptions[];
    showTaskPlanningDetail: boolean;
    apqTaskPlanGridData: ApqTaskPlan[];
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    lockedByOther: any;
    supplierRestrictionObj: any;
    defaultContacts: any[];
    isRecordRefreshing: boolean = false;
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

    setApqRecord ( apqRecord: ExtendedApqRecord ) {
        this.apqData.apqRecord = apqRecord;
    }

    getApqRecord () {
        return this.apqData.apqRecord;
    }

    setApqData ( result: ApqData ) {
        this.apqData = result;
    }

    getApqData () {
        return this.apqData;
    }

    setApqType ( apqType: ApqTypeHist ) {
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

    setApqRecordAdditionalInfo ( additionalInfo: ApqAdditionalInfoDTO ) {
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

    setSelectedListRow(apqRecord: ApqListResultDTO) {
        this.selectedApqListRow = apqRecord;
    }

    getSelectedListRow() {
        return this.selectedApqListRow;
    }

    setHeaderInfo(rowData: ExtendedApqRecord | ApqProcessHeaderInfo) {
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

    setOriginalCurrentSelectedRow(record: ApqListResultDTO) {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList() {
        return this.categoryList;
    }

    getRiskAssessmentLevelList() {
        return this.riskAssessmentLevelList;
    }

    updateDataForGanttChart(apqTaskPlanList: ApqTaskPlan[]): void {
        this.headerInfo.taskPlanData = apqTaskPlanList ? apqTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1) : [];
        this.headerInfo.hasTaskPlan = this.headerInfo.taskPlanData.length > 0;
    }
}
