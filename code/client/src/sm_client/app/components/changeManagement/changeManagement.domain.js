// LINT_TAG 4F886666A146DED7CB316BEDB3AFB294E3005D51947EF4C95DD5D3972AF3C33D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ChangeManagementDomain {
    constructor () {
        AP.set( this, {} );
        this.currentGridResults = [];
        this.originalCmGridData = [];
        this.selectedCmListRow = null;
        this.allSelectedCmListRows = [];
        this.currentCmRecordIndex = 0;
        this.query = null;
        this.isCmCreating = false;
        this.isCmUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.cmPwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.cmData = {};
        this.categoryList = [];
        this.changeDispositionList = [];
        this.changeClassificationList = [];
        this.changePriorityList = [];
        this.defaultContacts = [];
        this.currentTab = "";
        this.gridSettings = {};
        this.CHANAGE_MANAGEMENT_ENUMS = {
            "screenNames": {
                "Header":         "changemanagement",
                "List":           "cmList",
                "Identification": "cmIdentification",
                "Approvals":      "cmApproval",
                "Closure":        "cmClosure"
            },
            "ModuleShortName":         "CM",
            "CustomDataSegmentModule": "CM",
            "cmStyles":                {
                "documentManagementChangeRequest":     "DOCUMENT_MANAGEMENT_CHANGE_REQUEST",
                "engineeringChangeRequest":            "ENGINEERING_CHANGE_REQUEST",
                "manufacturingOrQualityChangeRequest": "MANUFACTUING_OR_QUALITY_CHANGE_REQUEST",
                "manufacturingPlanChangeRequest":      "MANUFACTURING_PLAN_CHANGE_REQUEST",
                "standardChangeRequest":               "STANDARD_CHANGE_REQUEST",
                "supplierChangeRequest":               "SUPPLIER_CHANGE_REQUEST"
            }
        };
        this.clear ();
    }

    clear () {
        AP.set( this, {} );
        this.cmPwadmin = {};
        this.cmData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
        this.showDetail = false;
        this.cmTaskPlanGridData = [];
        this.allAttachmentBarSettings = [];
        this.gridSettings = {};
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    setCmRecord ( cmRecord ) {
        this.cmData.cmRecord = cmRecord;
    }

    getCmRecord () {
        return this.cmData.cmRecord;
    }

    setCmData ( result ) {
        this.cmData = result;
    }

    getCmData () {
        return this.cmData;
    }

    setCmType ( cmType ) {
        this.cmData.cmType = cmType;
    }

    getCmType () {
        return this.cmData.cmType;
    }

    setIsCmRecordViewOnly ( isViewOnly ) {
        this.cmData.isViewOnly = isViewOnly;
    }

    isCmRecordViewOnly () {
        return this.cmData.isViewOnly;
    }

    setCmRecordAdditionalInfo ( additionalInfo ) {
        this.cmData.additionalInfo = additionalInfo;
    }

    getCmRecordAdditionalInfo () {
        return this.cmData.additionalInfo;
    }

    setIsCmCreating(value) {
        this.isCmCreating = value;
    }

    setIsCmUpdating(value) {
        this.isCmUpdating = value;
    }

    setSelectedListRow(cmRecord) {
        this.selectedCmListRow = cmRecord;
    }

    getSelectedListRow() {
        return this.selectedCmListRow;
    }

    setHeaderInfo(rowData) {
        if ( rowData ) {
            this.headerInfo.cmnumber = rowData.cmnumber;
            this.headerInfo.cmStatus = rowData.cmStatus;
            this.headerInfo.cmWhoResp = rowData.cmWhoResp;
            this.headerInfo.cmsn = rowData.cmsn;
            this.headerInfo.cmRev = rowData.cmRev;
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = rowData.dateModified;
            this.headerInfo.cmSupplier = rowData.cmSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.cmPn = rowData.cmPn;
            this.headerInfo.partDescription = rowData.partDescription;
            this.headerInfo.dueDate = rowData.dueDate;
            this.headerInfo.cmExtension  = rowData.cmExtension;
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo() {
        this.headerInfo.cmnumber = null;
        this.headerInfo.cmStatus = null;
        this.headerInfo.cmWhoResp = null;
        this.headerInfo.cmsn = null;
        this.headerInfo.cmRev = null;
        this.headerInfo.revision = null;
        this.headerInfo.whoModified = null;
        this.headerInfo.dateModified = null;
        this.headerInfo.cmSupplier = null;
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

    static factory () {
        return new ChangeManagementDomain();
    }
}

export default ChangeManagementDomain;
