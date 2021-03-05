// LINT_TAG 6F9179128823CC70793A22610777944B10CE095A06184B1778A373CBE42DA099
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncEscalationDomain {
    constructor() {
        AP.set( this, {} );
        this.EscalationList = [];
        this.originalGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'ncEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new ncEscalationDomain();
    }
}

export default ncEscalationDomain;