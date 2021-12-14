// LINT_TAG 827B4E3EFA3CFF68E2E4998E474E5B1FEF3A13D7728E6EDF3FCA39205788A8A3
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
        this.usingChildren = false;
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