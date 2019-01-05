// LINT_TAG C88755C0BE96EF00EB6D8140849D764E6C1F738FDBD0DD0275A09088F884FC6A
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