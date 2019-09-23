// LINT_TAG 62A51997A1BAB483A8628D8FCF97B34F702D2CFF26905ACCC49420E6C302030
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncEscalationDomain {
    constructor() {
        AP.set( this, {} );
        this.EscalationList = {};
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