// LINT_TAG 79B8AE2BDD7B397D11EB03BA2F9DEF88FD2E33B186F6A0B4CD566BF8C932B1E4
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class fmeTaskPlanTemplateDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.relationRecordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentUpperGridResults = [];
        this.currentRelationGridResults = [];
        this.currentSelectedRelation = {};
        this.originalRelationData = {};
        this.fromModule = null;
        this.screenReadOnly = false;
    }

    dumpToLog() {
        $log.info('fmeTaskPlanTemplateDomain ', AP.get(this));
    }

    static factory() {
        return new fmeTaskPlanTemplateDomain();
    }
}

export default fmeTaskPlanTemplateDomain;
