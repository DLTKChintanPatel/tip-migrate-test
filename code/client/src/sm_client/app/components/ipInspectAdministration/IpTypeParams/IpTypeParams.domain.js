// LINT_TAG CEF651D945A9DE3BF9142E6C395828AF8E4528892EEAD717467DD2219F9DD38A
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpTypeParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.isDefaultListsLoaded = false;
        this.isAqlListDataLoaded = false
        this.screenEditable = false;
        this.showIpTypeHistory = false;

        this.mapSource = [];  
        this.ipTypeParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpTypeParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }

    clear () {
        this.mapSource = [];  
        this.ipTypeParamsGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpTypeParamsRecordIndex = 0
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
        $log.info( 'ipTypeParamsDomain ', SC.get( this ) );
    }

    setScreenAccess(){
        let isEditable = true;
        if(!this.selectedListRow || this.accessType != 'E' || this.selectedListRow.rstatus != "A"){
            isEditable = false;
        }
        return isEditable;
    }

    static factory () {
        return new IpTypeParamsDomain();
    }
}

export default IpTypeParamsDomain;