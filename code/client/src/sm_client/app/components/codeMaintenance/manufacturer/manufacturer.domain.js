// LINT_TAG CF56D7F657577C9A7F54C846A5266DBF03B8CA97D0B8F00887F9D7F5C15049DE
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
