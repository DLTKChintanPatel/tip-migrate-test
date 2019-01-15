// LINT_TAG 1513B612FEFD1A4A820F347C63AF29718BD7BD8C3394E9F50935EAD239F72A9B
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class IpTypeParamsDomain {
    constructor () {
        SC.set( this, {} );

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showIpTypeHistory = false;
        this.queryObject = {};
        this.mapSource = [];  
        this.riMasterRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentRiMasterRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.riSetup = null;

        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
        // this.criteriaStatusList = [];
    }

    clear () {
        this.mapSource = [];  
        this.riMasterRelGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentRiMasterRelRecordIndex = 0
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
        $log.info( 'ipTypeParamsDomain ', SC.get( this ) );
    }

    static factory () {
        return new IpTypeParamsDomain();
    }
}

export default IpTypeParamsDomain;