// LINT_TAG 32CE2AA6BB56F9C753BD24D7F321BDF9BB4F782EBDEC8F2D5EE38E01317B4669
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
        this.clear ();
        this.isApqCreating = false;
        this.isApqUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
    }

    clear () {
        AP.set( this, {} );
        this.apqPwadmin = {};
        this.apqData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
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

    setHeaderInfo(rowData) {
        if ( rowData ) {
            this.headerInfo.apqnumber = rowData.apqnumber;
            this.headerInfo.apqStatus = rowData.apqStatus;
            this.headerInfo.apqWhoResp = rowData.apqWhoResp;
            this.headerInfo.apqsn = rowData.apqsn;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = rowData.dateModified;
            this.headerInfo.apqSupplier = rowData.apqSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.apqnumber = null;
        this.headerInfo.apqStatus = null;
        this.headerInfo.apqWhoResp = null;
        this.headerInfo.apqsn = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.apqSupplier = null;
        this.headerInfo.siteCode = null;
        this.headerInfo.businessUnit = null;
    }

    setOriginalCurrentSelectedRow(record) {
        this.originalCurrentSelectedRow = record;
    }

    static factory () {
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;
