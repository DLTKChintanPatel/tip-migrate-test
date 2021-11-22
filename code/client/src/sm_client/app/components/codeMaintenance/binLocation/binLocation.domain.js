// LINT_TAG 42DF77564F3B3141A44C00371C815E717BC8B40251AE64BBD4857459136B1FD5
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