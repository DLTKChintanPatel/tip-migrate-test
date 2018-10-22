// LINT_TAG 151643291EEF6B0A9D7EF7EE7ACABF2A79596A9453ED62E6E82922BE8C109F97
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