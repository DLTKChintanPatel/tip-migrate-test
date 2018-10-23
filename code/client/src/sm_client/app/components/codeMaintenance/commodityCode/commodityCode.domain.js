// LINT_TAG 4EF5759CCDF3AD2506C061A4596E31F97B9E3C9011451AA7E70780024A74FA3A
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
