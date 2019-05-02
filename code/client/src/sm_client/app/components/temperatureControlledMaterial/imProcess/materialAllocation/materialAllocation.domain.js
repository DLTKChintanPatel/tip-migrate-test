// LINT_TAG 56C081D9A3F3EF54B852EB4CDF63372E1A98A72932A07D84C3760D4B387E417C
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
        
    }

    static factory() {
        return new MaterialAllocationDomain();
    }
}

export default MaterialAllocationDomain;
