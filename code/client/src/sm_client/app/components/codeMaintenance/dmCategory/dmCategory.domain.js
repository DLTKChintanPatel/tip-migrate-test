// LINT_TAG 946203264E02A6E000B93DB2F0E1EAB3B343903D573FFBDC30D8E90652D24220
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
        this.queryDataRow = {};
        this.saveDmCategoryDataGridData = [];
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