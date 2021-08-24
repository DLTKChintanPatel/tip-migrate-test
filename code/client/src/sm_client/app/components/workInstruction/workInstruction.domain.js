// LINT_TAG 21D592E8E1BF16BCDF40EA089C161B9AC0DAE8C0A8778D673C7B407BFF7159EB
'use strict';
import $log from 'hlog';
import Enums from '../common/enums';

const TIC = new WeakMap();
const AP = new WeakMap();
class WorkInstructionDomain {
    constructor () {
        TIC.set( this, {} );
        AP.set( this, {} );

        this.queryData = {};
        this.dataObject = {};

        this.isOperationAccesible = true;
        this.fullScreenDisable = true;
        this.currentOperationInfo = {};
        this.selectedWorkOrderData = {};
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.originalOperationGridData = []; // This hold the pure data which comes from the DB (without sorting or filterting). This is needed to check prior operation are complete or not
        // this.selectedClockedListRow = null;
        // this.clockedGridResults = [];
        this.enums = new Enums();
        this.planningApprovalType = null;
        this.gridSettings = {};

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
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.active = true;

        this.QEChoices = [];

        this.quickQueryEntry = false;

        // wo step relation
        this.newRecord = false;
        this.recordEdited = false;
        this.screenIsViewOnly = false;
        this.workInstructions = {};
        this.active = true;
        this.moduleSetupCanEdit = false;
        this.canEditCurrentOperationStep = true;
        this.ipSetup = {};
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];

        this.specificInstructionAttachmentBarSettings = [];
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

    clearDomain () {
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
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
        if ( qt == "SFE_WO" && this.current != this.infoWO ) {
            this.current = this.infoWO;
        }
        if ( qt == "SFE_TI" && this.current != this.infoTI ) {
            this.current = this.infoTI;
        }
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

    static factory () {
        return new WorkInstructionDomain();
    }
}

export default WorkInstructionDomain;
