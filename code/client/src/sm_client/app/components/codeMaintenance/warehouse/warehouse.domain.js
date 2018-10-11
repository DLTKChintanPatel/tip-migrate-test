// LINT_TAG 15C5B71F4741E7DB05CA3FC3656B86E830B7320DD75F6791D223F4CA2058B770
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class WarehouseDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
    }

    dumpToLog () {
        $log.info( 'warehouseDomain ', AP.get( this ) );
    }   

    static factory () {
        return new WarehouseDomain();
    }
}

export default WarehouseDomain;