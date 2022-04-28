// LINT_TAG 7E754347DCF537F7F1845246C3D8DB8CC770E601CE758B9CB159AE3542F7FE3A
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
        this.currentRecordIndex = -1;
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
        this.currentRecordIndex = -1;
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