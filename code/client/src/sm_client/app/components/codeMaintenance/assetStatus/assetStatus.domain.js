// LINT_TAG 6B8BAE10BBC421039191583D86E3FCF4646309C125A96EADDD37AE2211154B8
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