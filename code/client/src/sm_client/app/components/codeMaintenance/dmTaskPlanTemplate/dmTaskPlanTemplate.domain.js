// LINT_TAG BC1050CD9344703F80728F535D0E54700AE3811D7574C61CC8341B322BF760F1
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmTaskPlanTemplateDomain {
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
    }

    dumpToLog() {
        $log.info('dmTaskPlanTemplateDomain ', AP.get(this));
    }

    static factory() {
        return new dmTaskPlanTemplateDomain();
    }
}

export default dmTaskPlanTemplateDomain;
