// LINT_TAG 95387C5F534CD8524FEC2B6A23C79CAB2FFD46D5249981D434E348E71436F549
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
        this.riSetup = null;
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