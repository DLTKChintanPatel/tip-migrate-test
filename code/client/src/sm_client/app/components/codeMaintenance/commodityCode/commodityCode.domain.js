// LINT_TAG 449D51E2E70C27DE69E66D841297AE2A8F421C0340B646B05BF8164462180957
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

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(){
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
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
