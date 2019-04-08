// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AllocationStatusDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {
            active: true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
    }

    dumpToLog () {
        $log.info( 'allocationStatusDomain ', AP.get( this ) );
    }

    static factory () {
        return new AllocationStatusDomain();
    }
}

export default AllocationStatusDomain;
