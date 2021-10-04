// LINT_TAG 9EBC0C4BC9325213D4581AF2AA206B3D2D415037040FFB379F4F3A6EDCAD6A52
'use strict';
import $log from 'hlog';

const CmV = new WeakMap();
class CmVoidDomain {
    constructor () {
        CmV.set( this, {} );
        $log.info("CmVoidDomain");
        this.clear();
    }

    clear() {
        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
    }

    static factory () {
        return new CmVoidDomain();
    }
}

export default CmVoidDomain;