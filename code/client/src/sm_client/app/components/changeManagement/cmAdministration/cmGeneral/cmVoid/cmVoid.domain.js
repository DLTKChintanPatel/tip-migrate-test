// LINT_TAG B9FF732701F636C45A850BD06DA13F7F5806F3AD5ABF03741550F854362CA175
'use strict';
import $log from 'hlog';

const CmV = new WeakMap();
class CmVoidDomain {
    constructor () {
        CmV.set( this, {} );
        $log.info("CmVoidDomain");
        this.readOnly = false;
        this.clear();
    }

    clear() {
        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
        this.query = null;
        this.gridSettings = {};
    }

    static factory () {
        return new CmVoidDomain();
    }
}

export default CmVoidDomain;