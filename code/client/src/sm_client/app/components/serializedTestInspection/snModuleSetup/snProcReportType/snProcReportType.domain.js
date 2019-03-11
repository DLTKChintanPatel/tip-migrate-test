// LINT_TAG 265AA3E3147776555F5A5EA7E7490443201A7A6FD623C5E8DFB8CEE3E2D5D72E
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
        this.mapSource = [];  
        this.snProcReportTypeGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentSnProcReportTypeRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = []
    }

    clear () {
        this.mapSource = [];  
        this.snProcReportTypeGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentSnProcReportTypeRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
    }

    headerFlagsReset(){
        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
    }

    getSelectedListRow(){
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow){
        this.originalRecord = angular.copy(selectedListRow);
        this.selectedListRow = selectedListRow
    }

    getCurrentGridResults(){
        return this.currentGridResults;
    }

    setCurrentGridResults(data){
        this.currentGridResults = data
    }

    dumpToLog () {
        $log.info( 'tmSkillLevelDomain ', SC.get( this ) );
    }

    static factory () {
        return new SnProcReportTypeDomain();
    }
}

export default SnProcReportTypeDomain;