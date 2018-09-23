// LINT_TAG C81FAA8D721FEC5A8044922A154053EA5962B453C594839EF1ABD1DD2E95E451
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
        this.itemMasterGridData = []
        this.selectedListRow = null
        this.currentItemMasterRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
        this.headerDisable = false

        this.modifiedItemMasterRecord = null

        this.headerData = {}
        this.snSetupObj = null
        // this.isFromSfeWorkIns = false

        this.queryObj = {}
    }

    clear () {
        this.mapSource = [];  
        this.itemMasterGridData = []
        this.selectedListRow = null
        this.currentItemMasterRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
    }

    getSelectedListRow(){
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow){
        this.selectedListRow = selectedListRow
    }

    getCurrentGridResults(){
        return this.currentGridResults;
    }

    setCurrentGridResults(data){
        this.currentGridResults = data
    }

    dumpToLog () {
        $log.info( 'itemMasterDomain ', SC.get( this ) );
    }

    static factory () {
        return new ItemMasterDomain();
    }
}

export default ItemMasterDomain;