// LINT_TAG F0FE074931982CAEFF1CA277CCB96445C84AB24F78298817A5516654C59C8271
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
        this.isNew = false;
        this.approvalGroupGridData = [];
        this.usingChildren = false;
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