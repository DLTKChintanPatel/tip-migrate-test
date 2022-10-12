// LINT_TAG 8AA2F2CD1A5F94A1009E68A02700E99E56F9B34E822E904753C9E90620370EA5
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
        this.approvalGroupHasSupplier = false;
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
