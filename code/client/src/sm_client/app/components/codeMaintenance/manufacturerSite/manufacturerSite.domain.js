// LINT_TAG 56241164D65479E7381B3AB9701E22726039408BB747BC96AF3241A4EF6A3709
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ManufacturerSiteDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentManufacturerSiteGridResults = [];
    }

    dumpToLog() {
        $log.info('manufacturerSiteDomain ', AP.get(this));
    }

    static factory() {
        return new ManufacturerSiteDomain();
    }
}

export default ManufacturerSiteDomain;
