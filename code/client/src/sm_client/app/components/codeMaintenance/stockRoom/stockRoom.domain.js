// LINT_TAG A311DAA6617ED9BCC23AD79A9A6233955DAF222B9F4730FF34EACC12D798776E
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