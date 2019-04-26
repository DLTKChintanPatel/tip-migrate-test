// LINT_TAG 27AB5A3C9E441715245DFDA774FE40AE78397F82C277D16BCBBC98FCF736723D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmSetupDomain {
    constructor () {
        AP.set( this, {} );
        this.saveDataDisable = true;
        this.dataChanged = false;
        // this.isDefaultListsLoaded = false;
        // this.isAqlListDataLoaded = false
        // this.showSnHistory = false;

        this.mapSource = [];  
        this.tmParamsGridData = [];
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0;
        this.recordNotEditing = true;
    }

    clear () {
        this.mapSource = [];  
        this.tmParamsGridData = []
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.currentRecordIndex = 0
    }

    getSelectedListRow(){
        return this.currentSelectedRecord;
    }

    setSelectedListRow(currentSelectedRecord){
        this.originalRecord = angular.copy(currentSelectedRecord);
        this.currentSelectedRecord = currentSelectedRecord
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
        if(!this.currentSelectedRecord || this.accessType != 'E' || this.recordNotEditing){
            isEditable = false;
        }
        return isEditable;
    }
 

    static factory () {
        return new TmSetupDomain();
    }
}

export default TmSetupDomain;