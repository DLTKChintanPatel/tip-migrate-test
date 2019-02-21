// LINT_TAG 3F2582AF01283AFDF953F932A4FC789113CE0DF47D712E74571CB23C4459A53D
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class MassDocReassignmentDomain {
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
        this.massDocReassignmentGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentMassDocReassignmentRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }

    clear () {
        this.mapSource = [];  
        this.massDocReassignmentGridData = []
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentMassDocReassignmentRecordIndex = 0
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
        $log.info( 'massDocReassignmentDomain ', SC.get( this ) );
    }

    static factory () {
        return new MassDocReassignmentDomain();
    }
}

export default MassDocReassignmentDomain;