// LINT_TAG 31F0E79BACB676F3486C00A07E6CD57031956DFA3FE52FB8CFF86EA24EF2A281
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class TmSkillLevelDomain {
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
        this.tmSkillLevelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmSkillLevelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = []
    }

    clear () {
        this.mapSource = [];  
        this.tmSkillLevelGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmSkillLevelRecordIndex = 0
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
        return new TmSkillLevelDomain();
    }
}

export default TmSkillLevelDomain;