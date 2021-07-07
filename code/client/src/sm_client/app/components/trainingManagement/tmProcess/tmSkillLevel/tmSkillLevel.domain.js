// LINT_TAG 94DE41FA9406C70898CE62DE4BF9E9218794615D40DC0A4D67DE1E45245A8609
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
        this.skillLevelHistoryList = [];
        this.applicableProcList = [];
        this.preqSkillsReqList = [];
        this.courseTempList = [];
        this.gridSettings = {};
        this.allAttachmentBarSettings = [];
    }

    clear () {
        this.mapSource = [];
        this.tmSkillLevelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentTmSkillLevelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.gridSettings = {};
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
        $log.info( 'tmSkillLevelDomain ', SC.get( this ) );
    }

    static factory () {
        return new TmSkillLevelDomain();
    }
}

export default TmSkillLevelDomain;