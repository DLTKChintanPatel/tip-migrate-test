// LINT_TAG 7974306F4E687C59DFA20958290A1291B6296B5C63ECC9B68189170C70A6FB61
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ncReportsDomain{
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'ncReportsDomain ', AP.get( this ) );
    }

    static factory() {
        return new ncReportsDomain();
    }
}

export default ncReportsDomain;