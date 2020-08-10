// LINT_TAG 1AFE5F255D8B9D0176922F340352F84BD1AE9C4C31B6564CB2E9236AEEEFF2FA
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AmEscalationDomain {
    constructor() {
        AP.set(this, {});
        this.amEscalationGridData = [];
        this.amEscMapList = [];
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
        if (this.origEscRecord.nextEscDate) {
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