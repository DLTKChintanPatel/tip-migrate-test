// LINT_TAG 108A55772291B4DBC099FCC68D899F84195A3731697DF6DD4DE63FFD798FBBFF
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
        this.gridSettings = {};
        this.gridDataResults = [];
        this.selectedRoutingIndex = -1;
        this.selectedRouting = null;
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