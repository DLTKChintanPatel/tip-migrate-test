// LINT_TAG D114B55874ABB3FF49819BFEE925B32579694E2C56AA415995B1F3C06999FE13
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiskManagementDomain {
    constructor () {
        AP.set( this, {} );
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
        this.rskPwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.rskData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.defaultContacts = [];
        this.currentTab = "";
        this.clear ();
    }

    clear () {
        AP.set( this, {} );
        this.rskPwadmin = {};
        this.rskData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showTaskPlanningDetail = false;
        this.rskTaskPlanGridData = [];
        this.allAttachmentBarSettings = [];
    }
    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    setRskRecord ( rskRecord ) {
        this.rskData.rskRecord = rskRecord;
    }

    getRskRecord () {
        return this.rskData.rskRecord;
    }

    setRskData ( result ) {
        this.rskData = result;
    }

    getRskData () {
        return this.rskData;
    }

    setRskType ( rskType ) {
        this.rskData.rskType = rskType;
    }

    getRskType () {
        return this.rskData.rskType;
    }

    setIsRskRecordViewOnly ( isViewOnly ) {
        this.rskData.isViewOnly = isViewOnly;
    }

    isRskRecordViewOnly () {
        return this.rskData.isViewOnly;
    }

    setRskRecordAdditionalInfo ( additionalInfo ) {
        this.rskData.additionalInfo = additionalInfo;
    }

    getRskRecordAdditionalInfo () {
        return this.rskData.additionalInfo;
    }

    setIsRskCreating(value) {
        this.isRskCreating = value;
    }

    setIsRskUpdating(value) {
        this.isRskUpdating = value;
    }

    setSelectedListRow(rskRecord) {
        this.selectedRskListRow = rskRecord;
    }

    getSelectedListRow() {
        return this.selectedRskListRow;
    }

    setHeaderInfo(rowData) {
        if ( rowData ) {
            this.headerInfo.rsknumber = rowData.rsknumber;
            this.headerInfo.rskStatus = rowData.rskStatus;
            this.headerInfo.rskWhoResp = rowData.rskWhoResp;
            this.headerInfo.rsksn = rowData.rsksn;
            this.headerInfo.rskRev = rowData.rskRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = rowData.dateModified;
            this.headerInfo.rskSupplier = rowData.rskSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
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
        this.headerInfo.hasTaskPlan = false;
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

    static factory () {
        return new RiskManagementDomain();
    }
}

export default RiskManagementDomain;
