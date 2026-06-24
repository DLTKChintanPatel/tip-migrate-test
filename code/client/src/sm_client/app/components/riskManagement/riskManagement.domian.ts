import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/gCategory.model";
import { RskPotAreaOfImpact } from "src/sm_client/app/common/dataservice/domain/rskPotAreaOfImpact.model";
import { RskPwadmin } from "src/sm_client/app/common/dataservice/domain/rskPwadmin.model";
import { RskRecord } from "src/sm_client/app/common/dataservice/domain/rskRecord.model";
import { RskTaskPlan } from "src/sm_client/app/common/dataservice/domain/rskTaskPlan.model";
import { RskTypeHist } from "src/sm_client/app/common/dataservice/domain/rskTypeHist.model";
import { RiskManagementResponseDTO } from "src/sm_client/app/common/dataservice/dto/riskManagementResponseDTO.model";
import { RskAdditionalInfoDTO } from "src/sm_client/app/common/dataservice/dto/rskAdditionalInfoDTO.model";
import { RskListResultDTO } from "src/sm_client/app/common/dataservice/dto/rskListResultDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";

export interface RskProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
import { DomainInterface } from "../../interfaces/domain.interface";

export type RskDomainEvents = "CREATE_RSK" | "SAVE_RSK" | "RSK_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY" | "PROCESS_TO_NEXT_STATUS" | "RECORD_REFRESHED";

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

export type RskProcessHeaderInfo = {
    rsknumber?: string,
    rskStatus?: string,
    rskWhoResp?: string,
    rsksn?: number,
    rskRev?: string,
    revision?: number,
    whoModified?: string,
    dateModified?: string,
    rskSupplier?: string,
    siteCode?: string,
    businessUnit?: string,
    rskPn?: string,
    partDescription?: string,
    dueDate?: string,
    rskExtension?: string,
    hasTaskPlan?: boolean,
    taskPlanData?: RskTaskPlan[]
}

@Injectable ({
        providedIn: "root"
    })
export class RiskManagementDomain extends EventQueueService<RskDomainEvents,any> implements DomainInterface {
    userData: any;
    addCol: any;
    currentGridResults: RskListResultDTO[];
    originalRskGridData: RskListResultDTO[];
    selectedRskListRow: RskListResultDTO;
    allSelectedRskListRows: RskListResultDTO[];
    currentRskRecordIndex: number;
    query: RskProcessQueryParams;
    qfQuery: RskProcessQueryParams;
    isRskCreating: boolean;
    isRskUpdating: boolean;
    headerInfo: RskProcessHeaderInfo;
    originalCurrentSelectedRow: RskListResultDTO;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    rskData: RskData;
    categoryList: GCategory[];
    riskAssessmentLevelList: string[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: number[];
    showTaskPlanningDetail: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    allAttachmentBarSettings: TipAttachmentSettings[] = [];
    lockedByOther: boolean;
    supplierRestrictionObj: any;
    defaultContacts: any[];
    processingGridDataEdited: boolean;
    rskPwadmin: RskPwadmin;
    CHANAGE_MANAGEMENT_ENUMS: any;
    rskTaskPlanGridData: RskTaskPlan[];
    potentialAreasOfImpactList: RskPotAreaOfImpact[];
    topicSubscribers: any[] = [];
    isRecordRefreshing: boolean = false;
    allowNavigatingtoIdentification: boolean = false;
    gridSettings: any;
    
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

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear (): void {
        this.rskPwadmin = {};
        this.rskData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showTaskPlanningDetail = false;
        this.processingGridDataEdited = false;
    }

    getProcessEnabled (): boolean {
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

    setIsRskRecordViewOnly (isViewOnly: boolean): void {
        this.rskData.isRskViewOnly = isViewOnly;
    }

    isRskRecordViewOnly (): boolean {
        return this.rskData.isRskViewOnly;
    }

    setRskRecordAdditionalInfo (additionalInfo: RskAdditionalInfoDTO) {
        this.rskData.additionalInfo = additionalInfo;
    }

    getRskRecordAdditionalInfo (): RskAdditionalInfoDTO {
        return this.rskData.additionalInfo;
    }

    setIsRskCreating(value: boolean): void {
        this.isRskCreating = value;
    }

    setIsRskUpdating(value: boolean): void {
        this.isRskUpdating = value;
    }

    setSelectedListRow(rskRecord: any): void {
        this.selectedRskListRow = rskRecord;
    }

    getSelectedListRow(): RskListResultDTO {
        return this.selectedRskListRow;
    }

    setHeaderInfo(rowData: ExtendedRskRecord): void {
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

    clearHeaderInfo(): void {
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
    }

    setOriginalCurrentSelectedRow(record: any): void {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList(): GCategory[] {
        return this.categoryList;
    }

    getRiskAssessmentLevelList(): string[] {
        return this.riskAssessmentLevelList;
    }

    getGridSettings() {
        return this.gridSettings;
    }

    setGridSettings(gridSettings) {
        this.gridSettings = gridSettings;
    }
}
