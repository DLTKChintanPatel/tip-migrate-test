// LINT_TAG 9F404B5C35FA90D1272F59B2A4A4E7ECBC972ED2C38BD2FFB9D68A4249F12379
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