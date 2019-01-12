// LINT_TAG 2974E415EEFAC335CD5FB9BE91F3858BB6AEFF496FCE02D89450FF82DDCEB3EA
'use strict';
import $log from 'hlog';

const DM = new WeakMap();
//class NonconformanceDomain {
class DocumentManagementDomain {
    constructor() {
        DM.set(this, {});
        this.dmResults = [];
        this.dmData = {};
        this.siState = null;
        this.dmType = {};
        this.dmSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.isStateFromNcUIConfig = false;
        this.dmTypeInDM = {};
        this.currentNcRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = [];
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.lockedNcsn = 0;
        this.documentBean = {};
        this.fracasIdentifierList = [];
        this.todayDate = new Date();;
        this.isProcessEnable = false;
        this.createNewDisable = false;
        this.saveDataDisable = true;
    }

    dumpToLog() {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('dmDomain ', DM.get(this));
    }

    /**Call on new DM Type creation */
    setDefaults(userData, dmType) {
        this.documentBean = {
            "dmDocumentPk": 0,
            "dmsn": 0,
            "revision": 1,
            "docRev": "1A",
            "dmStatus": "WE",
            "whoResp": "QENG",
            "docAuthor": 'admin',
            "owner": 'admin',
            "docTitle": "fishbone_template20.xls",
            "dmCategory": "DEMO-TEMPLATES",
            "deptNumber": null,
            "dmTypeCode": dmType.dmTypeCode,
            "dateCheckedout": new Date(),
            "checkedoutBy": null,
            "evalMtsn": 1,
            "attachGrpEval": 0,
            "relMtsn": 0,
            "attachGrpRel": 0,
            "whoModified": "admin",
            "dateModified": null,
            "revSupersedesPreRev": "F",
            "dateVerified": null,
            "verifiedBy": null,
            "docReviewDate": null,
            "isVerified": "F",
            "businessUnit": userData.businessUnit,
            "filename": "fishbone_template20.xls",
            "approvalMtsn": 0,
            "attachGrpAppr": 0,
            "nextEscDate": null,
            "lastEscLoginid": null,
            "docPath": null,
            "dmrsn": 1,
            "docSuperseded": "F",
            "dateReleased": null,
            "factoryCode": 'factory',
            "location": null,
            "dmReferenceDoc": null,
            "documentRevision": null,
            "documentIdentifier": "Fishbone-Excel",
            "isApprovalTextRevised": "F",
            "isApprovalAttachmentRevised": "F",
            "parentDocument": "T",
            "docLinkSn": null,
            "docLinkFrom": null,
            "docLinkActive": "F",
            "ncsn": null,
            "poNumber": null,
            "poLine": null,
            "dateCreate": null,
            "contract": null,
            "project": null,
            "priorityRating": null,
            "allowViewFromPortal": "F",
            "isFillInTemplate": "F",
            "productGroup": null,
            "productSubgroup": null,
            "fracasIdentifier": null,
            "programCode": null,
            "escsn": 4,
            "whoModifiedSecondary": null,
            "dateModifiedSecondary": null,
            "dateCreateSecondary": null,
            "filenameSecondary": null,
            "dateFileModifiedPrimary": null,
            "dateFileModifiedSecondary": null,
            "statusSecondary": "F",
            "alwReleaseSecdOnly": "F",
            "docPathSecondary": null,
            "dmrsnSecondary": 0,
            "alwEditPeriodicReviewC": "F",
            "dateCheckedin": null,
            "checkedinBy": null,
            "statusChkoutinundo": null,
            "releaseNum": null,
            "detailTaskPlanReq": "F",
            "taskPlanReadyToExecute": "F",
            "dmDocumentToKeywordList": []
        }
    }

    clear() {
        DM.set(this, {});
        // this.setNcList({});
        // this.setNcData({});
        this.dmType = {};
        this.dmData = {};
        this.siState = null;
        this.dmRecord = {};
        this.dmSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.clearMemoText();
    }

    setPwadmin(pwadmin) {
        this.pwAdmin = pwadmin;
    }

    setProcessEnabled(status) {
        this.isProcessEnable = status;
    }

    getPwadmin() {
        return this.pwAdmin;
    }

    setCurrentGridResults(results) {
        this.currentGridResults = results;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    setNcList(dmList) {
        this.dmResults = dmList;
    }

    getNcList() {
        return this.dmResults;
    }

    setNcData(result) {
        this.dmData = result;
    }

    getNcData() {
        return this.dmData;
    }

    setSiStateData(result) {
        this.siState = result;
    }

    getSiStateData() {
        return this.siState;
    }

    setNcType(type) {
        this.dmType = type;
    }

    getNcType() {
        return this.dmType;
    }

    setIsStateFromNcUIConfig(value) {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromNcUIConfig() {
        return this.isStateFromNcUIConfig;
    }

    getNcSerialMasterList() {
        this.dmSerailMasterList;
    }

    setNcSerialMasterList(list) {
        this.dmSerailMasterList = list;
    }

    setIsNcSerialized(isNcSerialized) {
        this.isNcSerialized = isNcSerialized;
    }

    getIsNcSerialized() {
        return this.isNcSerialized;
    }

    setIsNcLotControlled(isNcLotControlled) {
        this.isNcLotControlled = isNcLotControlled;
    }

    getIsNcLotControlled() {
        return this.isNcLotControlled;
    }

    setIsNcNonTraceble(isNcNonTraceble) {
        this.isNcNonTraceble = isNcNonTraceble;
    }

    getIsNcNonTraceble() {
        return this.isNcNonTraceble;
    }

    setHighestLetter(highestLetter) {
        this.highestLetter = highestLetter;
    }

    getHighestLetter() {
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

    setMemoText(keyString, keyValue) {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set(keyString, keyValue);
        $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText() {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled() {
        return this.processEnabled;
    }

    setProcessEnabled(processEnabled) {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled() {
        return this.reassignEnabled;
    }

    setReassignEnabled(reassignEnabled) {
        this.reassignEnabled = reassignEnabled;
    }

    static factory() {
        return new DocumentManagementDomain();
    }
}

export default DocumentManagementDomain;