// LINT_TAG A380FF9154790AA38BFE1E4BD332DC83E0AAEBA9D813495F7489FE22078F7F87
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AdvProductQualityDomain {
    constructor () {
        AP.set( this, {} );
        this.init();
    }

    init() {
        this.apqType = {};
    }

    setApqType(apqType) {
        this.apqType = apqType;
    }

    clear () {
        AP.set( this, {} );
    }

    static factory () {
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;