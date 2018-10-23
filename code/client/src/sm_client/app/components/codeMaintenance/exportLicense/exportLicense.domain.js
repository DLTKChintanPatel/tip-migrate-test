// LINT_TAG C30EED5A0E08B17934DA7F76DBE7D2601C5C652A156CB85E8005A9DEE7E192A4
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