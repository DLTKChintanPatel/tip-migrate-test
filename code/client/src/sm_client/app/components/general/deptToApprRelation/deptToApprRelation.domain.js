// LINT_TAG 43041510AF36D932B46559BDFC3EACDA10E15A8A972A6E7C65239BE0B7E9CC5D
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