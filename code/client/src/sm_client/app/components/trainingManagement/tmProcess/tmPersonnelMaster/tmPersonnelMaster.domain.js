// LINT_TAG 9E169123E7F432C6976E4C6BC0DB7A44F3AF75607FC76C27CA2F26F88526DA87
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
