// LINT_TAG AED46D83A0B7F5CF8486E26FF00AA53A1ED4FBBB245985F5966B7A7398EEC91A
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