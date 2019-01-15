// LINT_TAG 7C141412D594078780F8508D1D300D9CE938405F5A46BF8D2DC2E54C30A942D6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class EnvironmentDomain {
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
        this.currentEnvironmentGridResults = [];
    }

    dumpToLog() {
        $log.info('environmentDomain ', AP.get(this));
    }

    static factory() {
        return new EnvironmentDomain();
    }
}

export default EnvironmentDomain;
