// LINT_TAG ABAF4BF67259B96B30CBEDAC7BB569FC3ABA04563DED21B3456FCDDD71441315
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class caReportsDomain{
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'caReportsDomain ', AP.get( this ) );
    }

    static factory() {
        return new caReportsDomain();
    }
}

export default caReportsDomain;
