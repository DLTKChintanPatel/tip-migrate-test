// LINT_TAG E2AB883B62F4E69D949E6D7ED5EA93F63577368DC1A078226992E8DFDC91E4DA
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ExportLicenseDomain {
    constructor() {
        AP.set(this, {});
        this.memoMap = new Map();
        this.queryData = {};
        this.queryData.exportType = "A";
        this.active = true;
        this.exportLicenseListGridData = [];
        this.exportLicenseRelations = [];
        this.orignialExportLicenseRelations = [];
        this.accessType = "";
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.reactivationInProgress = false;
        this.currentSelectedRecord = {};
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        this.reactivationInProgress = false;
    }

    clearQueryData() {
        this.queryData = {};
    }

    clear() {
        this.queryData = {};
        this.active = true;
        this.exportLicenseListGridData = [];
        this.exportLicenseRelations = [];
        this.orignialExportLicenseRelations = [];
        this.accessType = "";
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.reactivationInProgress = false;
    }

    dumpToLog() {
        $log.info('exportLicenseDomain ', AP.get(this));
    }

    static factory() {
        return new ExportLicenseDomain();
    }
}

export default ExportLicenseDomain;
