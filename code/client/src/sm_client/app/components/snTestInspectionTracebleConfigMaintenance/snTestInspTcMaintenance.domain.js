'use strict';
import $log from 'hlog';

const SNTC = new WeakMap();
class snTestInspTcMaintenanceDomain {
    constructor () {
        SNTC.set( this, {} );
    }

    static factory () {
        return new snTestInspTcMaintenanceDomain();
    }
}

export default snTestInspTcMaintenanceDomain;