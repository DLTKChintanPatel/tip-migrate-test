// LINT_TAG 37F04F1ADECBFE353B17BC22925196B8F79182B916218E30D3BD2349C66F8DD9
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
