// LINT_TAG C6455BF58E8B7B797DDEAEA9C9375B49213BA768C051D66B948CD1FBBCCE3B25
'use strict';
import $log from 'hlog';

const FR = new WeakMap();
class fracasDomain {
    constructor () {
        FR.set( this, {} );
    }

    static factory () {
        return new fracasDomain();
    }
}

export default fracasDomain;