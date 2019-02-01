// LINT_TAG 6A48D50401D0A75F3A6AF26E125E912498EAEC3D2133A42DB5E392597B9119CD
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
        this.tmPersonnelToSkillRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.tmPwadmin = null;
    }

    clear () {
        this.mapSource = [];  
        this.tmPersonnelToSkillRelGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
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