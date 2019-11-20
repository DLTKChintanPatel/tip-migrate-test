// LINT_TAG 9195F1BBC13DE697144C199D3687987462897B7F22AD1DC3FA4CB320D0D7D387
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StockRoomLocationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.viewOnly = true;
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
        $log.info( 'StockRoomLocationDomain ', AP.get( this ) );
    }

    static factory () {
        return new StockRoomLocationDomain();
    }
}

export default StockRoomLocationDomain;