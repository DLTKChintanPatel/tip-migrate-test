// LINT_TAG 62B9A1ACCA3D9279577778BC3E401FFCECBFF59CB22574A20F17683EE61A1BA6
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
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
    }

    static factory () {
        return new APQVoidDomain();
    }
}

export default APQVoidDomain;