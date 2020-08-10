// LINT_TAG 75DBC6C2AD7588DD6A30838C6632DB244E021806C2025C6E7251272F8F2446FF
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

        this.partNumberDisabled = true;
        this.supplierSiteCodeDisabled = true;
        this.partFamilyDisabled = true;
        this.manufacturerDisabled = true;
        // this.criteriaStatusList = [];
        this.partInformationList = [];
    }

    clear () {
        this.mapSource = [];
        this.riMasterRelGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentRiMasterRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.partInformationList = [];
    }

    headerFlagsReset() {
        this.partNumberDisabled = false;
        this.supplierSiteCodeDisabled = false;
        this.partFamilyDisabled = false;
        this.manufacturerDisabled = false;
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
        $log.info( 'ipTypeParamsDomain ', SC.get( this ) );
    }

    static factory () {
        return new IpTypeParamsDomain();
    }
}

export default IpTypeParamsDomain;