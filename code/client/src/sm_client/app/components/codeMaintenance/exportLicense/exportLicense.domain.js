// LINT_TAG DEF4C9F19035E069023A318C5D6B2B9A31229DADDFA146660DBCA0E8761E4E25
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