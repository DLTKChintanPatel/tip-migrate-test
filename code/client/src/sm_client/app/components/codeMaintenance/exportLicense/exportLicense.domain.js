// LINT_TAG F18DD7A96C7E31674DBE88FA6ECF67C50C671F6A198482E8DDCD6D17A38781A2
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
