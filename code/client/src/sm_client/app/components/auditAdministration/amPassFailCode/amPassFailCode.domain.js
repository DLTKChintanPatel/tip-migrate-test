// LINT_TAG FC0966321030BB75B9E47D410F4B9F69B87D05FBE29FBA6A2E930B3660488882
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AmPassFailCodeDomain {
    constructor() {
        AP.set(this, {});
        this.amPfListGridData = [];
        this.currentAmPfRecord = {};
        this.origAmPfRecord = {};
        this.activeQuery = true;
        this.currentRecordIndex = -1;
        this.readOnly = false;
        this.recordChanged = false;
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
            this.notCurBU = (this.currentAmPfRecord.businessUnit != curBU);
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