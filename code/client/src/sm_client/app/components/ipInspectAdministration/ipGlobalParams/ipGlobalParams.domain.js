// LINT_TAG F40ECB5F6870F62E31DDFC5DFD17CA55F3611948585CE80A40BF2E29E888C945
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

    static factory () {
        return new IpGlobalParamsDomain();
    }
}

export default IpGlobalParamsDomain;