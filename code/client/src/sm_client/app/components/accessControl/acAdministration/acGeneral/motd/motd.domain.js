// LINT_TAG 72B90FF891ED3350D5E31E6AD9431607CA0BF2AD18B3ACD180D7A8510C773DAE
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