// LINT_TAG 6049C696A289559EA144AA5B6B9F36F9F70A5E9787C9212D6514361FF57AAFD8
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