// LINT_TAG 5EAE90C16E7B2FAF0C1958BDA4D73109786EC74B8888F2935BEBCACECC02234F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmJobToSkillDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentTmJobToSkillGridResults = [];
        this.currentTmJobToSkillRelationGridResults = [];
        this.currentSelectedRelation = {};
        this.originalRelationData = {};
    }

    dumpToLog() {
        $log.info('tmJobToSkillDomain ', AP.get(this));
    }

    static factory() {
        return new TmJobToSkillDomain();
    }
}

export default TmJobToSkillDomain;
