// LINT_TAG E6D244BA5919C831799A31D0F69E48FCEC80D9319E279E23997EBDB5295B514E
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
        this.queryData.usingChildren = false;
    }

    dumpToLog() {
        $log.info('environmentDomain ', AP.get(this));
    }

    static factory() {
        return new EnvironmentDomain();
    }
}

export default EnvironmentDomain;
