// LINT_TAG A2B67C5CCFCD1A2DB73EF60741DC14D0D043A86ADA81BF044392412AA916C97A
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
        this.exportLicenseListGridData = [];
        this.currentLicenseRecord = {};
        this.exportLicenseRelations = [];
        this.orignialExportLicenseRelations = [];
        this.accessType = "";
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