// LINT_TAG 6B9FC8E604C8B3BE8982463431AEBD3F6EB56E1776B113A1E10603404A27C9B7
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