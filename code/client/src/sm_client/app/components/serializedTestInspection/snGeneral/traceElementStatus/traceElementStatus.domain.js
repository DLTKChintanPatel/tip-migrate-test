// LINT_TAG 85BFA02C043ADF9F505A34BF82BD3306D97C68182F967E7514E82D3630C1E39A
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class TraceElementStatusDomain {
    constructor () {
        SC.set( this, {} );

        this.createNewDisable = false;
        this.deleteDisable = false;
        // this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showIpTypeHistory = false;
        this.queryObject = {};
        this.mapSource = [];
        this.traceElementStatusGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTraceElementStatusRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = [];
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.traceElementStatusGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTraceElementStatusRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
    }

    headerFlagsReset() {
        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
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
        $log.info( 'traceElementStatusDomain ', SC.get( this ) );
    }

    static factory () {
        return new TraceElementStatusDomain();
    }
}

export default TraceElementStatusDomain;