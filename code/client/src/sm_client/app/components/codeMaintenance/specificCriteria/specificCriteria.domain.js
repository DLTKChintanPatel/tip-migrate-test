// LINT_TAG AA6120B2624BA68A1CE73362055269AEB9FE473A3A7AEA9222B486B1AD05F7E7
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
        this.gridSettings = {};
        this.charDimPropertiesChanged = false;
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
        this.gridSettings = {};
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