// LINT_TAG E3DBE8FEE08A90E7DCB00000CA723133976A4007408B77085428FD808B765ED3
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
        this.allAttachmentBarSettings = [];
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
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