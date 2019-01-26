// LINT_TAG DB504DBD3BF6F0E4F225F220B231CD4E51311980E9EEFBC156749E2084F417A8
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
        this.currentRecordIndex = this.clauseListForUI.findIndex(clause => clause.clauseCode === data.clauseDesc);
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