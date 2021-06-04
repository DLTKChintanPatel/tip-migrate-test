// LINT_TAG F921C8045DAD2656D782D005BE27E423B413CEE57373A1B350358579957167C7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StockRoomDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = null;
        this.gridSettings = {};
        this.routingListGridData = [];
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
        this.active = true;
    }

    dumpToLog () {
        $log.info( 'StockRoomDomain ', AP.get( this ) );
    }

    static factory () {
        return new StockRoomDomain();
    }
}

export default StockRoomDomain;