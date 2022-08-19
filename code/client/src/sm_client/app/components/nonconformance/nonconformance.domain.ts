// LINT_TAG E199BF5218E83FCBE5C5296F3C687DD37C455B17711930006D6F5C5AAE0EAEE5
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { SfeClock } from '../../common/dataservice/domain/sfeClock.model';
import { NonconformanceDTO } from '../../common/dataservice/dto/nonconformanceDTO.model';
import { NcPwadmin } from '../../common/dataservice/domain/ncPwadmin.model';
import { SnUpperLevel } from '../../common/dataservice/domain/snUpperLevel.model';
import { SnPwadmin } from '../../common/dataservice/domain/snPwadmin.model';

export type NcDomainEvents = "NC_RECORD_CHANGED" | "NC_RECORD_SAVE" | "CANCEL_DATA_ACTION_HISTORY" | "NC_RECORD_PROCESS" | "NC_MODIFY_KEY_DATA_UPDATED" 
    | "CUSTOM_DATE_TIME_MODIFIED";

@Injectable({
    providedIn: "root"
})
export class NonconformanceDomain extends EventQueueService<NcDomainEvents, any> implements DomainInterface {
    ncResults: any; 
    ncData: NonconformanceDTO;
    siState: any;
    ncType: any; 
    ncSerailMasterList: any; 
    isNcNonTraceble: any;
    isNcLotControlled: any;
    isNcSerialized: any;
    highestLetter: any; 
    isStateFromNcUIConfig: any;
    currentNcRecordIndex: any;
    currentGridResults: any; 
    selectedListRow: any;
    pwAdmin: NcPwadmin;
    processEnabled: any;
    reassignEnabled: any;
    lockedNcsn: any;
    modLinkList: string[];
    allSelectedListRows: any; 
    currentSelectedLetter: any; 
    currentSelectedLine: any; 
    ncTypeObject: any;
    hasCaNumber: any;
    ncRecord: any;
    failedLinkedRecMessage: any;
    childNcNotSaved: any;
    allAttachmentBarSettings: any;
    updateTcModalRecord: any;
    dispositionNeedsToBeSaved: boolean;
    lockedByOther: boolean;
    userData: any;
    memoMap: Map<string, any>;
    ncProcessTypeList: any;
    ncTypeToNcProcessReportList: any;
    caPwAdmin: any;
    userHasEditAccess: boolean;
    startMs: number;
    previousState: string
    isShopFloorNc: boolean;
    externalCreateFlag: boolean;
    isNcUpdating: boolean;
    isNcCreating: boolean;
    isCustomDataLoading: boolean;
    userHasViewAccessNcType: boolean;
    relatedNcTypeAllowsEdit: boolean;
    supplierRestrictionObj: boolean;
    isNcCreateInit: boolean;
    ncTypeModified: boolean;
    recordLockStatusMessage: string;
    externalDomain: any;
    dispositionManagerDispositionChanged: boolean;
    sfeWorkOrder: any;
    sfeOperation: any;
    sfeClockState: SfeClock;
    stateToReturn: string;
    parentncsn: number;
    ncRecordSaved: any;
    isNcHoldOrRelUpdating: boolean;
    assignedSerialListForTcUpdate: string[];
    upperLevelsForTcUpdate: SnUpperLevel[];
    currentUpperLevelForTcUpdate: SnUpperLevel;
    subAssyPartNumberForTcUpdate: string;
    subAssySerialNumberForTcUpdate: string;
    currentIndexOfSerialForTcUpdate: number;
    updateTcModalOpened: boolean;
    updateConfigFromModalPromise: () => void;
    TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL: string;
    REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    snPwAdmin: SnPwadmin;
    displayLabelID: {
        "supplier":     string;
        "siteCode":     string;
        "manufacturer": string;
        "location":     string;
        "factoryCode":  string;
        "programCode":  string;
        "wdsProject":   string;
        "contract":     string;
        "poNumber":     string;
        "partFamily":   string;
        "partRevision": string;
        "lotResult":    string 
    };
    headerInfo: {
        revision?: number;
        ncStatus?: string;
        ncType?: string;
        ncTypeRev?: number;
        whoModified?: string;
        dateModified?: string;
        ncWhoResp?: string;
        ncSupplier?: string;
        siteCode?: string;
        businessUnit?: string;
        modLinkFrom?: string;
        ncnumber?: string;
        ncsn?: number;
        ncSubscriptionNcsn?: number;
        keyDataNcsn?: number;
        ncRev?: string;
    };


    constructor () {
        super();
        this.isStateFromNcUIConfig = false;
        this.modLinkList = [ 'NC', 'CH', 'RI', 'IP' ];
        this.displayLabelID  = {
            "supplier":     'SUPPLIER',
            "siteCode":     'SITE_CODE',
            "manufacturer": 'MANUFACTURER',
            "location":     'LOCATION_CODE',
            "factoryCode":  'FACTORY_CODE',
            "programCode":  'PROGRAM_CODE',
            "wdsProject":   'PROJECT',
            "contract":     'CONTRACT',
            "poNumber":     'PO_NUMBER',
            "partFamily":   'PART_FAMILY',
            "partRevision": 'PART_REVISION',
            "lotResult":    'INSPECTORS_REMARKS'
        };
        this.clear();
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
        this.ncResults = [];
        this.ncType = {};
        this.ncData = {};
        this.siState = null;
        this.ncRecord = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.currentSelectedLetter = "";
        this.currentSelectedLine = "";
        this.ncTypeObject = null;
        this.failedLinkedRecMessage = "";
        this.hasCaNumber = false;
        this.childNcNotSaved = false;
        this.allAttachmentBarSettings = [];
        this.updateTcModalRecord = {};
        this.currentNcRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = {};
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.lockedNcsn = 0;
        this.allSelectedListRows = [];
        this.dispositionNeedsToBeSaved = false;
        this.clearMemoText();
    }

    setPwAdmin (pwadmin) {
        this.pwAdmin = pwadmin;
    }

    getPwAdmin () {
        return this.pwAdmin;
    }

    setCurrentGridResults (results) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    setNcList(ncList) {
        this.ncResults = ncList;
    }

    getNcList() {
        return this.ncResults;
    }

    setNcData (result: NonconformanceDTO) {
        this.ncData = result;
    }

    getNcData () {
        return this.ncData;
    }

    setSiStateData (result) {
        this.siState = result;
    }

    getSiStateData () {
        return this.siState;
    }

    setNcType (type) {
        this.ncType = type;
    }

    getNcType () {
        return this.ncType;
    }

    setIsStateFromNcUIConfig (value) {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromNcUIConfig () {
        return this.isStateFromNcUIConfig;
    }

    getNcSerialMasterList () {
        this.ncSerailMasterList;
    }

    setNcSerialMasterList (list) {
        this.ncSerailMasterList = list;
    }

    setIsNcSerialized (isNcSerialized) {
        this.isNcSerialized = isNcSerialized;
    }

    getIsNcSerialized () {
        return this.isNcSerialized;
    }

    setIsNcLotControlled (isNcLotControlled) {
        this.isNcLotControlled = isNcLotControlled;
    }

    getIsNcLotControlled () {
        return this.isNcLotControlled;
    }

    setIsNcNonTraceble (isNcNonTraceble) {
        this.isNcNonTraceble = isNcNonTraceble;
    }

    getIsNcNonTraceble () {
        return this.isNcNonTraceble;
    }

    setHighestLetter (highestLetter) {
        this.highestLetter = highestLetter;
    }

    getHighestLetter () {
        return this.highestLetter;
    }

    getMemoText(keyString) {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        let retval = null;
        if (this.memoMap.has(keyString)) {
            $log.info("getMemoText: ", this.memoMap);
            retval = this.memoMap.get(keyString);
        }
        $log.info("getMemoText retval: ", retval);
        return retval;
    }

    setMemoText ( keyString, keyValue ) {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set( keyString, keyValue );
        $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText () {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled () {
        return (this.processEnabled && !this.isNCOnHold() && this.ncData && !this.lockedByOther);
    }

    isCreateCAEnabled () {
        return (
            (!this.isNCOnHold() &&
            !this.lockedByOther &&
            this.getNcData() &&
            this.getNcData().ncRecord &&
            (this.getNcData().ncRecord.ncStatus != 'CLS' || (this.pwAdmin && this.pwAdmin.alwEditWoRevCls == 'T' && this.getNcData().ncRecord.ncStatus == 'CLS')) &&
            this.caPwAdmin &&
            this.caPwAdmin.allowDocumentCreation == 'T' &&
            this.ncData && this.ncData.ncTypeObject && this.ncData.ncTypeObject.usingCaTrace == 'T' &&
            this.ncData.nclines && this.ncData.nclines.length > 0) ? true : false);
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled () {
        return (!this.isNCOnHold() &&
            this.getNcData() &&
            this.getNcData().ncRecord &&
            this.getNcData().ncRecord.ncStatus != 'CLS' &&
            this.getNcData().ncRecord.ncStatus != 'VD' &&
            !this.lockedByOther &&
            this.pwAdmin.alwReassign == 'T');
    }

    isNCOnHold() {
        return ((this.ncData && this.ncData.ncHoldRel && this.ncData.ncHoldRel.isOnHold == 'T') ? true : false);
    }

    setReassignEnabled(reassignEnabled: boolean): void {
        this.reassignEnabled = reassignEnabled;
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled(tabName) {
        let flg = false;
        if ("ncCauseCorrectiveAction" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateNca == "F";
        } else if ("ncDisposition" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateDis == "F";
        } else if ("ncApprovals" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateApp == "F";
        } else if ("ncClosure" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateCls == "F";
        }
        return flg;
    }

    clearProcessReportTypeLists() {
        this.ncProcessTypeList = null;
        this.ncTypeToNcProcessReportList = null;
    }
}

export default NonconformanceDomain;
