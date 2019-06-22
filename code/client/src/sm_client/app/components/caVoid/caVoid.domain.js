// LINT_TAG 2DCFB24A6F1CBF371310AC2266C6FFE0F03F3465DFB3D799FA115C70A7C220AD
'use strict';
import $log from 'hlog';

const CAV = new WeakMap();
class CaVoidDomain {
    constructor () {
        CAV.set( this, {} );
        $log.info("CaVoidDomain");

        this.voidGridData = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
        
    }

    static factory () {
        return new CaVoidDomain();
    }
}

export default CaVoidDomain;