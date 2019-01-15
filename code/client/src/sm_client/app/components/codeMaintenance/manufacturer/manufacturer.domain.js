// LINT_TAG AC3198137E17981D0ADE440E451AB8747FB86922579435F91D0C2A90530A2A55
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
