
// LINT_TAG EC2731CB697DA971698C4BBB8C1B20AF726C8D7AC17A3ACB38622C1E0182ABB5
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

        this.itemMasterGridData = [];
        this.selectedListRow = null;
        this.currentItemMasterRecordIndex = -1;
        this.currentRecordIndex = -1;
        this.currentGridResults = [];
        this.itemMasterList = [];
        this.gridSettings = {};
        this.headerDisable = false;
        this.intervalControlListGridData = [];

        this.modifiedItemMasterRecord = null;

        this.headerData = {};
        this.snSetupObj = null;
        // this.isFromSfeWorkIns = false

        this.queryObj = {};
        this.accessType = "";
        this.allAttachmentBarSettings = [];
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
        this.currentItemMasterRecordIndex = -1;
        this.gridSettings = {};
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
