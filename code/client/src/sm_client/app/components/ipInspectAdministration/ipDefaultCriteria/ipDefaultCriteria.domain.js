// LINT_TAG D35B229BBCE0E90B50EE3CA4D9AAF6B1EEABFFFBBFA131EB78C4B7508B50A60F
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpDefaultCriteriaDomain {
    constructor() {
        SC.set(this, {});
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerDisable = false;

        this.modifiedCritRecord = null;

        this.ipSetup = null;

        this.headerData = {};
        this.isFromSfeWorkIns = false;

        this.queryObject = {};
        this.allAttachmentBarSettings = [];
    }

    clear() {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    dumpToLog() {
        $log.info('ipDefaultCriteriaDomain ', SC.get(this));
    }

    static factory() {
        return new IpDefaultCriteriaDomain();
    }
}

export default IpDefaultCriteriaDomain;