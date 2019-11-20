// LINT_TAG 87C406D3424FC0607A31A416E80D51C58EF026420ABB30036A4276C708707136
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