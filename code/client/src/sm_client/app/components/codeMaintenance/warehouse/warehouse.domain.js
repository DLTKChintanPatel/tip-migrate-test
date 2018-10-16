// LINT_TAG 1C5CB7EA74A38A192D2DDBC6AFE3423D6B91F6D58EECCC32729E22407AB3064E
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
        this.partNumberFilter = "";
    }

    dumpToLog () {
        $log.info( 'warehouseDomain ', AP.get( this ) );
    }   

    static factory () {
        return new WarehouseDomain();
    }
}

export default WarehouseDomain;