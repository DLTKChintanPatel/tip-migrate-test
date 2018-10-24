// LINT_TAG D4D613F7C8D3366865C364FC6572797F4D03A9CF8A06984B68F2AAC97A3AF986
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
        this.exportLicenseRelations = [];
        this.accessType = "";
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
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
