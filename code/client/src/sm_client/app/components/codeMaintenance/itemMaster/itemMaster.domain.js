
// LINT_TAG 3946E6E584737E0F6257D78481A03BAE8EF8055FBD6F5F7FD4B1B13741FC3A59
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
        this.mapSource = {};
        this.clearUpdateTcBomModalProperties();
    }

    clearUpdateTcBomModalProperties() {
        this.firstLoad = true;
        this.updateTcBomLowerList = [];
        this.isTraceByRecordChanged = false;
        this.updateTcBomListGridDataResult = [];
        this.currentSelectedUpdateTcBomRecordList = [];
        this.currentSelectedUpdateTcBomRecordIndex = 0;
        this.currentSelectedUpdateTcBomRecord = {};
    }

    clear () {
        this.uiConfig = {};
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
