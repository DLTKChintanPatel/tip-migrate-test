// LINT_TAG 78AC8B8A4EE7495B3AB9A832D8BB514A0DD40F14ACCBDE5E5214EF2D2BA41B64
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