// LINT_TAG B60CCE243A232FEA2D93D90EBFEEEFD19F0EB793B6C653203B1203B9F2A2B4A5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CACategoryDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.approvalGroupGridData = [];
        this.queryDataRow = {};
        this.saveCaCategoryDataGridData = [];
    }
    

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'caCategoryDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CACategoryDomain();
    }
}

export default CACategoryDomain;