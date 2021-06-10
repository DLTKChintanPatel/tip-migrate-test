// LINT_TAG A6C4DA72EEBB500C15C931D6C879B2C0C4C00CA77092F6F0FC1E351B8D65E3A3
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
        this.mapSourceGridData = [];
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