// LINT_TAG 5B68F47E7EA8C10BE7326D0AAAB842298C0E8E2F414990E60A12E7B4FC2CBBF2
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class InternalCustSerialNumRelDomain {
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
        this.internalCustSerialNumRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentInternalCustSerialNumRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = [];
        this.snPwadmin = null;
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.internalCustSerialNumRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentInternalCustSerialNumRelRecordIndex = 0;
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
        $log.info( 'internalCustSerialNumRelDomain ', SC.get( this ) );
    }

    static factory () {
        return new InternalCustSerialNumRelDomain();
    }
}

export default InternalCustSerialNumRelDomain;