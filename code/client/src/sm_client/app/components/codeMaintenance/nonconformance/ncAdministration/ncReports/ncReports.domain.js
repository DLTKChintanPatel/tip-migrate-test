// LINT_TAG E73020825A94B6DEC377DC48C945728410A7B269EE8EB42B0141A20570855073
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