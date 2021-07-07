// LINT_TAG 9330F4091B68799641EFE6881934AF7DA6D27C920887778CBB68138F4F188CE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmSetupDomain {
    constructor () {
        AP.set( this, {} );
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showSnHistory = false;

        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0;
        this.recordNotEditing = true;
        this.firstLoad = true;
        this.allAttachmentBarSettings = [];
    }

    clear () {
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0;
        this.allAttachmentBarSettings = [];
    }

    getSelectedListRow() {
        return this.currentSelectedRecord;
    }

    setSelectedListRow(currentSelectedRecord) {
        this.originalRecord = angular.copy(currentSelectedRecord);
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    dumpToLog () {
        $log.info( 'ipTypeParamsDomain ', SC.get( this ) );
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.currentSelectedRecord || this.accessType != 'E' || this.recordNotEditing) {
            isEditable = false;
        }
        return isEditable;
    }

    static factory () {
        return new TmSetupDomain();
    }
}

export default TmSetupDomain;