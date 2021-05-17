// LINT_TAG 115703E3EEBA04890F63064DA3E6D10B91B4B63DAE60F51E74634F1F6F42B59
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
        this.currentGridResults = {};
    }

    dumpToLog () {
        $log.info( 'fmeEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new fmeEscalationDomain();
    }
}

export default fmeEscalationDomain;