// LINT_TAG 1BBC8B55DA618E345A847B595BE6FA69D0B85B1508B4EBC7D27ADCE8AAA035A6
'use strict';

const AP = new WeakMap();
class RiFaiReportDomain {
    constructor() {
        AP.set(this, {});
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear() {
        AP.set(this, {});
    }

    static factory() {
        return new RiFaiReportDomain();
    }
}

export default RiFaiReportDomain;