// LINT_TAG 6C65EBD127D9B9DD46D6510400516CE2AD7FAD735A1D59FD3B6D74ED05AF8784
'use strict';
import $log from 'hlog';

const APQV = new WeakMap();
class APQVoidDomain {
    constructor () {
        APQV.set( this, {} );
        $log.info("APQVoidDomain");
        this.clear();
    }

    clear() {
        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
    }

    static factory () {
        return new APQVoidDomain();
    }
}

export default APQVoidDomain;