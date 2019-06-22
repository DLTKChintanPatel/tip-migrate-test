// LINT_TAG E9FAC7A899FCAC0A024121B767C73B9002E6ED524D4CAF239F57796545A4E2B7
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
