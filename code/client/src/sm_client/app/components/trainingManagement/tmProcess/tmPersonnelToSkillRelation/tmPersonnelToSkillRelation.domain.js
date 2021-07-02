// LINT_TAG CF61E850E58916004695075F0F899DBD8970A3899EB629F14E4879DF862C17FE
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
    }

    clear () {
        this.mapSource = [];
        this.tmPersonnelToSkillRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmPersonalToSkillRelationRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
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