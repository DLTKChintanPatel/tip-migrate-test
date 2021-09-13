// LINT_TAG A6377CAE899B75239BD799080DBE6DFCDB8628C330199106E23FB840EA57F4E3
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
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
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