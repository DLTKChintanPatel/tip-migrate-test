// LINT_TAG EA7FDABE883D836A3B825076C884A17F789592D4FA87E61076842B554132896D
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
