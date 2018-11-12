// LINT_TAG 446E968EB60E3B5B40C45CD7F011F6CAD6C0F752DA8E26E8AE766CC0DA410304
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