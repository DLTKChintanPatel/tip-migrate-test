// LINT_TAG 2420D583E109F1BFE145F4071C159E91550E5E4AEE43D893DB416AC48FD10941
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CACategoryDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.approvalGroupGridData = [];
        this.queryDataRow = {};
        this.saveCaCategoryDataGridData = [];
    }
    

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'caCategoryDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CACategoryDomain();
    }
}

export default CACategoryDomain;