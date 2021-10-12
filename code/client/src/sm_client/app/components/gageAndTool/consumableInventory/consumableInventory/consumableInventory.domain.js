// LINT_TAG 72B803699D407D98EE7FA23441FFBD00A6C23A70139808C4AAF57EB972A4C72B
'use strict';

const AP = new WeakMap();

class ConsumableInventoryDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.queryData = {};
        this.gridSettings = {};
        this.active = true;
        this.recordEdited = false;
        this.gridDataResults = [];
        this.originalGridData = [];
        this.stockRoomLocationList = null;
        this.currentSelectedRecord = null;
    }

    static factory() {
        return new ConsumableInventoryDomain();
    }
}

export default ConsumableInventoryDomain;