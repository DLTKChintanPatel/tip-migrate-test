// LINT_TAG 786FF3E0A4249EBBA1BD768802F5765824611941A7C4F4F074EA6B8863DB7474
'use strict';

const AP = new WeakMap();

class ConsumableItemDomain {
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
        this.assetCategoryList = null;
        this.currentSelectedRecord = null;
    }

    static factory() {
        return new ConsumableItemDomain();
    }
}

export default ConsumableItemDomain;