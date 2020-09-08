// LINT_TAG E8B2ADA0AEFE630A338F4593842DC12910D598DD68B7A819497FC64BF83ADDEB
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class SpecificCriteriaDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerDisable = false;
        this.copyHeaderDisable = true;

        this.modifiedCritRecord = null;

        this.ipSetup = null;

        this.headerData = {};
        this.isFromSfeWorkIns = false;

        this.queryObject = {};
        this.fromWorkInstruction = false;
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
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
        $log.info( 'specificCriteriaDomain ', SC.get( this ) );
    }

    static factory () {
        return new SpecificCriteriaDomain();
    }
}

export default SpecificCriteriaDomain;