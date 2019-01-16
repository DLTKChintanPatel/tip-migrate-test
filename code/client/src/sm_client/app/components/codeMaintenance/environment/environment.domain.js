// LINT_TAG 921E2793BC4C098983601977203D7BA37D8EAF5CEBD87CA6E43BC64E649750EC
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
