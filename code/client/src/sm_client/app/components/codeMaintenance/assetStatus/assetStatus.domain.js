// LINT_TAG 310FB9D2AF714F02D609A4A9FBCE6CA9AC3440AEACF803DFAEF67C613A629396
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