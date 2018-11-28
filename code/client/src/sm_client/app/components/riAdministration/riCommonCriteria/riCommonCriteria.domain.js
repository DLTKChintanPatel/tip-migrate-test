// LINT_TAG B1BE9BFF444B761DCD30250C57520B7CC71C8EA63D8FFB2A9B338AC0BA64385D
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class RiCommonCriteriaDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.recordModified = false;

        this.mapSource = [];  
        this.criteriaGridData = []
        this.selectedListRow = null
        this.originalRecord = null;
        this.currentCritRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []

        this.modifiedCritRecord = null

        this.riSetup = null

        this.headerData = {}

        this.queryObject = {}
    }

    clear () {
        this.mapSource = [];  
        this.criteriaGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentCritRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
    }

    getSelectedListRow(){
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow){
        this.originalRecord = angular.copy(selectedListRow);
        this.selectedListRow = selectedListRow
    }

    getCurrentGridResults(){
        return this.currentGridResults;
    }

    setCurrentGridResults(data){
        this.currentGridResults = data
    }

    dumpToLog () {
        $log.info( 'riCommonCriteriaDomain ', SC.get( this ) );
    }

    static factory () {
        return new RiCommonCriteriaDomain();
    }
}

export default RiCommonCriteriaDomain;