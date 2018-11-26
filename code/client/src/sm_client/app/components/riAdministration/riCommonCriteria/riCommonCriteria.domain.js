// LINT_TAG A9AC7BAE87C85A72F7945F85860F366F7EDA2B97F6124932459A557B90727047
'use strict';
import $log from 'hlog';

const SC = new WeakMap();
class RiCommonCriteriaDomain {
    constructor () {
        SC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.mapSource = [];  
        this.criteriaGridData = []
        this.selectedListRow = null
        this.currentCritRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
        this.headerDisable = false

        this.modifiedCritRecord = null

        this.ipSetup = null

        this.headerData = {}
        this.isFromSfeWorkIns = false

        this.queryObject = {}
    }

    clear () {
        this.mapSource = [];  
        this.criteriaGridData = []
        this.selectedListRow = null
        this.currentCritRecordIndex = 0
        this.currentRecordIndex = 0
        this.currentGridResults = []
    }

    getSelectedListRow(){
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow){
        this.selectedListRow = selectedListRow
    }

    getCurrentGridResults(){
        return this.currentGridResults;
    }

    setCurrentGridResults(data){
        this.currentGridResults = data
    }

    dumpToLog () {
        $log.info( 'riCommonCriteriaDomain ', SC.get( this ) );
    }

    static factory () {
        return new RiCommonCriteriaDomain();
    }
}

export default RiCommonCriteriaDomain;