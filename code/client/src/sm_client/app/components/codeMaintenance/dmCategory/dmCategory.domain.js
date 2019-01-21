// LINT_TAG 2B44B635922B08A70EFC2EA4B7B9B37AB38314C5991C13ADD0E9ACA296C2B34E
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