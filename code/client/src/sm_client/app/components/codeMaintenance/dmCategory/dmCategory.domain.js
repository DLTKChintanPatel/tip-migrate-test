// LINT_TAG EE59BFCEB414DD8D39E9E2D771640D71C4E7F54C4D60DAC948C07CD26F644189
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