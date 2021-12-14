// LINT_TAG 563C1DAD16E32E29E56902478FAA95FF803027F7C7AD47A399866CFF90D9EFF1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ClauseToCommonRelationDomain {
    constructor () {
        this.clear();
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {
            "active": true
        };
    }

    dumpToLog () {
        $log.info( 'riClauseToCommonRelationDomain', AP.get( this ) );
    }

    setClauseList(data) {
        this.clauseList = data;
    }

    getClauseList() {
        return this.clauseList;
    }

    setCurrentClauseCodeData(data) {
        this.currentRecordIndex = this.clauseListForUI.findIndex(clause => clause.clauseCode === data.clauseCode);
        this.currentClauseCodeData = data;
    }

    getCurrentClauseCodeData() {
        return this.currentClauseCodeData;
    }

    getClauseListForUI() {
        return this.clauseListForUI;
    }

    setClauseListForUI(data) {
        this.clauseListForUI = data;
    }

    clearClauseToCommCritDomain() {
        this.clauseList = [];
        this.currentClauseCodeData = {};
        this.currentClauseRecordIndex = 0;
        this.clauseListForUI = [];
        this.clauseGridState = {};
    }

    static factory () {
        return new ClauseToCommonRelationDomain();
    }
}

export default ClauseToCommonRelationDomain;