// LINT_TAG 1BF0C14516B8E31F123A7B7306A11391CE5446C6F04754D7D800416674F804A0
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