// LINT_TAG B3FAF17BBCD68734ACB1413140D792E23AE92E98B776A9C1A5AF6652BEAB2E10
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AdvProductQualityDomain {
    constructor () {
        AP.set( this, {} );
    }

    clear () {
        AP.set( this, {} );
    }

    static factory () {
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;