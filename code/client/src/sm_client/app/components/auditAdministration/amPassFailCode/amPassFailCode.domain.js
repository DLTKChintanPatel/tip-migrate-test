// LINT_TAG DB8FB12F717135755A30CB2937425E304116543022F87ECC47DE968C5126D2FC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AmPassFailCodeDomain {
    constructor() {
        AP.set(this, {});
        this.amPfListGridData = [];
        this.amPfMapList = [];
        this.currentAmPfRecord = {};
        this.origAmPfRecord = {};
        this.activeQuery = true;
        this.currentRecordIndex = -1;
        this.readOnly = false;
        this.recordChanged = false;
        this.usingChildren = false;
    }

    clear() {
        AP.set(this, {});
    }

    dumpToLog() {
        $log.info('AmPassFailCodeDomain', AP.get(this));
    }

    setCurrentAmPf(rec, curBU) {
        this.origAmPfRecord = rec;
        this.currentAmPfRecord = angular.copy(rec);
        if (this.currentAmPfRecord) {
            this.setNotCurBU(this.currentAmPfRecord, curBU);
            this.recordChanged = false;
        }
    }

    clearCurrent(curBU) {
        this.setCurrentAmPf({}, curBU);
    }

    setNotCurBU(rec, curBU) {
        if (rec && rec.businessUnit) {
            this.notCurBU = (rec.businessUnit != curBU);
        } else {
            this.notCurBU = true;
        }
    }

    markChanged() {
        this.recordChanged = true;
    }

    static factory() {
        return new AmPassFailCodeDomain();
    }
}

export default AmPassFailCodeDomain;