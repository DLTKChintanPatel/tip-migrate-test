// LINT_TAG A7168FECB2700939B53C76CEF2F19CC9BC954301C86EE7966BFA9F688A293CF6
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