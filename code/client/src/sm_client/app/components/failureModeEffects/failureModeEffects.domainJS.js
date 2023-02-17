// LINT_TAG BDC57E0A1839BCC58DA48F8D5265C3A78E6E3C305D01E62A5D1B6CCBA1D07FB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FailureModeEffectsDomain {
    constructor () {
        AP.set( this, {} );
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

    clear () {
        AP.set( this, {} );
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

    static factory () {
        return new FailureModeEffectsDomain();
    }
}

export default FailureModeEffectsDomain;
