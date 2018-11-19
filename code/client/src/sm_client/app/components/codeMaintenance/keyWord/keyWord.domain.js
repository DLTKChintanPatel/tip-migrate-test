// LINT_TAG 4F90D5B7CAB426D8173A34E78056856990C7023D4ABEC77B6185D5D8785CDF2C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class KeyWordDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.keyWordGridData = [];
    }

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'keyWordDomain ', AP.get( this ) );
    }   

    static factory () {
        return new KeyWordDomain();
    }
}

export default KeyWordDomain;