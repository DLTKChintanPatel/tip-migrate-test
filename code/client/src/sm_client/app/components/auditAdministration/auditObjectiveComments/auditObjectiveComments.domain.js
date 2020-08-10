// LINT_TAG 72821B433E58B722FDEDACB8CFC4CDD20DC15870F335D2E000158E6DB6C4B10B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditObjectiveCommentsDomain {
    constructor() {
        AP.set(this, {});
        this.aocListGridData = [];
        this.aocMapList = [];
        this.currentAOCRecord = {};
        this.origAOCRecord = {};
        this.activeQuery = true;
        this.currentRecordIndex = -1;
        this.readOnly = false;
        this.recordChanged = false;
    }

    clear() {
        AP.set(this, {});
    }

    dumpToLog() {
        $log.info('AuditObjectiveCommentsDomain', AP.get(this));
    }

    setCurrentAOC(rec, curBU) {
        this.origAOCRecord = rec;
        this.currentAOCRecord = angular.copy(rec);
        if (this.currentAOCRecord) {
            this.setNotCurBU(this.currentAOCRecord, curBU);
            this.recordChanged = false;
        }
    }

    clearCurrent(curBU) {
        this.setCurrentAOC({}, curBU);
    }

    setNotCurBU(rec, curBU) {
        if (rec && rec.businessUnit) {
            this.notCurBU = (this.currentAOCRecord.businessUnit != curBU);
        } else {
            this.notCurBU = true;
        }
    }

    markChanged(commentChanged) {
        this.recordChanged = true;
        if (commentChanged) {
            this.currentAOCRecord.commentChanged = true;
        }
    }

    static factory() {
        return new AuditObjectiveCommentsDomain();
    }
}

export default AuditObjectiveCommentsDomain;