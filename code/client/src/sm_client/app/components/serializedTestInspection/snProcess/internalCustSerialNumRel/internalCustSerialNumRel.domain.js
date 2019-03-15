// LINT_TAG 3C5E848927208B3CA33A3504907903957508271D7519AF4FCE54031EE77C906F
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class InternalCustSerialNumRelDomain {
    constructor () {
        SC.set( this, {} );

        this.createNewDisable = false;
        this.deleteDisable = false;
        // this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showIpTypeHistory = false;
        this.queryObject = {};
        this.mapSource = [];  
        this.internalCustSerialNumRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentInternalCustSerialNumRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.skillLevelHistoryList = []
        this.snPwadmin = null;
    }

    clear () {
        this.mapSource = [];  
        this.internalCustSerialNumRelGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentInternalCustSerialNumRelRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
    }

    headerFlagsReset(){
        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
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
        $log.info( 'internalCustSerialNumRelDomain ', SC.get( this ) );
    }

    static factory () {
        return new InternalCustSerialNumRelDomain();
    }
}

export default InternalCustSerialNumRelDomain;