// LINT_TAG 66B28A289BFAFC3C019986EBB7D48EA303626D6A8ABEE7D5AB6A854A74711E8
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
        this.criteriaGridData = []
        this.selectedListRow = null
        this.currentCritRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
        this.headerDisable = false

        this.modifiedCritRecord = null

        this.ipSetup = null

        this.headerData = {}
        this.isFromSfeWorkIns = false

        this.queryObject = {}
    }

    clear() {
        this.mapSource = [];
        this.criteriaGridData = []
        this.selectedListRow = null
        this.currentCritRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data
    }

    dumpToLog() {
        $log.info('ipDefaultCriteriaDomain ', SC.get(this));
    }

    static factory() {
        return new IpDefaultCriteriaDomain();
    }
}

export default IpDefaultCriteriaDomain;