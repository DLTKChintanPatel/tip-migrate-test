// LINT_TAG 40493D1EA66932582A667A8ADB0535706AD295E76C64149FC8347759C0DA671A
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class GageRRAnalysisDomain {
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
        this.gageRRAnalysisGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentGageRRAnalysisRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }

    clear () {  
        this.gageRRAnalysisGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentGageRRAnalysisRecordIndex = 0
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
        $log.info( 'gageRRAnalysisDomain ', SC.get( this ) );
    }

    static factory () {
        return new GageRRAnalysisDomain();
    }
}

export default GageRRAnalysisDomain;