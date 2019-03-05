// LINT_TAG C4F8B7A347D6745C8304DC010156569AC35855400B4334463810A7B78D5B84EB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableConfigurationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.fullView = false;
        this.showTraceCodes = true;
        this.partNumberList = [];
        this.snPwadmin = null
        this.partList = [];
        this.snUpperLevel = {};
        
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'traceableConfigurationDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableConfigurationDomain();
    }
}

export default TraceableConfigurationDomain;