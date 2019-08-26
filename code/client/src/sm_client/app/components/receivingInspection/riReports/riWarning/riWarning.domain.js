// LINT_TAG 9B07DB85040E5C18A1F4F728A0ED4C97B0D0222D5CE0B23F8239954FE1838D79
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