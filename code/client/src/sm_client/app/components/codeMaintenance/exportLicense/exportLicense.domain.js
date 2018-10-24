// LINT_TAG 6CAF5CF97F8E5BE47FD4BF34F333CB27CD94E6F5939F2514FDE74318470D3FEE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ExportLicenseDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.exportLicenseGridData = [];
    }

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'exportLicenseDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ExportLicenseDomain();
    }
}

export default ExportLicenseDomain;