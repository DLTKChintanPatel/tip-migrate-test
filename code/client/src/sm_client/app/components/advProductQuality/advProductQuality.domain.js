// LINT_TAG A20C1CEDC6BE0762F8DB5651BEEEDFDF12CCD5F9731E1CCCFB4CF85183ECD13F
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

    clear () {
        AP.set( this, {} );
    }

    static factory () {
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;