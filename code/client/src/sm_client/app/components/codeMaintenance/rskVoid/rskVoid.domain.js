// LINT_TAG D6A187B2B62FA8D786FD889A23E884DBED6982540DDB27228630321047F5A314
'use strict';
import $log from 'hlog';

const RSKV = new WeakMap();
class RSKVoidDomain {
    constructor () {
        RSKV.set( this, {} );
        $log.info("RSKVoidDomain");
        this.clear();
    }

    clear() {
        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
    }

    static factory () {
        return new RSKVoidDomain();
    }
}

export default RSKVoidDomain;