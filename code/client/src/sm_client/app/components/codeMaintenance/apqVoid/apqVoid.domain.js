// LINT_TAG C9413CC5396299A58463948EEED45A641E731C5FE38EAC5650EE7F686D7B8940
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