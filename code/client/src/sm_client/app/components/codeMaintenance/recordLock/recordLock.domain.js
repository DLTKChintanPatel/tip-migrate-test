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
            "recordLocked": true,
            "includeChild": false
        };
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordLockGridResults = [];
        this.moduleList = [ "AC", "AM", "CA", "CH", "DM", "GT", "IP", "MD", "NC", "RI", "SFE", "SN", "SPC", "SR", "TCM", "TM", "" ];
    }

    dumpToLog () {
        $log.info( 'recordLockDomain ', AP.get( this ) );
    }

    static factory () {
        return new RecordLockDomain();
    }
}

export default RecordLockDomain;
