// LINT_TAG F214AC4D39696B0E9AF6B39AA819E80CECD6673E9CF0C8056B8CA620C95A7F4C
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class SerialNumAssignmentsDomain {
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
        this.serialNumAssignmentsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentSerialNumAssignmentsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = [];
        this.snPwadmin = null;
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.serialNumAssignmentsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentSerialNumAssignmentsRecordIndex = 0;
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
        $log.info( 'serialNumAssignmentsDomain ', SC.get( this ) );
    }

    static factory () {
        return new SerialNumAssignmentsDomain();
    }
}

export default SerialNumAssignmentsDomain;