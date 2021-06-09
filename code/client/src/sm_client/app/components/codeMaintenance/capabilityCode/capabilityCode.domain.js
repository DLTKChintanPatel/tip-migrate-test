// LINT_TAG A6F97883AEBEB45BEB1941DB8E46BB9C0B591F6ABCCA06342320350399A1E606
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