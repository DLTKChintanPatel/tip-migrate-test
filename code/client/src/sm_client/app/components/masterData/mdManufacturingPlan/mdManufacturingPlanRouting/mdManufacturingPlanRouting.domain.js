// LINT_TAG F40905135902DDDD2CF6D1556D10450E547D2E59E9D8A46BFE47D203245458BB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MdManufacturingPlanRoutingDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.screenIsViewOnly = false
        this.routingList = [];
       
    }

    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'MdManufacturingPlanRoutingDomain', AP.get( this ) );
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc
   

    static factory () {
        return new MdManufacturingPlanRoutingDomain();
    }
}

export default MdManufacturingPlanRoutingDomain;