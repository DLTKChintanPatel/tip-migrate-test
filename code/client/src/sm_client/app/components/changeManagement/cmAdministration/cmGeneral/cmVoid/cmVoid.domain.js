// LINT_TAG 705B2CD6FD1F026018EC6910E645B02BDE56337E4E173AEB56E604E10D16D55F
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
        this.firstCmVoidLoad = true;
        this.gridSettings = {};
    }

    static factory () {
        return new CmVoidDomain();
    }
}

export default CmVoidDomain;