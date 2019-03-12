// LINT_TAG BF3702A00DE50873D228B5FC43E018287760AC8ECC4692F12BE1A7D840EBACAF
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

    setCurrentAOC(rec) {
        this.origAOCRecord = rec;
        this.currentAOCRecord = angular.copy(rec);
    }

    static factory() {
        return new AuditObjectiveCommentsDomain();
    }
}

export default AuditObjectiveCommentsDomain;