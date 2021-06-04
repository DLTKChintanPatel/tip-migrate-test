// LINT_TAG 73E486D321A673125BC55B5293C1D8920683E4B3A00651335BD89628676C608
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class gtEscalationDomain {
    constructor() {
        AP.set( this, {} );
        this.gridSettings = {};
        this.escalationList = [];
        this.escalationListGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'gtEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new gtEscalationDomain();
    }
}

export default gtEscalationDomain;