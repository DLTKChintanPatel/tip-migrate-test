// LINT_TAG 10A673983965A1ADD1CD030DD062140289918CD8BAE10FC296E4DA0DF141EBC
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
        this.queryData.usingChildren = false;
    }

    dumpToLog() {
        $log.info('manufacturerSiteDomain ', AP.get(this));
    }

    static factory() {
        return new ManufacturerSiteDomain();
    }
}

export default ManufacturerSiteDomain;
