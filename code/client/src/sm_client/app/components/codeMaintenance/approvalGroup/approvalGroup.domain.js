// LINT_TAG 33D6F789A2B3C4CC02893A5FAA3863F50172BE32C73E05792F1CAFF057CE79D9
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ApprovalGroupDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.approvalGroupGridData = [];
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