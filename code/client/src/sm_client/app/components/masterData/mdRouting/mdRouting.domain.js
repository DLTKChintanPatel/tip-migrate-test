'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class mdRoutingDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.screenIsViewOnly = false
       
    }

    clear () {
        AP.set( this, {} );
        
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