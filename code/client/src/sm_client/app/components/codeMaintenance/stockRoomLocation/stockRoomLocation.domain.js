// LINT_TAG 1275A94185330D6A1A6C8697B0DD99A058D0B97881F190D6179AF42FEFF86A6E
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
    }

    dumpToLog () {
        $log.info( 'StockRoomLocationDomain ', AP.get( this ) );
    }

    static factory () {
        return new StockRoomLocationDomain();
    }
}

export default StockRoomLocationDomain;