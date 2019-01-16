// LINT_TAG 8F25120562DBD94554B673A59D607AB508868341942245D7C876966144EA3DEA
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
