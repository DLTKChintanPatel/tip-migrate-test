// LINT_TAG 8BFA2790D21AAC4B096583D06043DC42B5B869B8A6798927260BCE3332745E07
'use strict';
import $log from 'hlog';

const CAV = new WeakMap();
class CaVoidDomain {
    constructor () {
        CAV.set( this, {} );
        $log.info("CaVoidDomain");

        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
    }

    static factory () {
        return new CaVoidDomain();
    }
}

export default CaVoidDomain;