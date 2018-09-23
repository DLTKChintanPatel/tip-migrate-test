// LINT_TAG 64CAA4FF185E3A8758FCC6A19C92299797D190D1925CF510279A82BA4519A8CC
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