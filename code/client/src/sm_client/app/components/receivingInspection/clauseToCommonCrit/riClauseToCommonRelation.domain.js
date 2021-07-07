// LINT_TAG 8E399318524B649D9C44E91A32ACD0977FBC6E6BEB244E5145306C626EF156CF
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ClauseToCommonRelationDomain {
    constructor () {
        this.clear();
        this.mapSource = [];
        this.memoMap = new Map();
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