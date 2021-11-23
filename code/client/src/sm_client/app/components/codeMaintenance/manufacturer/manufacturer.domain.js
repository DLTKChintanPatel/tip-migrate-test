// LINT_TAG 8583134E26E9BEC58473C1C40FB407746DB165D3610A34FE314CC4B1BAEDEE05
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ManufacturerDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.queryData.usingChildren = false;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentManufacturerGridResults = [];
    }

    dumpToLog() {
        $log.info('manufacturerDomain ', AP.get(this));
    }

    static factory() {
        return new ManufacturerDomain();
    }
}

export default ManufacturerDomain;
