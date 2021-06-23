// LINT_TAG C0F8D7B6008E52CD58EA17E169A375E42BB44D20D76EEBD0DB4C82ECD97EFD14
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class SnProcReportTypeDomain {
    constructor () {
        SC.set( this, {} );

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showIpTypeHistory = false;
        this.queryObject = {};
        this.snProcReportTypeGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentSnProcReportTypeRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
    }

    clear () {
        this.snProcReportTypeGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentSnProcReportTypeRecordIndex = 0;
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
        $log.info( 'snProcReportTypeDomain ', SC.get( this ) );
    }

    static factory () {
        return new SnProcReportTypeDomain();
    }
}

export default SnProcReportTypeDomain;