// LINT_TAG EE27400A560D849BB6025EFD0AF9245CA578F0218F2C73C88A87A6A5F4B6DA2F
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
