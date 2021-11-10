// LINT_TAG E1AE6F166DCE5FCE80687AE6A8492AF2864752C2809AB3C7F4FDC7495D8524CC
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