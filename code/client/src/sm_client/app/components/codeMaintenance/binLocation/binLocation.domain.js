// LINT_TAG 1A9DF68D7E12010C06ED3BF562F830CED3863060934E9697A9E1EF7EDCAF9975
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class BinLocationDomain {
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