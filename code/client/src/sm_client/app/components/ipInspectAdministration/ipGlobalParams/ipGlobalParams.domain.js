// LINT_TAG 584E66A7CA31DFA15A21FC26AEAB6BCC8382AC6C402C854556168CE0543C5AC0
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpGlobalParamsDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.recordModified = false;

        this.mapSource = [];  
        this.globalParamsGridData = []
        this.selectedListRow = null
        this.originalRecord = null;
        this.currentIpGlobalParamsRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []

        this.modifiedCritRecord = null

        this.riSetup = null

        this.headerData = {}

        this.queryObject = {}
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