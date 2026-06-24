import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { LoadLayoutResponseDTO } from "../../common/dataservice/dto/loadLayoutResponseDTO.model";
import { FmeListResultDTO } from "../../common/dataservice/dto/fmeListResultDTO.model";
import { QueryRequestDTO } from "../../common/dataservice/dto/queryRequestDTO.model";
import { QueryBuilderQueryType } from "../tipBasicComponents/query-builder/query-builder.types";
import { FmePwadmin } from "../../common/dataservice/domain/fmePwadmin.model";
import { FailureModeEffectsResponseDTO } from "../../common/dataservice/dto/failureModeEffectsResponseDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/gCategory.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { FmeTypeRptTypeRel } from "src/sm_client/app/common/dataservice/domain/fmeTypeRptTypeRel.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { FmeProcessReport } from "src/sm_client/app/common/dataservice/domain/fmeProcessReport.model";
import { FmeTypeExtendedType } from "./fmeAdministration/moduleSetup/fmeType/fmeTypeCommon.controller";
import { FmeTypeHist } from "src/sm_client/app/common/dataservice/domain/fmeTypeHist.model";
import { FmeAdditionalInfoDTO } from "src/sm_client/app/common/dataservice/dto/fmeAdditionalInfoDTO.model";
import { FmeRecord } from "src/sm_client/app/common/dataservice/domain/fmeRecord.model";
import { DomainInterface } from "../../interfaces/domain.interface";

export type FmeHeaderProcessInfo = {
    fmenumber?: string,
    fmeStatus?: string,
    fmeWhoResp?: string,
    fmesn?: number,
    fmeRev?: string,
    revision?: number,
    whoModified?: string,
    dateModified?: string,
    fmeSupplier?: string,
    siteCode?: string,
    businessUnit?: string,
    fmeStyle?: string,
    partNumber?: string
}

export type subscriptionType = {
    topic?: string,
    scope?: any
}

export type FailureModeEffectsDomainEventType = "FME_RECORD_CREATE" |"FME_RECORD_SAVE" | "FME_RECORD_CHANGED" |
    "MAKE_SCREEN_VIEW_ONLY" | "HANDLE_PROCESS_VALIDATION_ERRORS" | "PROCESS_TO_NEXT_STATUS" |
    "VALIDATE_REQUIRED_CUSTOM_FIELDS" | "CUSTOM_FIELDS_VALIDATION_SUCCESS" | "FME_RECORD_CHANGED" | "RECORD_REFRESHED";

export interface FmeData extends Omit<FailureModeEffectsResponseDTO, "fmeRecord"> {
    fmeRecord?: ExtendedFmeRecord,
    isViewOnly?: boolean
}

export type FmeDateTypeKeys = 'fmeDateCreat'|'dateModified'|'dueDate'|'fmeExtension'|'dateRiskCompleted'|'processDateWp'|'processDateAppr'|'processDateWcl'|'processDateCls'|'nextEscDate'

export interface ExtendedFmeRecord extends Omit<FmeRecord, FmeDateTypeKeys>, FmeAdditionalInfoDTO {
    'fmeDateCreat'?: Date | string;
    'dateModified'?: Date | string;
    'dueDate'?: Date | string;
    'fmeExtension'?: Date | string;
    'dateRiskCompleted'?: Date | string;
    'processDateWp'?: Date | string;
    'processDateAppr'?: Date | string;
    'processDateWcl'?: Date | string;
    'processDateCls'?: Date | string;
    'nextEscDate'?: Date | string;
}

@Injectable({
    providedIn: 'root'
})
export class FailureModeEffectsDomain extends EventQueueService<FailureModeEffectsDomainEventType, any> implements DomainInterface {
    userData: any;
    addCol: any;
    currentGridResults: FmeListResultDTO[];
    originalFmeGridData: FmeListResultDTO[];
    selectedFmeListRow: FmeListResultDTO;
    allSelectedFmeListRows: FmeListResultDTO[];
    currentFmeRecordIndex: number;
    query: QueryRequestDTO;
    qfQuery: QueryBuilderQueryType;
    isFmeCreating: boolean;
    isFmeUpdating: boolean;
    headerInfo: FmeHeaderProcessInfo;
    originalCurrentSelectedRow: FmeListResultDTO;
    fmePwadmin: FmePwadmin;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    fmeData: FmeData;
    categoryList: GCategory[];
    defaultContacts: SupplierContactDTO[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: subscriptionType[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    editAfterNavigation: boolean;
    lockedByOther: boolean;
    supplierRestrictionObj: SupplierRestrictionObj;
    fmeProcessReportTypeList: FmeProcessReport[];
    fmeTypeToFmeProcessReportList: FmeTypeRptTypeRel[];
    showDetailed: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    uiLayout: LoadLayoutResponseDTO;
    doNotCheckRecordLockStatus: boolean;
    isRecordRefreshing?: boolean = false;
    gridSettings: any;

    constructor() {
        super();
        this.userData = {};
        this.currentGridResults = [];
        this.originalFmeGridData = [];
        this.selectedFmeListRow = null;
        this.allSelectedFmeListRows = [];
        this.currentFmeRecordIndex = 0;
        this.query = null;
        this.isFmeCreating = false;
        this.isFmeUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.fmePwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.fmeData = {};
        this.categoryList = [];
        this.defaultContacts = [];
        this.currentTab = "";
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

    clear() {
        this.fmePwadmin = {};
        this.fmeData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.allAttachmentBarSettings = [];
        this.editAfterNavigation = false;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled: boolean ) {
        this.processEnabled = processEnabled;
    }

    setFmeRecord ( fmeRecord: ExtendedFmeRecord ) {
        this.fmeData.fmeRecord = fmeRecord;
    }

    getFmeRecord () {
        return this.fmeData.fmeRecord;
    }

    setFmeData ( result: FmeData ) {
        this.fmeData = result;
    }

    getFmeData () {
        return this.fmeData;
    }

    setFmeType ( fmeType: FmeTypeExtendedType ) {
        this.fmeData.fmeType = fmeType as FmeTypeHist;
    }

    getFmeType () {
        return this.fmeData.fmeType;
    }

    setIsFmeRecordViewOnly ( isViewOnly: boolean ) {
        this.fmeData.isFmeViewOnly = isViewOnly;
    }

    isFmeRecordViewOnly () {
        return this.fmeData.isFmeViewOnly;
    }

    setFmeRecordAdditionalInfo ( additionalInfo: FmeAdditionalInfoDTO ) {
        this.fmeData.additionalInfo = additionalInfo;
    }

    getFmeRecordAdditionalInfo () {
        return this.fmeData.additionalInfo;
    }

    setIsFmeCreating(value: boolean) {
        this.isFmeCreating = value;
    }

    setIsFmeUpdating(value: boolean) {
        this.isFmeUpdating = value;
    }

    setSelectedListRow(fmeRecord: FmeListResultDTO) {
        this.selectedFmeListRow = fmeRecord;
    }

    getSelectedListRow() {
        return this.selectedFmeListRow;
    }

    // setHeaderInfo(rowData: FmeListResultDTO) {
    setHeaderInfo(rowData: ExtendedFmeRecord | FmeHeaderProcessInfo) {
        if ( rowData ) {
            this.headerInfo.fmenumber = rowData.fmenumber;
            this.headerInfo.fmeStatus = rowData.fmeStatus;
            this.headerInfo.fmeWhoResp = rowData.fmeWhoResp;
            this.headerInfo.fmesn = rowData.fmesn;
            this.headerInfo.fmeRev = rowData.fmeRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = dateToFrmtDateDetailedWithoutAmPm(rowData.dateModified);
            this.headerInfo.fmeSupplier = rowData.fmeSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.fmeStyle = rowData.fmeStyle;
            // Concatenate part number and description
            this.headerInfo.partNumber = this.buildPartNumberDisplay(rowData);
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.fmenumber = null;
        this.headerInfo.fmeStatus = null;
        this.headerInfo.fmeWhoResp = null;
        this.headerInfo.fmesn = null;
        this.headerInfo.fmeRev = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.fmeSupplier = null;
        this.headerInfo.siteCode = null;
        this.headerInfo.businessUnit = null;
        this.headerInfo.fmeStyle = null;
        this.headerInfo.partNumber = null;
    }

    setOriginalCurrentSelectedRow(record: FmeListResultDTO) {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList() {
        return this.categoryList;
    }

    getGridSettings() {
        return this.gridSettings;
    }

    setGridSettings(gridSettings) {
        this.gridSettings = gridSettings;
    }

    private buildPartNumberDisplay(rowData: any): string {
        if (!rowData) {
            return null;
        }

        const partNumber = rowData.fmePn || '';
        const partDescription = rowData.partDescription || '';

        if (!partNumber && !partDescription) {
            return null;
        }

        if (partNumber && partDescription) {
            return `${partNumber} ${partDescription}`;
        }

        return partNumber || partDescription;
    }
}