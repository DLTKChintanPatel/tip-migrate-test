// LINT_TAG 261EF4FFC20EDE57C262B9A3086DB8D110C9B22AE5CF2375E61D3F8002570B1A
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
        this.fromModule = null;
        this.screenReadOnly = false;
        this.usingChildren = false;
    }

    dumpToLog() {
        $log.info('dmTaskPlanTemplateDomain ', AP.get(this));
    }

    static factory() {
        return new dmTaskPlanTemplateDomain();
    }
}

export default dmTaskPlanTemplateDomain;
