// LINT_TAG A963B317A1A0DFE77F00A45E3286E143EEA2719EE58DD8A45DCB956FE35EBCB7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PreventionControlDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.activeQuery = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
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
        $log.info( 'preventionControlDomain ', AP.get( this ) );
    }

    static factory () {
        return new PreventionControlDomain();
    }
}

export default PreventionControlDomain;