// LINT_TAG 3DB1AEEE63C2336A714B5003AB0AA72C0EB5829402BC466177C86C9A7C1516B0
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
