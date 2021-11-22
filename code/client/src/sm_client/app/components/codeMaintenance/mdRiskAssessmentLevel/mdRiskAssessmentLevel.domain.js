// LINT_TAG B778748BAB71262C47EABEC7AD96CB3AA152B414601EA53179982CE03A00E844
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MDRiskAssessmentLevelDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.queryData.usingChildren = false;
        this.active = true;
        this.approvalGroupGridData = [];
        this.queryDataRow = {};
        this.saveCaCategoryDataGridData = [];
        this.activeQuery = true;
        this.mdRiskAssessmentLevelGridData = [];
    }

    clearQueryData() {
        this.queryData = {};
        this.queryData.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riskAssessmentLevelDomain ', AP.get( this ) );
    }

    static factory () {
        return new MDRiskAssessmentLevelDomain();
    }
}

export default MDRiskAssessmentLevelDomain;
