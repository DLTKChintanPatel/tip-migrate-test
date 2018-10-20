// LINT_TAG 6AB285261F56325DC7CC28A89630372481B701984F37A9F4EEF47A59E702BE02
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
