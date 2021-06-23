// LINT_TAG BC0E6425FEF995B9E449758F16D3D508F424E8C927FD60612212000F7BDD3F9E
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
        this.allAttachmentBarSettings = [];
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
        this.allAttachmentBarSettings = [];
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