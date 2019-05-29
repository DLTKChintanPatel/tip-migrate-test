// LINT_TAG 77E9314E313E85CD27FC6D0D63DFAAF533DB22119217D5B1B22CCD2292DEFE31
'use strict';
import $log from 'hlog';

const MO = new WeakMap();
class motdDomain {
    constructor () {
        MO.set( this, {} );

        this.active = true;
    }

    static factory () {
        return new motdDomain();
    }
}

export default motdDomain;