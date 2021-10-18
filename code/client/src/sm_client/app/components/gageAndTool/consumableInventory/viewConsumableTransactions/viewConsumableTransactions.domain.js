// LINT_TAG 1B29CA2B5B05C03BF37D39A215C684F91D40E78F4DD5374B3AA76A3E0941C3D6
'use strict';

const AP = new WeakMap();

class ViewConsumableTransactionsDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.queryData = {};
        this.gridSettings = {};
        this.active = true;
        this.gridDataResults = [];
        this.originalGridData = [];
        this.currentSelectedRecord = null;
    }

    static factory() {
        return new ViewConsumableTransactionsDomain();
    }
}

export default ViewConsumableTransactionsDomain;