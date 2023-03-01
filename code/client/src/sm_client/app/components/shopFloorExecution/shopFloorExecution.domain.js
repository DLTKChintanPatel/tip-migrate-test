// LINT_TAG 2176110DEA96743D7C3910269C8B9DACF37167DA9E36DDF535178F6441F1E2A
'use strict';
import $log from 'hlog';
import Enums from '../common/enums';
import lodash from 'lodash';

const SFE = new WeakMap();
const TIC = new WeakMap();
const AP = new WeakMap();
class ShopFloorExecutionDomain {
    constructor () {
        SFE.set( this, {} );
        TIC.set( this, {} );
        AP.set( this, {} );
        $log.info( "shopFloorDomain" );
        this.subscriptionId = -1;
        this.showSfeHeader = true;
        this.isOperationAccesible = true;
        this.fullScreenDisable = true;
        this.currentOperationInfo = {};
        this.selectedWorkOrderData = {};
        this.currentTestInspection = {};
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.failedOpSerialNumbers = {};
        this.openNcSerialNumbers = {};
        this.failedPreReleaseMaterialSerialNumbers = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.isFromDashboard = false;
        this.originalOperationGridData = []; // This hold the pure data which comes from the DB (without sorting or filterting). This is needed to check prior operation are complete or not
        // this.selectedClockedListRow = null;
        // this.clockedGridResults = [];
        this.enums = new Enums();

        this.snPwadmin = {};
        this.tcmSetup = {};

        this.infoTI = {
            "queryType":      'SFE_TI',
            "query":          'getSFETraceableItemList',
            "recordIndex":    0,
            "gridController": "sfeListGridContainerTI",
            "gridConfig":     {},
            "gridData":       [],
            "gridContainer":  'gridContainerTI',
            "gridResults":    [],
            "genericName":    this.enums.SFE_LIST_GENERIC_NAME_TI
        };

        this.clearInfoWo();

        this.infoWORoute = {
            "queryType":           'SFE_WO_ROUTE',
            "query":               'getSFEWorkOrderList',
            "recordIndex":         0,
            "gridController":      "sfeListGridContainerWORoute",
            "gridConfig":          {},
            "gridData":            [],
            "gridContainer":       'gridContainerWORoute',
            "gridResults":         [],
            "genericName":         this.enums.SFE_LIST_GENERIC_NAME_WO_ROUTE,
            "showRouteOperations": true
        };

        this.snSetup = {};
        this.current = this.infoWO;
        this.sfePwAdmin = {};
        this.sfeList = null;
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
        this.originalOperationGridData = [];
        this.currentOperationInfo = {};
        this.opGridController = 'sfeOperationsGridContainer';
        this.opGridResults = [];
        this.sfeOperationsListGenericName = "";
        this.opResIndex;

        this.ipInspectionRecordGridData = [];
        this.testInspectRecordGridData = [];
        this.nonconformanceGridData = [];
        this.traceableConfigGridData = [];

        this.QEChoices = [];

        this.quickQueryEntry = false;
        this.opGridContainer;
        this.travelerReportGridConfig;
        this.sfeOperationsgridCanEdit = false;
        this.sfeOperationsGenericName;
        this.travelerReportSelectedSteps = [];
        this.revisionChangeWarningData = {};
        this.revisionChangeWarningInitializationInProgress = false;
        this.tcLowerLevelDataChanged = true;
        this.woNotificationSet = {};
        this.reloadExistingGridData = false;
        this.eligibleForPerformingReverse = false;
        this.singleModalDialogInstance = null;
        this.nonSerializedWorkingQty = null;
        this.isAllocateSerialModalOpenFromAddButton = false;
        this.isFromSfeInstruction = false;
        this.minStepSnMap = {};
        this.customInstViewNBatchInfoDeferredForSingleQtyWo = null;
        this.completionsStepSnFetchPromises = {};
        this.operationNotes = null;
    }

    clear () {
        AP.set( this, {} );
        this.setNcData( {} );
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.woNotificationSet = {};
        this.customElementAttachmentBarSettings = [];
        this.spcModalLoaded = false;
    }

    clearData () {
        TIC.set( this, {} );
        //this.setTiCreateObj(null);
    }
    addData ( tiData ) {
        TIC.set( this, angular.merge( TIC.get( this ), tiData ) );
        this.dumpToLog();
    }
    getData () {
        return TIC.get( this );
    }

    get tiCreateObj () {
        let val = this.getData().tiCreateObj;
        if ( !val ) {
            this.addData( { "tiCreateObj": null } );
            val = this.getData().tiCreateObj;
        }
        return val;
    }
    setTiCreateObj ( dto ) {
        this.addData( { "tiCreateObj": null } );
        this.addData( { "tiCreateObj": dto } );
        $log.info( 'ticDomain::tiCreateObj', dto );
    }

    dumpToLog () {
        $log.info( 'testInspectCreate', TIC.get( this ) );
    }

    clearDomainForClearScreen() {
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
        this.userHasSkill = false;
        this.current.gridData = [];
        this.current.gridResults = [];
        this.originalOperationGridData = [];
        this.opGridResults = [];
        this.current.recordIndex = 0;
        this.opResIndex = 0;
        this.selectedWorkOrderData = {};
        this.currentOperationInfo = {};
        this.disableWOButtons = true;
    }

    clearOperationDependentData () {
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
    }

    setCurrentGridResults ( results ) {
        this.current.gridResults = results;
    }

    getCurrentGridResults () {
        return this.current.gridResults;
    }

    setOpCurrentGridResults ( results ) {
        this.opGridResults = results;
    }

    getOpCurrentGridResults () {
        return this.opGridResults;
    }

    getSelectedListRow () {
        return this.current.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.current.selectedListRow = selectedListRow;
    }

    getQueryType () {
        return this.current.queryType;
    }

    setQueryType ( qt ) {
        if ( this.isFromDashboard || (qt == "SFE_WO_ROUTE" && this.current != this.infoWORoute) ) {
            this.current = this.infoWORoute;
            return;
        }
        if ( qt == "SFE_WO" && this.current != this.infoWO ) {
            this.current = this.infoWO;
        }
        if ( qt == "SFE_TI" && this.current != this.infoTI ) {
            this.current = this.infoTI;
        }
    }

    setGroupOp(op) {
        this.showGroupOp = op;
    }

    setSfePwadmin ( pwadmin ) {
        this.sfePwAdmin = pwadmin;
    }

    getSfePwadmin () {
        return this.sfePwAdmin;
    }

    setSnSetup ( snSetup ) {
        this.snSetup = snSetup;
    }

    getSnSetup () {
        return this.snSetup;
    }

    setSfeInstructionData ( data ) {
        this.sfeInstructionData = data;
    }

    getSfeInstructionData () {
        return this.sfeInstructionData;
    }

    setNcData ( result ) {
        this.ncData = result;
    }

    getNcData () {
        return this.ncData;
    }

    setNcType ( type ) {
        this.ncType = type;
    }

    getNcType () {
        return this.ncType;
    }

    // getSelectedClockedListRow(){
    //     return this.selectedClockedListRow;
    // }

    // setSelectedClockedListRow(selectedClockedListRow){
    //     this.selectedClockedListRow = selectedClockedListRow;
    // }

    // setClockedGridResults(results){
    //     this.clockedGridResults = results;
    // }

    // getClockedGridResults(){
    //     return this.clockedGridResults;
    // }

    setSfeOperationNotesData ( data ) {
        this.sfeOperationNotesData = data;
    }

    getSfeOperationNotesData () {
        return this.sfeOperationNotesData;
    }

    clearRevisionChangeWarningData() {
        this.revisionChangeWarningData = {};
    }

    getRevisionChangeWarningData() {
        return this.revisionChangeWarningData;
    }

    initRevisionChangeWarningDataForWorkOrder(workOrder) {
        if (!this.revisionChangeWarningData) {
            this.clearRevisionChangeWarningData();
        }
        this.revisionChangeWarningData[workOrder] = {
            "acknowledgedBySteps": [],
            "lastSelectedStep":    {}
        };
    }

    setLastStepRevisionChangeWarning(workOrder, stepOrder, stepOrderSub, operationCode) {
        if (this.revisionChangeWarningData && this.revisionChangeWarningData[workOrder]) {
            this.revisionChangeWarningData[workOrder].lastSelectedStep = { stepOrder, stepOrderSub, operationCode };
        }
    }

    didAcknowledgeRevisionChangeWarning(workOrder, stepOrder, stepOrderSub, operationCode) {
        let acknowledged = false;
        if (this.revisionChangeWarningData && this.revisionChangeWarningData[workOrder]) {
            acknowledged = Boolean(this.revisionChangeWarningData[workOrder]
                .acknowledgedBySteps
                .find(step => step.stepOrder == stepOrder && step.stepOrderSub == stepOrderSub && step.operationCode == operationCode));
        }
        return acknowledged;
    }

    acknowledgedRevisionChangeWarning(workOrder, stepOrder, stepOrderSub, operationCode) {
        if (this.revisionChangeWarningData) {
            if (!this.revisionChangeWarningData[workOrder]) {
                this.initRevisionChangeWarningDataForWorkOrder(workOrder);
            }
            this.revisionChangeWarningData[workOrder]
                .acknowledgedBySteps
                .push({ stepOrder, stepOrderSub, operationCode });
        }
    }

    isRevisionChangeWarningInitializationInProgress() {
        return this.revisionChangeWarningInitializationInProgress == true;
    }

    setRevisionChangeWarningInitializationInProgress(inProgress) {
        this.revisionChangeWarningInitializationInProgress = inProgress;
    }

    getPreventionMessageForLessSerialOnAWorkOrder(numberOfAssignedSerials = lodash.size(this.workOrderSerialNumbers),
        workOrderQty = lodash.get(this, "selectedWorkOrderData.orderQty", 0)) {
        let message = this.preventionMessageForLessSerialInWoThenRequired.replace("%1%", numberOfAssignedSerials);
        message = message.replace("%2%", workOrderQty);
        return message;
    }

    clearInfoWo() {
        this.infoWO = {
            "queryType":      'SFE_WO',
            "query":          'getSFEWorkOrderList',
            "recordIndex":    0,
            "gridController": "sfeListGridContainerWO",
            "gridConfig":     {},
            "gridData":       [],
            "gridContainer":  'gridContainerWO',
            "gridResults":    [],
            "genericName":    this.enums.SFE_LIST_GENERIC_NAME_WO
        };
    }

    static factory () {
        return new ShopFloorExecutionDomain();
    }
}

export default ShopFloorExecutionDomain;
