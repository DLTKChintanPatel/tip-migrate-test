// LINT_TAG E4E4EC5E21982B378C076DA13E365F2727D9B74921C67A23ABAA887D813F9D4D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CapabilityCodeDomain {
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
        this.mapSourceGridData = [];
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
        $log.info( 'capabilityCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CapabilityCodeDomain();
    }
}

export default CapabilityCodeDomain;