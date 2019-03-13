// LINT_TAG 77A3633D417376F28DB420CB57F7AB1ADC87C93E16C8C036A969ED0A6A16A1B8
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
        if(this.currentAOCRecord) {
            this.notCurBU = (this.currentAOCRecord.businessUnit != curBU);
        }
    }

    markChanged(commentChanged) {
        this.recordChanged = true;
        if(commentChanged) {
            this.currentAOCRecord.commentChanged = true;
        }
    }

    

    static factory() {
        return new AuditObjectiveCommentsDomain();
    }
}

export default AuditObjectiveCommentsDomain;