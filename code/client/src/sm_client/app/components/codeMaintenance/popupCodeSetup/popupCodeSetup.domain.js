// LINT_TAG 7D5EDEDDFD0EB82C014566A9A3CB811725881E4CACE84CCE48015922BC9B961F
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
