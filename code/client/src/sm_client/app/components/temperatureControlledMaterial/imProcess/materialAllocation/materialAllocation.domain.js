// LINT_TAG 691C645C35F7DFCD28A32431625B003B61EBE44F40E528B03C7C49A5913729A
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
        this.unassignedMap = {};
        this.assignedMap = {};
        this.scrappedMap = {};
        this.allocCount = 0;
        this.isScreenReadOnly = false;
        this.canSubmit = false;
    }

    static factory() {
        return new MaterialAllocationDomain();
    }
}

export default MaterialAllocationDomain;
