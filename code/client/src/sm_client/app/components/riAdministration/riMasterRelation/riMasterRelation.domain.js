// LINT_TAG 1513B612FEFD1A4A820F347C63AF29718BD7BD8C3394E9F50935EAD239F72A9B
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpTypeParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showIpTypeHistory = false;

        this.mapSource = [];  
        this.ipTypeParamsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentIpTypeParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        // this.criteriaStatusList = [];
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

    static factory () {
        return new IpTypeParamsDomain();
    }
}

export default IpTypeParamsDomain;