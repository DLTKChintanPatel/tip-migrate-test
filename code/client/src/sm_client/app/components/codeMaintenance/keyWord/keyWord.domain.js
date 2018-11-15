// LINT_TAG 2311AF705089EF7430EABF54212C7BC5FB7885A64A6C0B38EFCAE68A556EEC01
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