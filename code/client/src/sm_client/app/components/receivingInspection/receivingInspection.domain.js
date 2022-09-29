// LINT_TAG E9E783392AEC8BE5DCAE76E3719DEAD42513B3C2235FC8D02BF019A17C65A34B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ReceivingInspectionDomain {
    constructor() {
        AP.set(this, {});
        // Global
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.riPwAdmin = {};
        this.riAssociatedSubTierSuppliersGridData = [];
        this.currentSelectedAssociatedSubTierSuppliers = [];
        this.allowViewEditInspections = false;
        this.lockedSn = 0;
        this.saveRiSubTiersFromInitiation = false;
        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
        this.validationMap = new Map();

        this.clear();
    }

    clear() {
        // General
        this.recordIsEdited = false;

        // List Tab
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = -1;
        this.firstRILoad = true;
        this.currentSelectedRI = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};
        this.modifiedRiIdentRec = {};
        this.isIdentificationTabEdited = false;
        this.isResultsTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.customElementData = {};
        this.lookUpUIElementById = {};
        this.allAttachmentBarSettings = [];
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
            "acceptanceLocation":  "ACCEPTANCE_LOCATION",
            "warehouse":           'WAREHOUSE',
            "partCriticalityCode": 'PART_CRITICALITY_CODE',
            "partGroup":           'PART_GROUP'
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

        //AssociatedSubTierSupplier Modal
        this.riAssociatedSubTierSuppliersGridData = [];
        this.currentSelectedAssociatedSubTierSuppliers = [];
        this.validationMap = new Map();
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

    clearIdentificationTab() {
        this.isIdentificationTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.savedDataConfirmMsgs = [];
        if (this.modifiedRiIdentRec) {
            angular.merge(this.modifiedRiIdentRec, angular.copy(this.riIdentRec));
        } else {
            this.modifiedRiIdentRec = angular.copy(this.riIdentRec);
        }
    }

    clearCriteriaTab() {
        this.RICriteriaListData = angular.copy(this.actualCriteriaGridData);
    }

    clearResultsTab () {
        this.isResultsTabEdited = false;
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.clearIdentificationTab();
        this.clearCriteriaTab();
        this.clearResultsTab();
    }

    checkEditStatusForAllTab() {
        return this.isIdentificationTabEdited || this.isResultsTabEdited;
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
        $log.info('receivingInspectionDomain ', AP.get(this));
    }

    static factory() {
        return new ReceivingInspectionDomain();
    }
}

export default ReceivingInspectionDomain;
