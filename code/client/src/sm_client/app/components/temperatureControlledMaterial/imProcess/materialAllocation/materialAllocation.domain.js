// LINT_TAG 194737037259842B83B40173660605DA0EF8D5F47EDCB0C3741F7803FF3AB469
'use strict';

const AP = new WeakMap();

class MaterialAllocationDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.metarialAllocationEdited = false;
        this.upperGridData = [];
        this.lowerGridData = [];
        this.currentUpperSelectedRecord = {};
        this.currentLowerSelectedRecord = {};
        this.allocCount = 0;
        this.isScreenReadOnly = false;
        this.canSubmit = false;
    }

    static factory() {
        return new MaterialAllocationDomain();
    }
}

export default MaterialAllocationDomain;
