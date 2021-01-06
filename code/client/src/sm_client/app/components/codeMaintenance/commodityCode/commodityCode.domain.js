// LINT_TAG C896FF61CE6E1E765F0DE3C3B937C0965E9F35F1D859D6A8EDCBD2DDE537475
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CommodityCodeDomain {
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
