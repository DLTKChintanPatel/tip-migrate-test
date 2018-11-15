// LINT_TAG 163A030C636148F35992B9A5687A6867B34989F5E9AA98089DDD9A69D71CBBBC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DMCategoryDomain {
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
        return new DMCategoryDomain();
    }
}

export default DMCategoryDomain;