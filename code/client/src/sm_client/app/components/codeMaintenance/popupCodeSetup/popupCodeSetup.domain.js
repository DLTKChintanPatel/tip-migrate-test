// LINT_TAG B2F6F9916CAD7C38CBB8C9FA11418C02767F3BFEE1CCABAAF9753BFCB803CCC6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class popupCodeSetupDomain {
    constructor() {
        AP.set( this, {} );
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'popupCodeSetupDomain', AP.get( this ) );
    }

    static factory() {
        return new popupCodeSetupDomain();
    }
}

export default popupCodeSetupDomain;