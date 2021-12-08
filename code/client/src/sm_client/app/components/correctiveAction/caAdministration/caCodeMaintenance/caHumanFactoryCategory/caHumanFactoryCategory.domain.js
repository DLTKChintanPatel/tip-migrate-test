// LINT_TAG 4902A99609B343616C81C58BA05F9FF63EEF6CDECC26A60407467D64196D501D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CAHumanFactoryCategoryDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.approvalGroupGridData = [];
        this.queryDataRow = {};
        this.saveCaCategoryDataGridData = [];
        this.caHumanFactoryCategoryGridData = [];
        this.queryData.usingChildren = false;
    }

    clearQueryData() {
        this.queryData = {};
        this.queryData.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'caHumanFactoryCategoryDomain ', AP.get( this ) );
    }

    static factory () {
        return new CAHumanFactoryCategoryDomain();
    }
}

export default CAHumanFactoryCategoryDomain;