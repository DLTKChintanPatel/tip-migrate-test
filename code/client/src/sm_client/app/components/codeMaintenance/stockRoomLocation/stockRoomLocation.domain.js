// LINT_TAG 690C154CA7E10BC041C288EC2FE7DE0D07B93C0BB3E035051F194BD239348DFE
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
        this.usingChildren = false;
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