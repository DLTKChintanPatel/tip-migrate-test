// LINT_TAG C3032BBA4B4E9A5828C1FEF1062EF80950076F75535C0F275FECF730661713A7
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
