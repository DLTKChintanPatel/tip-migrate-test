// LINT_TAG A6DAFCA11FE8E36A61788D3FF3776E3CF678E02B3C372E9FEFB617FF2F99862E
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