// LINT_TAG 97026362EACC32ED4565E4F8AC9371C3F9047133DAE05F181676810C4F1C51B9
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class rskEscalationDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.originalGridData = {};
        this.EscalationList = {};
        this.mapSource = {};
    }

    dumpToLog () {
        $log.info( 'rskEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new rskEscalationDomain();
    }
}

export default rskEscalationDomain;