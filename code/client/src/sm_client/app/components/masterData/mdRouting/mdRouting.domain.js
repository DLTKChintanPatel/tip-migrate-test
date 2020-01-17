// LINT_TAG F251A14A38B71D147B380236BB8DEEE14F345187D9422618CF795D9352B02865
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class mdRoutingDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.screenIsViewOnly = false;
        this.routingList = [];
        this.active = true;
    }

    clear () {
        AP.set( this, {} );
        this.active = true;
    }

    dumpToLog () {
        $log.info( 'mdRoutingDomainDomain ', AP.get( this ) );
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc

    static factory () {
        return new mdRoutingDomain();
    }
}

export default mdRoutingDomain;