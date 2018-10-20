// LINT_TAG AA67495B1935A1B6C11C76E53608D017628911078E95F0E8843248B2D954AD1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ApprovalGroupDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
    }

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'approvalGroupDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ApprovalGroupDomain();
    }
}

export default ApprovalGroupDomain;