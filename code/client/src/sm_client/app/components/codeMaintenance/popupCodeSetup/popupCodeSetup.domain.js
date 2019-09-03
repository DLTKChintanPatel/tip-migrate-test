// LINT_TAG 48B701105D80BC4241E79683BD99BB154FBFE36F0DCA77ACC9FFDE5B811A8622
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