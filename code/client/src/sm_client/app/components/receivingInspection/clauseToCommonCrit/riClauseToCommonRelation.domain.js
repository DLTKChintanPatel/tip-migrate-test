// LINT_TAG 95D25471EEFAF09E8228E0D96FBA51CEA96BEC5E74B655746C58B21C3BFB02D8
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