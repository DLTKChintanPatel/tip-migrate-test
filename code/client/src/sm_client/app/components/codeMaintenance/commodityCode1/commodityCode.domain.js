// LINT_TAG AD6993AB61E58D2B52F003536243C2F45A51F7EF7623A6742F8051FEE774447E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CommodityCodeDomain {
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

    relationIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'CommodityCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CommodityCodeDomain();
    }
}

export default CommodityCodeDomain;
