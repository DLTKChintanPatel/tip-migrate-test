// LINT_TAG 19E5865C408D491F07C405DF0EB8AB22805343ED6EB7AF5F4C26394B3F02D11E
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
    }

    clear () {
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0;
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