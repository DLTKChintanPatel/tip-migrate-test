// LINT_TAG 448EBE95ABA151DA6A6BC16AE8334263C4E721B84D06A52B9968C839CB4A3626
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
        this.usingChildren = false;
    }

    dumpToLog() {
        $log.info('tmJobToSkillDomain ', AP.get(this));
    }

    static factory() {
        return new TmJobToSkillDomain();
    }
}

export default TmJobToSkillDomain;
