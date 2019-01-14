// LINT_TAG 7FECC02821174FEDFDF6484135AEE880A774612B942B6607D1CFACDF858B031A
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
