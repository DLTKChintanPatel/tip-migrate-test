// LINT_TAG C26D42B331CE031F3083C4C0F9077714D4E98172E6DD8E7492E458647EA85DB3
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