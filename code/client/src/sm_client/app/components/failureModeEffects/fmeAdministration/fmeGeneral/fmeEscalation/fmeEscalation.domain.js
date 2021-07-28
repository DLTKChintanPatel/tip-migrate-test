// LINT_TAG 13DAB7D81D471CF62E82E0E4270ECB8663C43EC69573EA875C8E2F7208604474
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class fmeEscalationDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.originalGridData = [];
        this.currentGridResults = [];
    }

    dumpToLog () {
        $log.info( 'fmeEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new fmeEscalationDomain();
    }
}

export default fmeEscalationDomain;