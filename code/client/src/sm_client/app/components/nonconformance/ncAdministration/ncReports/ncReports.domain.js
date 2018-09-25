// LINT_TAG D8046620C49B31F5E8A9A9D5870E00C42CB46538873D50FCBFAFF6413A160F6B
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