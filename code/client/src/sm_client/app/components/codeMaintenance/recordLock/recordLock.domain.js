// LINT_TAG 65595718115A1C1F06A76AA255BA6C568C84C591AFF4FCBD44E3685ECBCBDFD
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