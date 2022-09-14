// LINT_TAG 714D136EB894AFECCC998ADA81723824EA04DFD8CED2345AE3148DEB2DC2C053
'use strict';
import $log from 'hlog';

const CH = new WeakMap();
class ComplaintHandlingDomain {
    constructor () {
        CH.set( this, {} );
        this.chResults = [];
        this.chData = {};
        this.siState = null;
        this.chType = {};
        this.chTypeObject = {};
        this.chSerialMasterList = {};
        this.isChNonTraceble = false;
        this.isChLotControlled = false;
        this.isChSerialized = false;
        this.highestLetter = '';
        this.isStateFromChUIConfig = false;
        this.currentChRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = [];
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.lockedChsn = 0;
        this.allAttachmentBarSettings = [];
        this.defaultContacts = [];
        this.shouldAutoAllocateSerial = false;
    }

    dumpToLog () {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info( 'chDomain ', CH.get( this ) );
    }

    clear () {
        CH.set( this, {} );
        // this.setChList({});
        // this.setChData({});
        this.chType = {};
        this.chTypeObject = {};
        this.chData = {};
        this.siState = null;
        this.chRecord = {};
        this.chSerialMasterList = {};
        this.isChNonTraceble = false;
        this.isChLotControlled = false;
        this.isChSerialized = false;
        this.highestLetter = '';
        this.clearMemoText();
    }

    clearOnStateChange() {
        this.keyMap = null;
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

    setChList ( chList ) {
        this.chResults = chList;
    }

    getChList () {
        return this.chResults;
    }

    setChData ( result ) {
        this.chData = result;
    }

    getChData () {
        return this.chData;
    }

    setSiStateData ( result ) {
        this.siState = result;
    }

    getSiStateData () {
        return this.siState;
    }

    setChType ( type ) {
        this.chType = type;
    }

    getChType () {
        return this.chType;
    }

    setChTypeObject ( typeObject ) {
        this.chTypeObject = typeObject;
    }

    getChTypeObject () {
        return this.chTypeObject;
    }

    setIsStateFromChUIConfig ( value ) {
        this.isStateFromChUIConfig = value;
    }

    getIsStateFromChUIConfig () {
        return this.isStateFromChUIConfig;
    }

    getChSerialMasterList () {
        this.chSerialMasterList;
    }

    setChSerialMasterList ( list ) {
        this.chSerialMasterList = list;
    }

    setIsChSerialized ( isChSerialized ) {
        this.isChSerialized = isChSerialized;
    }

    getIsChSerialized () {
        return this.isChSerialized;
    }

    setIsChLotControlled ( isChLotControlled ) {
        this.isChLotControlled = isChLotControlled;
    }

    getIsChLotControlled () {
        return this.isChLotControlled;
    }

    setIsChNonTraceble ( isChNonTraceble ) {
        this.isChNonTraceble = isChNonTraceble;
    }

    getIsChNonTraceble () {
        return this.isChNonTraceble;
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
        return this.processEnabled;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled () {
        return this.reassignEnabled;
    }

    setReassignEnabled ( reassignEnabled ) {
        this.reassignEnabled = reassignEnabled;
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled (tabName) {
        let flg = false;
        if ("chEvaluation" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWe == "F";
        } else if ("chCauseCorrectiveAction" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWca == "F";
        } else if ("chApprovals" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWa == "F";
        } else if ("chClosure" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWcl == "F";
        }
        return flg;
    }

    static factory () {
        return new ComplaintHandlingDomain();
    }
}

export default ComplaintHandlingDomain;