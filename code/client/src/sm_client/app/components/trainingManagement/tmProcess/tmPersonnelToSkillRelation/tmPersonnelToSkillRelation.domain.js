// LINT_TAG 752D14BE352F6BCCD997053A56F0E47B44A0790383F30B8CF4737BA6F9E8B077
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
        this.allAttachmentBarSettings = [];
        this.gridSettings = {};
    }

    clear () {
        this.mapSource = [];
        this.tmPersonnelToSkillRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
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
        $log.info( 'tmPersonalToSkillRelationDomain ', SC.get( this ) );
    }

    static factory () {
        return new TmPersonalToSkillRelationDomain();
    }
}

export default TmPersonalToSkillRelationDomain;