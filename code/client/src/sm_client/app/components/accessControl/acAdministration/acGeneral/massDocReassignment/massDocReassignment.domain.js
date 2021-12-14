// LINT_TAG B8F69815D9CF19368BC1CC088568BF66A5E84457AC2373425CCE81A45636D1D8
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
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentMassDocReassignmentRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.usingChildren = false;
        this.selectionValidationFail = false;
    }

    clear () {
        this.mapSource = [];
        this.massDocReassignmentGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentMassDocReassignmentRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.usingChildren = false;
        this.selectionValidationFail = false;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.originalRecord = angular.copy(selectedListRow);
        this.selectedListRow = selectedListRow;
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