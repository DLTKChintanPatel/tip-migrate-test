// LINT_TAG ABB91C5637A7CAE9575DF602242063E734D594144E6D8A0675BC88679FE97066
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class TmPersonalToSkillRelationDomain {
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
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.riSetup = null;
    }

    clear () {
        this.mapSource = [];  
        this.tmSkillLevelGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0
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
        $log.info( 'tmPersonalToSkillRelationDomain ', SC.get( this ) );
    }

    static factory () {
        return new TmPersonalToSkillRelationDomain();
    }
}

export default TmPersonalToSkillRelationDomain;