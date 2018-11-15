// LINT_TAG C0ECA19BC5585981687509B9FE7B47AAF4AB60BD1859CB5FEA0D99740AEBAC74
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetStatusDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.assetstatusGridData = [];
    }

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'AssetStatusDomain ', AP.get( this ) );
    }   

    static factory () {
        return new AssetStatusDomain();
    }
}

export default AssetStatusDomain;