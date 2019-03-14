'use strict';

const AP = new WeakMap();

class RecordToolUsageDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.recordToolEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.workOrder = null;
        this.stepOrder = null;
        this.subStepOrder = null;
        this.toolNumber = null;
        this.operationCode = null;
    }

    static factory() {
        return new RecordToolUsageDomain();
    }
}

export default RecordToolUsageDomain;
