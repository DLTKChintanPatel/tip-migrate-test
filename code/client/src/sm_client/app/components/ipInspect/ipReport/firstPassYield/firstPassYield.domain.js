// LINT_TAG 2C19E9E8FC49ED0C9B603EF51B5D6F18ED921F27E5ECDEE00FE922883C7DE5DF
'use strict';

const AP = new WeakMap();
class FirstPassYieldDomain {
    constructor() {
        AP.set(this, {});
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear() {
        AP.set(this, {});
    }

    static factory() {
        return new FirstPassYieldDomain();
    }
}

export default FirstPassYieldDomain;