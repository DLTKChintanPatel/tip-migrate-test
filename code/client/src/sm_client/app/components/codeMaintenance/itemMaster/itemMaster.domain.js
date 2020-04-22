// LINT_TAG 33E73770D0FB907A00549659B0DC16939EC69EB5699B7A8C50857B4F590EFF3B
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class ItemMasterDomain {
    constructor () {
        SC.set( this, {} );
        this.uiConfig = {};
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.mapSource = [];
        this.itemMasterGridData = [];
        this.selectedListRow = null;
        this.currentItemMasterRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerDisable = false;

        this.modifiedItemMasterRecord = null;

        this.headerData = {};
        this.snSetupObj = null;
        // this.isFromSfeWorkIns = false

        this.queryObj = {};
        this.accessType = "";
    }

    clear () {
        this.uiConfig = {};s;
        this.mapSource = [];
        this.itemMasterGridData = [];
        this.selectedListRow = null;
        this.currentItemMasterRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    setUiConfig ( type ) {
        this.uiConfig = type;
    }

    getUiConfig () {
        return this.uiConfig;
    }

    dumpToLog () {
        $log.info( 'itemMasterDomain ', SC.get( this ) );
    }

    static factory () {
        return new ItemMasterDomain();
    }
}

export default ItemMasterDomain;