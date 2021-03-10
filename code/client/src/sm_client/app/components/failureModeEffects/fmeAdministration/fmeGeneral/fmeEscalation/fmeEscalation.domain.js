// LINT_TAG FC54A93E4FC49DE2BCBE0D64B57F200F6C4609DD967B4784570596C22683213A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class fmeEscalationDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.originalGridData = {};
        this.EscalationList = {};
    }

    dumpToLog () {
        $log.info( 'fmeEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new fmeEscalationDomain();
    }
}

export default fmeEscalationDomain;