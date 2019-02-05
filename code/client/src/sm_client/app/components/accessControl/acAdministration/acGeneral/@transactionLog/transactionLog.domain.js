// LINT_TAG 1151D2F6E8648F81FAF7AEA5D2D5D7C76A32DC196D53C5F5BB6F6EDEDD450D70
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TransactionLogDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentKeywordGridResults = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'TransactionLogDomain ', AP.get( this ) );
    }

    static factory () {
        return new TransactionLogDomain();
    }
}

export default TransactionLogDomain;
