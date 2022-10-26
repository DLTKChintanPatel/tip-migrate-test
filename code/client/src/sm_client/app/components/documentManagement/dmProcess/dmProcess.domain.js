// LINT_TAG 94DF6079D15EFFD37BAF1A0A869558BAD16F73C655CF9ECBB8771B1E700D4952
'use strict';
import $log from 'hlog';

const DM = new WeakMap();
class DmProcessDomain {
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
        this.lockedDmsn = 0;
        this.isProcessEnable = false;
        this.createNewDisable = false;
        this.saveDataDisable = true;
        this.filenameUpload = null;
        this.screenViewOnly = false;
        this.allAttachmentBarSettings = [];

        this.sessionVariables = null;
        this.gridSettings = {};
        this.loginIdGridData = [];
        this.defaultContacts = [];
        this.loginIdDefer = null;

        this.dmData = {
            "dmRecord":     {},
            "approvals":    {},
            "childDocs":    {},
            "customers":    {},
            "suppliers":    {},
            "items":        {},
            "released":     null,
            "releasedList": {},
            "history":      {},
            "keyword":      {}
        };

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
            "allowViewFromPortal":         "F",
            "alwEditPeriodicReviewC":      "F",
            "alwReleaseSecdOnly":          "F",
            "attachGrpAppr":               0,
            "attachGrpEval":               0,
            "attachGrpRel":                0,
            "businessUnit":                userData.businessUnit,
            "detailTaskPlanReq":           "F",
            "dmrsn":                       0,
            "dmrsnSecondary":              0,
            "dmsn":                        "",
            "dmDocumentPk":                0,
            "docLinkActive":               "F",
            "docRev":                      dmType.docRev,
            "docSuperseded":               "F",
            "docTitle":                    dmType.docTitle,
            "filename":                    filename,
            "isApprovalAttachmentRevised": "F",
            "isApprovalTextRevised":       "F",
            "isFillInTemplate":            dmType.type.useAsFillInTemplate == 'T' ? "T" : "F",
            "isVerified":                  "F",
            "parentDocument":              "F",
            "revision":                    1,
            "revSupersedesPreRev":         "F",
            "statusSecondary":             "F",
            "taskPlanReadyToExecute":      "F",
            "dmStatus":                    "WE",
            "dmTypeCode":                  dmType.type.dmTypeCode,
            "documentRevision":            dmType.documentRevision,
            "whoResp":                     userData.loginId,
            "factoryCode":                 dmType.factoryCode ? dmType.factoryCode : null,
            "programCode":                 dmType.programCode ? dmType.programCode : null,
            "location":                    dmType.location ? dmType.location : null,
            "dmDocumentToKeywordList":     []
        };
        if (dmType.type.autoAssignDocAuthor === "T") {
            this.dmData.dmRecord.docAuthor = userData.loginId;
        }
        this.dmData.dmRecord.whoModified = userData.loginId;
        if (dmType.type.autoAssignDocOwner) {
            this.dmData.dmRecord.owner = dmType.type.autoAssignDocOwner;
        }
        if (dmType.type.autoFillTitle === "T") {
            this.dmData.dmRecord.docTitle = filename;
        }
        this.dmData.dmType = dmType.type;
        if (dmType.type.autoLinkDoc != "O") {
            if (dmType.type.autoLinkDoc === "A") {
                this.dmData.dmRecord.docLinkFrom = "AM";
                this.dmData.dmRecord.docLinkSn = dmType.docLinkSn;
            } else if (dmType.type.autoLinkDoc === "R") {
                this.dmData.dmRecord.docLinkFrom = "RI";
                this.dmData.dmRecord.docLinkSn = dmType.docLinkSn;
                this.dmData.dmRecord.risn = dmType.risn;
                this.dmData.dmRecord.poNumber = dmType.poNumber ? dmType.poNumber : null;
                this.dmData.dmRecord.poLine = dmType.poLine ? dmType.poLine : null;
                this.dmData.dmRecord.releaseNum = dmType.releaseNum ? dmType.releaseNum : 0;
            } else if (dmType.type.autoLinkDoc === "P") {
                this.dmData.dmRecord.poNumber = "PO";
                this.dmData.dmRecord.poNumber = dmType.poNumber;
                this.dmData.dmRecord.poLine = dmType.poLine;
                this.dmData.dmRecord.releaseNum = dmType.releaseNum ? dmType.releaseNum : 0;
            }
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

    clearDmData() {
        this.dmData = {
            "dmRecord":     null,
            "approvals":    {},
            "childDocs":    {},
            "customers":    {},
            "suppliers":    {},
            "items":        {},
            "released":     null,
            "releasedList": {},
            "history":      {},
            "keyword":      {},
        };
    }

    setDmData(data) {
        this.dmData = data;
        this.copyDmData = angular.copy(data);
    }

    //for when only certain screens are updated and not all data is returned
    makeDmCopy() {
        this.copyDmData = angular.copy(this.dmData);
    }

    resetDmData() {
        this.clearDmData();
        if (this.copyDmData) {
            let data = angular.copy(this.copyDmData);
            this.setDmData(data);
        }
    }

    setPwadmin(pwadmin) {
        this.pwAdmin = pwadmin;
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

    setSessionVariables(data) {
        this.sessionVariables = data;
    }

    getSessionVariables() {
        return this.sessionVariables;
    }

    setScreenViewOnly(data) {
        this.screenViewOnly = data;
    }

    getScreenViewOnly() {
        return this.screenViewOnly;
    }

    static factory() {
        return new DmProcessDomain();
    }
}

export default DmProcessDomain;
