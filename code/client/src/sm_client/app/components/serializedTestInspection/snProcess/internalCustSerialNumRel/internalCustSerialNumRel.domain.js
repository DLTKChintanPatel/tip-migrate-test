// LINT_TAG 44FB335680F38CDE1DDFD2B6D1503FE5D1F52CB61009051C2130D895ACD92F0A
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
        this.allAttachmentBarSettings = [];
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
        $log.info( 'internalCustSerialNumRelDomain ', SC.get( this ) );
    }

    static factory () {
        return new InternalCustSerialNumRelDomain();
    }
}

export default InternalCustSerialNumRelDomain;