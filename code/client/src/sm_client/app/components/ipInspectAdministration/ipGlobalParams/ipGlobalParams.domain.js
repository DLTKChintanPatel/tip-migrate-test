// LINT_TAG 5F1E508D3ED0FB1962CCD7E743D8B8A6986693CCD4DEBCD3ED6BAA1C62D3BF31
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpGlobalParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.isDefaultListsLoaded = false;
        this.isAqlListDataLoaded = false;
        this.screenEditable = false;

        this.mapSource = [];
        this.globalParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpGlobalParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
    }

    clear () {
        this.mapSource = [];
        this.globalParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpGlobalParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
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
        $log.info( 'ipGlobalParamsDomain ', SC.get( this ) );
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.selectedListRow || !this.screenEditable || this.accessType != 'E') {
            isEditable = false;
        }
        return isEditable;
    }

    static factory () {
        return new IpGlobalParamsDomain();
    }
}

export default IpGlobalParamsDomain;