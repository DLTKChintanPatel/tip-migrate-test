// LINT_TAG 89FE6884797932CED90BEC9B84A31E2818D049E60A868E2D67FD985190319810
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class MassDocReassignmentDomain {
    constructor () {
        SC.set( this, {} );

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;

        this.queryObject = {};
        this.mapSource = [];
        this.massDocReassignmentGridData = [];
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.usingChildren = false;
        this.selectionValidationFail = false;
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.massDocReassignmentGridData = [];
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.usingChildren = false;
        this.selectionValidationFail = false;
    }

    getSelectedListRow() {
        return this.currentSelectedRecord;
    }

    setSelectedListRow(currentSelectedRecord) {
        this.originalRecord = angular.copy(currentSelectedRecord);
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    dumpToLog () {
        $log.info( 'massDocReassignmentDomain ', SC.get( this ) );
    }

    static factory () {
        return new MassDocReassignmentDomain();
    }
}

export default MassDocReassignmentDomain;