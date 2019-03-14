// LINT_TAG 6DFD8052A3024CADAC951DB73D8A4E40DA252477A9A527A2EA8EF3100D97A323
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditObjectiveCommentsDomain {
    constructor() {
        AP.set(this, {});
        this.aocListGridData = [];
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