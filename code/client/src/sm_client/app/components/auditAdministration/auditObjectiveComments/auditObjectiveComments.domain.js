// LINT_TAG 62B47C51E06DFBADD16B9CA941F5C8CE33AD97CA9D06901BC19F0102F653D6E9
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