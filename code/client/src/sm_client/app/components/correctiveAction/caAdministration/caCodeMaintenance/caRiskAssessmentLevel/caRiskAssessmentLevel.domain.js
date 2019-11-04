// LINT_TAG 9B66AC0CF4D1CC25698D1DEEA5BC4DFABAA35D90B7F33BDD393741CE65D570FB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CARiskAssessmentLevelDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.approvalGroupGridData = [];
        this.queryDataRow = {};
        this.saveCaCategoryDataGridData = [];
        this.activeQuery = true;
        this.caRiskAssessmentLevelGridData = [];
    }


    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riskAssessmentLevelDomain ', AP.get( this ) );
    }

    static factory () {
        return new CARiskAssessmentLevelDomain();
    }
}

export default CARiskAssessmentLevelDomain;
