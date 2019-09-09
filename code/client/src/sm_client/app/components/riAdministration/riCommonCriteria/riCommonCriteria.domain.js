// LINT_TAG CD6F7B17EB6331D201DA01F61925B4DAE4A4873407A31228CB639BA9EE2ABF76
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
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];

        this.modifiedCritRecord = null;

        this.riSetup = null;

        this.headerData = {};

        this.queryObject = {};

        this.segmentRecord = {};
        this.customDataEdited = false;
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.segmentRecord = {};
        this.customDataEdited = false;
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
        $log.info( 'riCommonCriteriaDomain ', SC.get( this ) );
    }

    static factory () {
        return new RiCommonCriteriaDomain();
    }
}

export default RiCommonCriteriaDomain;