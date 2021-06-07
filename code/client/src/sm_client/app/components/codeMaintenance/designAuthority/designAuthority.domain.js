// LINT_TAG 3D4446A8D8EA89FC22BD2BAB08834C6289A25AB92753B6347814A5A0DCE7FE99
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DesignAuthorityDomain {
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
        $log.info( 'DesignAuthorityDomain ', AP.get( this ) );
    }

    static factory () {
        return new DesignAuthorityDomain();
    }
}

export default DesignAuthorityDomain;