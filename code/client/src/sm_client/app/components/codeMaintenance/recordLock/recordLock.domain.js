// LINT_TAG A8695815A2EE48FA98E4FFC8B23509513E7E2D1FCAA9A95D8B138E879C5A65A8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RecordLockDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {
            recordLocked: true,
            includeChild: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
    }

    dumpToLog () {
        $log.info( 'recordLockDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RecordLockDomain();
    }
}

export default RecordLockDomain;