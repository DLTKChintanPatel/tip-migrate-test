// LINT_TAG F72F02CB2514A159D9B3F79762E055C3D828BD2A6CFF15103E0984454CD2E34D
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