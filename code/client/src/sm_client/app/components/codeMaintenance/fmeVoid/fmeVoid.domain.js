// LINT_TAG DFA4C0ED217A0A790912E5FFE1A9357C073A646710F6A8E7D3A9924761677112
'use strict';
import $log from 'hlog';

const FMEV = new WeakMap();
class FMEVoidDomain {
    constructor () {
        FMEV.set( this, {} );
        $log.info("FMEVoidDomain");
        this.clear();
    }

    clear() {
        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
    }

    static factory () {
        return new FMEVoidDomain();
    }
}

export default FMEVoidDomain;