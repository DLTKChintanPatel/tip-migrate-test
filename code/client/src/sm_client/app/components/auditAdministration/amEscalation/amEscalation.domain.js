// LINT_TAG 46B8D9A0B9385F88A6FD00A75BC2E5DA63D2422DA11C8997FFF665D72641BDC0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AmEscalationDomain {
    constructor() {
        AP.set(this, {});
        this.amEscalationGridData = [];
        this.currentEscRecord = {};
        this.origEscRecord = {};
        this.activeQuery = true;
        this.currentRecordIndex = -1;
        this.readOnly = false;
        this.recordChanged = false;
    }

    clear() {
        AP.set(this, {});
    }

    dumpToLog() {
        $log.info('AmEscalationDomain', AP.get(this));
    }

    setCurrentEsc(rec) {
        this.origEscRecord = rec;
        this.currentEscRecord = angular.copy(rec);
        if(this.origEscRecord.nextEscDate) {
            this.currentEscRecord.nextEscDate = new Date(this.origEscRecord.nextEscDate);
        }
        this.recordChanged = false;
    }

    clearCurrent() {
        this.setCurrentEsc({});
    }

    markChanged() {
        this.recordChanged = true;
    }



    static factory() {
        return new AmEscalationDomain();
    }
}

export default AmEscalationDomain;