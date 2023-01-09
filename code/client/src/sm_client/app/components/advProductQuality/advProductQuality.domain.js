// LINT_TAG 2DCCEDA95428D4520D4E0276B34CD13AC71B82AA2C120355354A3A8CCC2329DC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AdvProductQualityDomain {
    constructor () {
        AP.set( this, {} );
        this.currentGridResults = [];
        this.originalApqGridData = [];
        this.selectedApqListRow = null;
        this.allSelectedApqListRows = [];
        this.currentApqRecordIndex = 0;
        this.query = null;
        this.isApqCreating = false;
        this.isApqUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.apqPwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.apqData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.defaultContacts = [];
        this.currentTab = "";
        this.clear ();
    }

    clear () {
        AP.set( this, {} );
        this.apqPwadmin = {};
        this.apqData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showTaskPlanningDetail = false;
        this.apqTaskPlanGridData = [];
        this.allAttachmentBarSettings = [];
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    setApqRecord ( apqRecord ) {
        this.apqData.apqRecord = apqRecord;
    }

    getApqRecord () {
        return this.apqData.apqRecord;
    }

    setApqData ( result ) {
        this.apqData = result;
    }

    getApqData () {
        return this.apqData;
    }

    setApqType ( apqType ) {
        this.apqData.apqType = apqType;
    }

    getApqType () {
        return this.apqData.apqType;
    }

    setIsApqRecordViewOnly ( isViewOnly ) {
        this.apqData.isViewOnly = isViewOnly;
    }

    isApqRecordViewOnly () {
        return this.apqData.isViewOnly;
    }

    setApqRecordAdditionalInfo ( additionalInfo ) {
        this.apqData.additionalInfo = additionalInfo;
    }

    getApqRecordAdditionalInfo () {
        return this.apqData.additionalInfo;
    }

    setIsApqCreating(value) {
        this.isApqCreating = value;
    }

    setIsApqUpdating(value) {
        this.isApqUpdating = value;
    }

    setSelectedListRow(apqRecord) {
        this.selectedApqListRow = apqRecord;
    }

    getSelectedListRow() {
        return this.selectedApqListRow;
    }

    setHeaderInfo(rowData) {
        if ( rowData ) {
            this.headerInfo.apqnumber = rowData.apqnumber;
            this.headerInfo.apqStatus = rowData.apqStatus;
            this.headerInfo.apqWhoResp = rowData.apqWhoResp;
            this.headerInfo.apqsn = rowData.apqsn;
            this.headerInfo.apqRev = rowData.apqRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = rowData.dateModified;
            this.headerInfo.apqSupplier = rowData.apqSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.apqPn = rowData.apqPn;
            this.headerInfo.partDescription = rowData.partDescription;
            this.headerInfo.dueDate = rowData.dueDate;
            this.headerInfo.apqExtension  = rowData.apqExtension;
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.apqnumber = null;
        this.headerInfo.apqStatus = null;
        this.headerInfo.apqWhoResp = null;
        this.headerInfo.apqsn = null;
        this.headerInfo.apqRev = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.apqSupplier = null;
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
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;
