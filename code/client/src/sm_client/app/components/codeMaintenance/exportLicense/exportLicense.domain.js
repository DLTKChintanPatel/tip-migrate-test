// LINT_TAG DBC64E83A64328320B9DFBF8D54C6DA26062F801ABB86018657243F2A951D7A0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ExportLicenseDomain {
    constructor() {
        AP.set(this, {});
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.exportLicenseListGridData = [];
        this.currentLicenseRecord = {};
        this.exportLicenseRelations = [];
        this.accessType = "";
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clearQueryData() {
        this.queryData = {};
    }

    clear() {
        AP.set(this, {});
    }

    dumpToLog() {
        $log.info('exportLicenseDomain ', AP.get(this));
    }

    static factory() {
        return new ExportLicenseDomain();
    }
}

export default ExportLicenseDomain;
