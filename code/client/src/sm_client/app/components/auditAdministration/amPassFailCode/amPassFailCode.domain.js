// LINT_TAG 48BDF942A246F7104FC3E9EF5B6B3E7B5B90FA0C9E490A84754B25B08A19976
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
        this.gridSettings = {};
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