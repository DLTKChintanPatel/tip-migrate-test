// LINT_TAG ED0294294DF10460FEAB65417DC3362D78BF938DB9ADA6B2E4A1ED3DF37EB75C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class BinLocationDomain {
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
        $log.info( 'binLocationDomain ', AP.get( this ) );
    }

    static factory () {
        return new BinLocationDomain();
    }
}

export default BinLocationDomain;