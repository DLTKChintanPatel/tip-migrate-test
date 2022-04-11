// LINT_TAG 2D8DFA54E4E15216212EB9934319BD3D0A1044DBD8BA5EB21AA0611B35A797E8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiMaintenanceDomain {
    constructor() {
        AP.set(this, {});
        // Global
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.riPwAdmin = {};
        this.allowViewEditInspections = false;
        this.gridSettings = {};

        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();

        this.clear();
    }

    clear() {
        // General
        this.recordIsEdited = false;
        this.subrecordIsEdited = false;

        // List Tab
        this.riMaintenanceListData = [];
        this.currentRiMaintenanceGridResults = [];
        this.currentRIIndex = -1;
        this.firstRILoad = true;
        this.currentSelectedRI = {};
        this.gridSettings = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};
        this.modifiedRiIdentRec = {};
        this.isIdentificationTabEdited = false;
        this.isDateDetailTabEdtied = false;
        this.isTraceableCodesTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.displayLabelID = {
            "supplier":            'SUPPLIER',
            "siteCode":            'SITE_CODE',
            "manufacturer":        'MANUFACTURER',
            "location":            'LOCATION_CODE',
            "factoryCode":         'FACTORY_CODE',
            "programCode":         'PROGRAM_CODE',
            "wdsProject":          'PROJECT',
            "contract":            'CONTRACT',
            "poNumber":            'PO_NUMBER',
            "partFamily":          'PART_FAMILY',
            "partRevision":        'PART_REVISION',
            "lotResult":           'INSPECTORS_REMARKS',
            "warehouse":           'WAREHOUSE',
            "partCriticalityCode": 'PART_CRITICALITY_CODE',
            "partGroup":           'PART_GROUP',
        };
        this.savedDataConfirmMsgs = [];
        this.suffixFocusId = '';
        this.uiLayout = {
            "typeRev": 0 // Default for new configuration
        };

        // Criteria Tab
        this.actualCriteriaGridData = [];
        this.RICriteriaListData = [];
        this.currentSelectedRICriteria = {};
        this.currentRICriteriaGridResults = [];
        this.firstRICriteriaLoad = false;
        this.currentRICriteriaIndex = 0;
        this.previewCriteria = false;
        this.initiationCriteria = false;

        // non-traceable Result
        this.RINonTraceableResultData = [];
        this.currentRINonTraceableResultRecord = {};
        this.currentRINonTraceableResultResults = [];
        this.firstRINonTraceableResultLoad = false;
        this.currentRINonTraceableResultIndex = 0;

        // Traceable Result
        this.RITraceableResultData = [];
        this.currentRITraceableResultRecord = {};
        this.currentRITraceableResultResults = [];
        this.firstRITraceableResultLoad = false;
        this.currentRITraceableResultIndex = 0;

        // Initiation Modal
        this.initiationData = {};

        this.riCommentOld = null;
        this.isFieldsReadOnly = true;
        this.recordNew = false;

        this.allAttachmentBarSettings = [];
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
        this.queryCheckBoxData.waitingSourceInspection = false;
        this.queryCheckBoxData.startedSourceInspection = false;
        this.queryCheckBoxData.completedSourceInspection = false;
        this.queryCheckBoxData.skippable = undefined;
    }

    clearTabs() {
        this.isIdentificationTabEdited = false;
        this.isDateDetailTabEdited = false;
        this.isTraceableCodesTabEdited = false;
        this.recordIsEdited = false;
        this.recordNew = false;
        this.drawRedBorderRiIdent = {};
        this.savedDataConfirmMsgs = [];
        this.modifiedRiIdentRec = angular.copy(this.riIdentRec);
    }

    clearCriteriaTab() {
        this.RICriteriaListData = angular.copy(this.actualCriteriaGridData);
    }

    cancelChanges() {
        this.clearTabs();
    }

    checkEditStatusForAllTab() {
        return this.isIdentificationTabEdited || this.isDateDetailTabEdited;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    setRiPwAdmin(riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
        this.allowViewEditInspections = riPwAdmin.allowViewEditInspections == 'T' ? true : false;
    }

    getFlagChange() {
        return this.recordIsEdited;
    }

    setFlagChange(value) {
        this.recordIsEdited = value;
    }

    dumpToLog() {
        $log.info('riMaintenanceDomain ', AP.get(this));
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isRecordInactive() {
        return this.objectIsEmpty(this.currentSelectedRI) || this.currentSelectedRI.rStatus == "I";
    }

    static factory() {
        return new RiMaintenanceDomain();
    }
}

export default RiMaintenanceDomain;
