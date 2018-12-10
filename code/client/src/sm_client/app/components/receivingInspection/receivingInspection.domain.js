// LINT_TAG AE6220E68F65F3FEEDC9F556034C6B451C444521E22A3D5171385382D12F24E4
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
        this.psPwAdmin = {};
        this.allowViewEditInspections = false;

        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();

        this.clear();
    }

    clear() {
        // General 
        this.recordIsEdited = false;

        // List Tab
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = 0;
        this.firstRILoad = false;
        this.currentSelectedRI = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};
        this.modifiedRiIdentRec = {};
        this.isIdentificationTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.displayLabelID = {
            supplier: 'SUPPLIER',
            siteCode: 'SITE_CODE',
            manufacturer: 'MANUFACTURER',
            location: 'LOCATION_CODE',
            factoryCode: 'FACTORY_CODE',
            programCode: 'PROGRAM_CODE',
            wdsProject: 'PROJECT',
            contract: 'CONTRACT',
            poNumber: 'PO_NUMBER',
            partFamily: 'PART_FAMILY',
            partRevision: 'PART_REVISION'
        };
        this.savedDataConfirmMsgs = [];
        this.suffixFocusId = '';
        this.uiLayout = {
            typeRev: 0 // Default for new configuration
        };

        // Criteria Tab
        this.actualCriteriaGridData = [];
        this.RICriteriaListData = [];
        this.currentSelectedRICriteria = {};
        this.currentRICriteriaGridResults = [];
        this.firstRICriteriaLoad = false;
        this.currentRICriteriaIndex = 0;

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
        this.modifiedRiIdentRec = angular.copy(this.riIdentRec);
    }

    clearCriteriaTab() {
        this.RICriteriaListData = angular.copy(this.actualCriteriaGridData);
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.clearIdentificationTab();
        this.clearCriteriaTab();
    }

    checkEditStatusForAllTab() {
        return this.isIdentificationTabEdited;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    setRiPwAdmin(riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
        this.allowViewEditInspections = riPwAdmin.allowViewEditInspections == 'T' ? true : false;
    }
    setPsPwAdmin(psPwAdmin) {
        this.psPwAdmin = psPwAdmin;
    }

    getFlagChange(){
        return this.recordIsEdited;
    }

    setFlagChange(value){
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
