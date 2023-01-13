// LINT_TAG E199BF5218E83FCBE5C5296F3C687DD37C455B17711930006D6F5C5AAE0EAEE5
'use strict';
import $log from 'hlog';

const NC = new WeakMap();
class NonconformanceDomain {
    constructor () {
        NC.set( this, {} );
        this.ncResults = [];
        this.ncData = {};
        this.siState = null;
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.isStateFromNcUIConfig = false;
        this.currentNcRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = [];
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.lockedNcsn = 0;
        this.modLinkList = [ 'NC', 'CH', 'RI', 'IP' ];
        this.allSelectedListRows = [];
        this.currentSelectedLetter = "";
        this.currentSelectedLine = "";
        this.ncTypeObject = null;
        this.hasCanumber = false;
        this.defaultContacts = [];
        this.displayLabelID = {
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
        this.dispositionNeedsToBeSaved = false;
        this.childNcNotSaved = false;
        this.findFormLoaded = {};
        this.updateTcModalRecord = {};
    }

    dumpToLog () {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info( 'ncDomain ', NC.get( this ) );
    }

    clear () {
        NC.set( this, {} );
        // this.setNcList({});
        // this.setNcData({});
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
        this.hasCanumber = false;
        this.childNcNotSaved = false;
        this.allAttachmentBarSettings = [];
        this.clearMemoText();
        this.updateTcModalRecord = {};
    }

    setPwadmin ( pwadmin ) {
        this.pwAdmin = pwadmin;
    }

    getPwadmin () {
        return this.pwAdmin;
    }

    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    setNcList ( ncList ) {
        this.ncResults = ncList;
    }

    getNcList () {
        return this.ncResults;
    }

    setNcData ( result ) {
        this.ncData = result;
    }

    getNcData () {
        return this.ncData;
    }

    setSiStateData ( result ) {
        this.siState = result;
    }

    getSiStateData () {
        return this.siState;
    }

    setNcType ( type ) {
        this.ncType = type;
    }

    getNcType () {
        return this.ncType;
    }

    setIsStateFromNcUIConfig ( value ) {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromNcUIConfig () {
        return this.isStateFromNcUIConfig;
    }

    getNcSerialMasterList () {
        this.ncSerailMasterList;
    }

    setNcSerialMasterList ( list ) {
        this.ncSerailMasterList = list;
    }

    setIsNcSerialized ( isNcSerialized ) {
        this.isNcSerialized = isNcSerialized;
    }

    getIsNcSerialized () {
        return this.isNcSerialized;
    }

    setIsNcLotControlled ( isNcLotControlled ) {
        this.isNcLotControlled = isNcLotControlled;
    }

    getIsNcLotControlled () {
        return this.isNcLotControlled;
    }

    setIsNcNonTraceble ( isNcNonTraceble ) {
        this.isNcNonTraceble = isNcNonTraceble;
    }

    getIsNcNonTraceble () {
        return this.isNcNonTraceble;
    }

    setHighestLetter ( highestLetter ) {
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
            this.caPwadmin &&
            this.caPwadmin.allowDocumentCreation == 'T' &&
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

    setReassignEnabled ( reassignEnabled ) {
        this.reassignEnabled = reassignEnabled;
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled (tabName) {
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

    static factory () {
        return new NonconformanceDomain();
    }
}

export default NonconformanceDomain;
