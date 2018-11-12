// LINT_TAG BAB30130E6AAF80AC567252D2D0D57E83E2BEBC5DA0CC6EFEE0CF5CD0FB9E6A6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DeptToApprRelationDomain {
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
        $log.info( 'dmCategoryDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DeptToApprRelationDomain();
    }
}

export default DeptToApprRelationDomain;