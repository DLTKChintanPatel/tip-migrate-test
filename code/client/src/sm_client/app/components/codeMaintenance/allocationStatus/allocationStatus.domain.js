// LINT_TAG DF382B710CB444EE9E93BF206B0EE20D9DB26070152C6B58FA68F37DDC3E6B7D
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
            "active": true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.isDefaultNewCheckBoxReadOnly = false;
    }

    dumpToLog () {
        $log.info( 'allocationStatusDomain ', AP.get( this ) );
    }

    static factory () {
        return new AllocationStatusDomain();
    }
}

export default AllocationStatusDomain;
