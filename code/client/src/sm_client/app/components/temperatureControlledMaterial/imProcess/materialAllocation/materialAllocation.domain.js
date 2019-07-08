// LINT_TAG 81492093232AD008395234036F642EF0A98239952C166B2E3338CE907F65DEB2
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
