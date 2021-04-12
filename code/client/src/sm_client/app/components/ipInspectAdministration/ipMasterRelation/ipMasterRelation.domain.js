// LINT_TAG 8676ADC09107E4E4F6B99064E85E0F0BDE959736E6CBF738255615F95DEE084A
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
        this.queryObject = {};
        this.mapSource = [];
        this.ipMasterRelGridData = [];
        this.selectedIpMasterRec = null;
        this.originalRecord = null;
        this.currentRiMasterRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.ipSetup = null;

        this.partNumberDisabled = true;
        this.partFamilyDisabled = true;
        this.partInformationList = [];
        this.ipPwAdmin = {};
    }

    clear () {
        this.mapSource = [];
        this.ipMasterRelGridData = [];
        this.selectedIpMasterRec = null;
        this.originalRecord = null;
        this.currentRiMasterRelRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.partInformationList = [];
    }

    headerFlagsReset() {
        this.partNumberDisabled = false;
        this.operationCodeDisabled = false;
    }

    getSelectedListRow() {
        return this.selectedIpMasterRec;
    }

    setSelectedListRow(selectedIpMasterRec) {
        this.originalRecord = angular.copy(selectedIpMasterRec);
        this.selectedIpMasterRec = selectedIpMasterRec;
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
