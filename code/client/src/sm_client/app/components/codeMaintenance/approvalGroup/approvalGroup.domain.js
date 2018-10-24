// LINT_TAG CC639A6F59209FCC02A257B6C5150E89EE85C1465D599690D3FE44E253045039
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