// LINT_TAG 1185A5FD9A79EBD93C033E685151FD6F438EAC536CBE24C66D8B6D3F24BE7DA1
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