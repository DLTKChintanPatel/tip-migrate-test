// LINT_TAG 2D01D1C6F6E3A5F7D9163574B87669E237F40368BF04A2791C2FD1AF113620C5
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
