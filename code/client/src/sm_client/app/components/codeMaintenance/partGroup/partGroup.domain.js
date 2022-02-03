// LINT_TAG 546107E748EB972C1EAA0ABAE25F8E34B5925E78BF61D3CECBCB1B43D5038D49
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.queryData.usingChildren = false;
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
        $log.info( 'PartGroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new PartGroupDomain();
    }
}

export default PartGroupDomain;
