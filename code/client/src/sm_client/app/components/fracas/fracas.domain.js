// LINT_TAG 6604A8E1D63596C97851CA51E5AC5299D55D1E11F5A95CD2F8942675F4FA3F1D
'use strict';
import $log from 'hlog';

const FR = new WeakMap();
class fracasDomain {
    constructor () {
        FR.set( this, {} );

        this.active = true;
    }

    static factory () {
        return new fracasDomain();
    }
}

export default fracasDomain;