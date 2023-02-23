import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { LoadLayoutResponseDTO } from "../../common/dataservice/dto/loadLayoutResponseDTO.model";


export type FailureModeEffectsDomainEventType = "FME_RECORD_CREATE" |"FME_RECORD_SAVE" | "FME_RECORD_CHANGED" |
    "MAKE_SCREEN_VIEW_ONLY" | "HANDLE_PROCESS_VALIDATION_ERRORS" | "PROCESS_TO_NEXT_STATUS" |
    "VALIDATE_REQUIRED_CUSTOM_FIELDS" | "CUSTOM_FIELDS_VALIDATION_SUCCESS" | "FME_RECORD_CHANGED";

@Injectable({
    providedIn: 'root'
})
export class FailureModeEffectsDomain extends EventQueueService<FailureModeEffectsDomainEventType, any> implements DomainInterface {
    // businessUnit: any;
    // isBuIndependent: boolean;
    userData: any;
    currentGridResults: any[];
    originalFmeGridData: any[];
    selectedFmeListRow: any;
    allSelectedFmeListRows: any[];
    currentFmeRecordIndex: number;
    query: any;
    isFmeCreating: boolean;
    isFmeUpdating: boolean;
    headerInfo: any;
    originalCurrentSelectedRow: any;
    fmePwadmin: any;
    lockedSnInCurrentSession: number;
    currentRecordLockedByOther: boolean;
    recordLockStatusMessage: string;
    fmeData: any;
    categoryList: any[];
    riskAssessmentLevelList: any[];
    defaultContacts: any[];
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: any[];
    allAttachmentBarSettings: any[];
    editAfterNavigation: boolean;
    lockedByOther: any;
    supplierRestrictionObj: SupplierRestrictionObj;
    fmeProcessReportTypeList: any[];
    fmeTypeToFmeProcessReportList: any;
    showDetailed: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    uiLayout: LoadLayoutResponseDTO;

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
        this.riskAssessmentLevelList = [];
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

    // onBusinessUnitUpdated(userData: any) {
    //     this.businessUnit = userData.businessUnit;
    // }

    // shouldClear(userData: any): boolean {
    //     return !this.isBuIndependent && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    // }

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

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    setFmeRecord ( fmeRecord ) {
        this.fmeData.fmeRecord = fmeRecord;
    }

    getFmeRecord () {
        return this.fmeData.fmeRecord;
    }

    setFmeData ( result ) {
        this.fmeData = result;
    }

    getFmeData () {
        return this.fmeData;
    }

    setFmeType ( fmeType ) {
        this.fmeData.fmeType = fmeType;
    }

    getFmeType () {
        return this.fmeData.fmeType;
    }

    setIsFmeRecordViewOnly ( isViewOnly ) {
        this.fmeData.isViewOnly = isViewOnly;
    }

    isFmeRecordViewOnly () {
        return this.fmeData.isViewOnly;
    }

    setFmeRecordAdditionalInfo ( additionalInfo ) {
        this.fmeData.additionalInfo = additionalInfo;
    }

    getFmeRecordAdditionalInfo () {
        return this.fmeData.additionalInfo;
    }

    setIsFmeCreating(value) {
        this.isFmeCreating = value;
    }

    setIsFmeUpdating(value) {
        this.isFmeUpdating = value;
    }

    setSelectedListRow(fmeRecord) {
        this.selectedFmeListRow = fmeRecord;
    }

    getSelectedListRow() {
        return this.selectedFmeListRow;
    }

    setHeaderInfo(rowData) {
        if ( rowData ) {
            this.headerInfo.fmenumber = rowData.fmenumber;
            this.headerInfo.fmeStatus = rowData.fmeStatus;
            this.headerInfo.fmeWhoResp = rowData.fmeWhoResp;
            this.headerInfo.fmesn = rowData.fmesn;
            this.headerInfo.fmeRev = rowData.fmeRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = rowData.dateModified;
            this.headerInfo.fmeSupplier = rowData.fmeSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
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
    }

    setOriginalCurrentSelectedRow(record) {
        this.originalCurrentSelectedRow = record;
    }

    getCategoryList() {
        return this.categoryList;
    }

    getRiskAssessmentLevelList() {
        return this.riskAssessmentLevelList;
    }
}