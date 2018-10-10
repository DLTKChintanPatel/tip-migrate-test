// LINT_TAG 5AD0CE617E22050088349319E1D968FF6063407DE694976C1FF267B60B45EEC7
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
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordLockGridResults = [];
    }

    dumpToLog () {
        $log.info( 'recordLockDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RecordLockDomain();
    }
}

export default RecordLockDomain;
