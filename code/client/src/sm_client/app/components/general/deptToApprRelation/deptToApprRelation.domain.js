// LINT_TAG 1B83E2412367461E3BE69C78EB631109ABF2AEF19E28D4E491EA02B7F90816E4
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