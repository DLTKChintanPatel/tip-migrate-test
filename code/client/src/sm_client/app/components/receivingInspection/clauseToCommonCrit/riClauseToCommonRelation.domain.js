// LINT_TAG 5AE616C9AD64079C720DDA43BDF52564570A57794E8F2BC9BF8457363A6BF910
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