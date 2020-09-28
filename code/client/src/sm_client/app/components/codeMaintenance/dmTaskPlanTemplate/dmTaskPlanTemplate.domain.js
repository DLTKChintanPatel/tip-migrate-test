// LINT_TAG 50E72700C07A016FDC32922FD15EED33FCEAAC397F5E00FB2A1F2F621145EA65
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
    }

    dumpToLog() {
        $log.info('dmTaskPlanTemplateDomain ', AP.get(this));
    }

    static factory() {
        return new dmTaskPlanTemplateDomain();
    }
}

export default dmTaskPlanTemplateDomain;
