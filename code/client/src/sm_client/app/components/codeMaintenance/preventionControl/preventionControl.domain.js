// LINT_TAG F18D139B09B5689ABF596311485D5E8EB8B2053999193B47F03BDBEBFCE02EED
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
        this.queryData.usingChildren = false;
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