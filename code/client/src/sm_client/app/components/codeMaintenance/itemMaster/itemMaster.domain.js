// LINT_TAG 73C27C1138A2E1BE8A13BFE6C3405E93C040C5DD7F4F7211D86E415FF7674924
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class ItemMasterDomain {
    constructor () {
        SC.set( this, {} );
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

    dumpToLog () {
        $log.info( 'itemMasterDomain ', SC.get( this ) );
    }

    static factory () {
        return new ItemMasterDomain();
    }
}

export default ItemMasterDomain;
