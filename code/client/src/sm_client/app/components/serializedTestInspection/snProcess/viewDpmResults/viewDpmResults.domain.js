// LINT_TAG B132B341BF135426090AAC9D9C7B038864AE295CDD9D2AF5D8607764027E70EA
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class viewDpmResultsDomain{
    constructor(){
        AP.set( this, {} );
        this.newQueryExecuted = false;
        this.dataChanged = false;
        this.queryObject = {};
        this.mapSource = [];  
        this.viewDpmResultsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentViewDpmResultsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }
    
    clear () {
        this.mapSource = [];  
        this.viewDpmResultsGridData = [];
        this.selectedListRow = null;
        this.originalRecord = null;
        this.currentViewDpmResultsRecordIndex = 0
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
        $log.info( 'viewDpmResultsDomain ', AP.get( this ) );
    }

    static factory() {
        return new viewDpmResultsDomain();
    }
}

export default viewDpmResultsDomain;
