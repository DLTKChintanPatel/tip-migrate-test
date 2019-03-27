// LINT_TAG 1540D59878797937F4038292B6B9041D425EEA2DED1A15587742A98DD2FA4B53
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
            keyword: []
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
    setDefaults(userData, dmType, filename) {
        this.clearDmData();
        this.dmData.dmRecord = {
            "allowViewFromPortal": "F",
            "alwEditPeriodicReviewC": "F",
            "alwReleaseSecdOnly": "F",
            "attachGrpAppr": 0,
            "attachGrpEval": 0,
            "attachGrpRel": 0,
            "businessUnit": userData.businessUnit,
            "detailTaskPlanReq": "F",
            "dmrsn": 0,
            "dmrsnSecondary": 0,
            "dmsn": "",
            "dmDocumentPk": 0,
            "docLinkActive": "F",
            //"docTitle": dmType.docTitle,
            "docRev": dmType.docRev,
            "docSuperseded": "F",
            "isApprovalAttachmentRevised": "F",
            "isApprovalTextRevised": "F",
            "isFillInTemplate": "F",
            "isVerified": "F",
            "parentDocument": "F",
            "revision": 1,
            "revSupersedesPreRev": "F",
            "statusSecondary": "F",
            "taskPlanReadyToExecute": "F",
            "dmStatus": "WE",
            "dmTypeCode": dmType.type.dmTypeCode,
            "documentRevision": dmType.documentRevision,
            "filename": filename,
            "dmDocumentToKeywordList": []
        }
        if(dmType.type.autoAssignDocAuthor === "T"){
            this.dmData.dmRecord.docAuthor = userData.loginId;
        }
        this.dmData.dmRecord.whoModified = userData.loginId; 
        if(!dmType.type.autoAssignDocOwner){
            this.dmData.dmRecord.owner = dmType.type.autoAssignDocOwner;
        }
        if(dmType.type.autoFillTitle === "T"){
            this.dmData.dmRecord.docTitle = filename;
        }

        this.dmData.keyword = null;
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
        this.sortApprovals();
    }

    //for when only certain screens are updated and not all data is returned
    makeDmCopy(){
        this.copyDmData = angular.copy(this.dmData);
        this.sortApprovals();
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

    sortApprovals(){
        if(this.dmData && this.dmData.approvals){
            this.dmData.approvals.sort((a,b) => (a.asmntOrder > b.asmntOrder) ? 1 : ((b.asmntOrder > a.asmntOrder) ? -1 : 0));
            this.copyDmData.approvals.sort((a,b) => (a.asmntOrder > b.asmntOrder) ? 1 : ((b.asmntOrder > a.asmntOrder) ? -1 : 0));
        }
    }

    static factory() {
        return new DocumentManagementDomain();
    }
}

export default DocumentManagementDomain;