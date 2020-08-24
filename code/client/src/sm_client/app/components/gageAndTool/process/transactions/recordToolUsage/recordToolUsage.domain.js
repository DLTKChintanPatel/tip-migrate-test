// LINT_TAG 779276B6571385CDB0352C2076CC8B523DB42F5D4573EBA10947B9E72F72EA2A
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
        this.oldWorkOrder = null;
    }

    workOrderChanged(isUpdateWorkOrder = true) {
        if (isUpdateWorkOrder) {
            this.oldWorkOrder = this.workOrder;
        }
        this.operationCode = null;
        this.stepOrder = null;
        this.subStepOrder = null;
        this.toolNumber = null;
    }

    static factory() {
        return new RecordToolUsageDomain();
    }
}

export default RecordToolUsageDomain;
