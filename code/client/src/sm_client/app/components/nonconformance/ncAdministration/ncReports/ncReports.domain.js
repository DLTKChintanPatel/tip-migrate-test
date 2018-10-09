// LINT_TAG 9EB16F9B4B3D74891C3B3193664E6011F4DB3468CCF8B13CA240AB588AE453BB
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