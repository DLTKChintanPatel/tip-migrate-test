// LINT_TAG 1D4C36CB656CBEC35E9EE86162650BAE0645F772DDB59E2152FF4D6C8FEA5E51
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class RiSpecificCriteriaDomain {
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

        this.modifiedCritRecord = null;

        this.riSetup = null;

        this.headerData = {};
        this.isFromSfeWorkIns = false;

        this.queryObject = {};
        this.siteCodeList = [];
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
        this.segmentRecord = {};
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
        $log.info( 'riSpecificCriteriaDomain ', SC.get( this ) );
    }

    static factory () {
        return new RiSpecificCriteriaDomain();
    }
}

export default RiSpecificCriteriaDomain;
