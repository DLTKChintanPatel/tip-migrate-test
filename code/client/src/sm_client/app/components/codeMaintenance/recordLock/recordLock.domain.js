// LINT_TAG 31A26A2D840622B7DF1259603911B0DE721B0BA7D7552A2F2114D0A64AE1661F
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