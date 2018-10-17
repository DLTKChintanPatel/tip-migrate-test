// LINT_TAG 317A361BF60EC8E0AAF543F0F9118AF538E77B5594262FD73A268C0CCA5FEDC9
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