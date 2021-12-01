// LINT_TAG 29D250A1D42B218201E777C06D95BB57DC7C714832767461DB2FC9A50D876296
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class tmPersonnelMasterDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.lastQuery = null;
        this.currentGridResults = [];
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.gridSettings = {};
    }

    createRecord() {
        //this.recordEdited = true;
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

    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'tmPersonnelMasterDomain ', AP.get( this ) );
    }

    static factory () {
        return new tmPersonnelMasterDomain();
    }
}

export default tmPersonnelMasterDomain;
