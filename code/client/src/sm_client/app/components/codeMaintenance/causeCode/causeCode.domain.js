// LINT_TAG 9EC8FE052C10C353EAE5FF61BDBCB29376FC225AE8B35BB1E50C8A428F77D4AE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CauseCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'causeCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CauseCodeDomain();
    }
}

export default CauseCodeDomain;