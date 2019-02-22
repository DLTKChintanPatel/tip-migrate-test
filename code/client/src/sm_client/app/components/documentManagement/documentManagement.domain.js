// LINT_TAG E5B1798C1438A4756BA954858AACB0102CB14FCBA88EF6CE15B1217B142F5BD1
'use strict';
import $log from 'hlog';

const DM = new WeakMap();
class DocumentManagementDomain {
    constructor() {
        DM.set(this, {});
        this.dmResults = [];
        this.dmType = {};
        this.dmSerailMasterList = {};
        this.currentDmRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = null;
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.fracasIdentifierList = [];
        this.isProcessEnable = false;
        this.createNewDisable = false;
        this.saveDataDisable = true;
        this.filenameUpload = null;
        this.screenViewOnly = true;

        this.sessionVariables = null;

        this.dmData = {
            dmRecord: null,
            approvals: {},
            childDocs: {},
            customers: {},
            suppliers: {}, 
            items: {}, 
            released: null, 
            releasedList: {},
            history: {},
            keyword: {}
        }

        this.copyDmData = null;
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
        this.dmData.dmRecord = {
            "dmDocumentPk": 0,
            "dmsn": 0,
            "revision": 1,
            "docRev": "1A",
            "dmStatus": "WE",
            "whoResp": "QENG",
            "docAuthor": null,
            "owner": null,
            "docTitle": null,
            "dmCategory": null,
            "deptNumber": null,
            "dmTypeCode": dmType.dmTypeCode,
            "dateCheckedout": null,
            "checkedoutBy": null,
            "evalMtsn": 1,
            "attachGrpEval": 0,
            "relMtsn": 0,
            "attachGrpRel": 0,
            "whoModified": null,
            "dateModified": null,
            "revSupersedesPreRev": "F",
            "dateVerified": null,
            "verifiedBy": null,
            "docReviewDate": null,
            "isVerified": "F",
            "businessUnit": userData.businessUnit,
            "filename": null,
            "approvalMtsn": 0,
            "attachGrpAppr": 0,
            "nextEscDate": null,
            "lastEscLoginid": null,
            "docPath": null,
            "dmrsn": 1,
            "docSuperseded": "F",
            "dateReleased": null,
            "factoryCode": null,
            "location": null,
            "dmReferenceDoc": null,
            "documentRevision": null,
            "documentIdentifier": null,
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
            "escsn": 0,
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
        this.dmType = {};
        this.dmData = {};
        this.dmRecord = {};
        this.dmSerailMasterList = {};
        this.clearMemoText();
    }

    clearDmData(){
        this.dmData = {
            dmRecord: null,
            approvals: {},
            childDocs: {},
            customers: {},
            suppliers: {}, 
            items: {}, 
            released: null, 
            releasedList: {},
            history: {}
        }
    }

    setDmData(data){
        this.dmData = data;
        this.copyDmData = angular.copy(data);
    }

    resetDmData(){
        let data = angular.copy(this.copyDmData);
        this.setDmData(data);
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

    setSessionVariables(data){
        this.sessionVariables = data;
    }

    getSessionVariables(){
        return this.sessionVariables;
    }

    setScreenViewOnly(data){
        this.screenViewOnly = data;
    }

    getScreenViewOnly(){
        return this.screenViewOnly;
    }

    static factory() {
        return new DocumentManagementDomain();
    }
}

export default DocumentManagementDomain;