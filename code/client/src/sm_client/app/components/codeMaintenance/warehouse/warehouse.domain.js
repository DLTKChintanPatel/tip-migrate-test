// LINT_TAG 106E782669D36BA9E0266067C5BA16ED88807180B5CDD56A1D4B7DAEBB1AFDF2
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
        this.queryData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
        this.currentWarehouseGridResults = [];
        this.currentRecordIndex = 0;
        this.warehousePartNumberData = [];
        this.unchangedWarehouseData = [];
        this.currentSelectedPartRelation = {};
        this.currentWarehouseRelationGridResults = [];
        this.currentPartRelationRecordIndex = 0;
        this.firstLoad = false;
    }

    dumpToLog () {
        $log.info( 'warehouseDomain ', AP.get( this ) );
    }   

    static factory () {
        return new WarehouseDomain();
    }
}

export default WarehouseDomain;