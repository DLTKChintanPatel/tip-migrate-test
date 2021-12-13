// LINT_TAG C07B570919F81FA82A2793790CCF74073CED55338F8CAD9BC7533AE9555A0E6E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ClauseToCommonRelationDomain {
    constructor () {
        this.clear();
        this.mapSource = [];
        this.memoMap = new Map();
        this.domain.usingChildren = false;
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