// LINT_TAG C946BD3C2D133522E83384E7FF31DB15A145C8F74AF80F0FBBD10063A01C9EE9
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