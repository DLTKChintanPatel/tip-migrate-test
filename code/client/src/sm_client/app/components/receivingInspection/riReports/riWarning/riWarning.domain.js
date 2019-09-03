// LINT_TAG 805BF0D4E56F2BA760A5F68CB60633F9545205F7213A045178A3948EE8BB1960
'use strict';

const AP = new WeakMap();
class RiWarningDomain {
    constructor() {
        AP.set(this, {});
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear() {
        AP.set(this, {});
    }

    static factory() {
        return new RiWarningDomain();
    }
}

export default RiWarningDomain;