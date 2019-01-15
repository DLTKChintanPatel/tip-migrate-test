// LINT_TAG 3AB31A9DDEF97F3C2F7B962B720A2AA63217DF8DE2C8DA0E40C5F66041F73089
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ClauseToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riClauseToCommonRelationDomain', AP.get( this ) );
    }

    setClauseList(data){
        this.clauseList = data;
    }

    getClauseList(){
        return this.clauseList
    }

    setCurrentClauseCodeData(data){
        this.currentRecordIndex = this.clauseListForUI.findIndex(clause => clause.commRefNum === data.commRefNum);
        this.currentClauseCodeData = data
    }

    getCurrentClauseCodeData(){
        return this.currentClauseCodeData
    }

    getClauseListForUI(){
        return this.clauseListForUI
    }

    setClauseListForUI(data){
        this.clauseListForUI = data
    }
    
    clearClauseToCommCritDomain(){
        this.clauseList = []
        this.currentClauseCodeData ={};
        this.currentClauseRecordIndex = 0
        this.clauseListForUI =[]
        this.clauseGridState = {}
    }

    static factory () {
        return new ClauseToCommonRelationDomain();
    }
}

export default ClauseToCommonRelationDomain;