import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { GCategory } from "../../common/dataservice/domain/GCategory.model";
import { RskPotAreaOfImpact } from "../../common/dataservice/domain/rskPotAreaOfImpact.model";
import { RskPwadmin } from "../../common/dataservice/domain/rskPwadmin.model";
import { RskRecord } from "../../common/dataservice/domain/rskRecord.model";
import { RskTypeHist } from "../../common/dataservice/domain/rskTypeHist.model";
import { RiskManagementResponseDTO } from "../../common/dataservice/dto/riskManagementResponseDTO.model";
import { RskAdditionalInfoDTO } from "../../common/dataservice/dto/rskAdditionalInfoDTO.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { RskProcessQueryParams } from "./rskList/rskList.component";

export type RskDomainEvents = "CREATE_RSK" | "SAVE_RSK" | "RSK_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY" | "PROCESS_TO_NEXT_STATUS";

export type RskDateTypeKeys = 'rskDateCreat'|'dateModified'|'dueDate'|'rskExtension'|'dateRiskCompleted'|'processDateWp'|'processDateAppr'|'processDateWcl'|'processDateCls'|'nextEscDate'

export interface ExtendedRskRecord extends Omit<RskRecord, RskDateTypeKeys>, RskAdditionalInfoDTO {
    'rskDateCreat'?: Date | string;
    'dateModified'?: Date | string;
    'dueDate'?: Date | string;
    'rskExtension'?: Date | string;
    'dateRiskCompleted'?: Date | string;
    'processDateWp'?: Date | string;
    'processDateAppr'?: Date | string;
    'processDateWcl'?: Date | string;
    'processDateCls'?: Date | string;
    'nextEscDate'?: Date | string;
}

export interface RskData extends Omit<RiskManagementResponseDTO, "rskRecord"> {
    rskRecord?: ExtendedRskRecord,
}

@Injectable ({
        providedIn: "root"
    })
export class RiskManagementDomain extends EventQueueService<RskDomainEvents,any> implements DomainInterface {
    userData: any;
    currentGridResults: any[];
    originalRskGridData: any[];
    selectedRskListRow: any;
    allSelectedRskListRows: any[];
    currentRskRecordIndex: number;
    query: RskProcessQueryParams;
    isRskCreating: boolean;
    isRskUpdating: boolean;
    headerInfo: any;
    originalCurrentSelectedRow: any;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    rskData: RskData;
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
    rskPwadmin: RskPwadmin;
    CHANAGE_MANAGEMENT_ENUMS: any;
    rskTaskPlanGridData: any[];
    potentialAreasOfImpactList: RskPotAreaOfImpact[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    showDetailed: boolean;
    constructor () {
        super();
        this.userData = {};
        this.currentGridResults = [];
        this.originalRskGridData = [];
        this.selectedRskListRow = null;
        this.allSelectedRskListRows = [];
        this.currentRskRecordIndex = 0;
        this.query = null;
        this.isRskCreating = false;
        this.isRskUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.rskData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.currentTab = "";
        this.defaultContacts = [];
        this.rskTaskPlanGridData = [];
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
        this.rskPwadmin = {};
        this.rskData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showDetail = false;
        this.allAttachmentBarSettings = [];
        this.processingGridDataEdited = false;
        this.showDetailed = false;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled (processEnabled: boolean) {
        this.processEnabled = processEnabled;
    }

    setRskRecord(rskRecord: ExtendedRskRecord): void {
        this.rskData.rskRecord = rskRecord;
    }

    getRskRecord(): ExtendedRskRecord {
        return this.rskData.rskRecord;
    }

    setRskData(result: RskData): void {
        this.rskData = result;
    }

    getRskData(): RskData {
        return this.rskData;
    }

    setRskType(rskType: RskTypeHist): void {
        this.rskData.rskType = rskType;
    }

    getRskType(): RskTypeHist {
        return this.rskData.rskType;
    }

    setIsRskRecordViewOnly (isViewOnly: boolean) {
        this.rskData.isRskViewOnly = isViewOnly;
    }

    isRskRecordViewOnly () {
        return this.rskData.isRskViewOnly;
    }

    setRskRecordAdditionalInfo (additionalInfo: any) {
        this.rskData.additionalInfo = additionalInfo;
    }

    getRskRecordAdditionalInfo () {
        return this.rskData.additionalInfo;
    }

    setIsRskCreating(value: boolean) {
        this.isRskCreating = value;
    }

    setIsRskUpdating(value: boolean) {
        this.isRskUpdating = value;
    }

    setSelectedListRow(rskRecord: any) {
        this.selectedRskListRow = rskRecord;
    }

    getSelectedListRow() {
        return this.selectedRskListRow;
    }

    setHeaderInfo(rowData: any | any) { //To-Do change type
        if (rowData) {
            this.headerInfo.rsknumber = rowData.rsknumber;
            this.headerInfo.rskStatus = rowData.rskStatus;
            this.headerInfo.rskWhoResp = rowData.rskWhoResp;
            this.headerInfo.rsksn = rowData.rsksn;
            this.headerInfo.rskRev = rowData.rskRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = dateToFrmtDateDetailedWithoutAmPm(rowData.dateModified);
            this.headerInfo.rskSupplier = rowData.rskSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.rskPn = rowData.rskPn;
            this.headerInfo.partDescription = rowData.partDescription;
            this.headerInfo.dueDate = dateToFrmtDateDetailedWithoutAmPm(rowData.dueDate);
            this.headerInfo.rskExtension  = dateToFrmtDateDetailedWithoutAmPm(rowData.rskExtension);
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.rsknumber = null;
        this.headerInfo.rskStatus = null;
        this.headerInfo.rskWhoResp = null;
        this.headerInfo.rsksn = null;
        this.headerInfo.rskRev = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.rskSupplier = null;
        this.headerInfo.siteCode = null;
        this.headerInfo.businessUnit = null;
        //this.headerInfo.hasTaskPlan = false; What is for rskTask?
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
