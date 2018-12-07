// LINT_TAG DDB08F1DDDB1B20E4666A3790ADDEA944375A635F1F53BF9BFA1DC0772E42095
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpGlobalParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.defaultListsLoaded = false;

        this.mapSource = [];  
        this.globalParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpGlobalParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }

    clear () {
        this.mapSource = [];  
        this.globalParamsGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpGlobalParamsRecordIndex = 0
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
        $log.info( 'ipGlobalParamsDomain ', SC.get( this ) );
    }

    setScreenAccess(){
        let isEditable = true;
        if(!this.selectedListRow || this.selectedListRow.isActive != 'T' || this.accessType != 'E'){
            isEditable = false;
        }
        return isEditable;
    }

    static factory () {
        return new IpGlobalParamsDomain();
    }
}

export default IpGlobalParamsDomain;