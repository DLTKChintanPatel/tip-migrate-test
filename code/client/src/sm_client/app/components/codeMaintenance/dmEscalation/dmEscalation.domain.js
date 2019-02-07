// LINT_TAG 86E6EA08E5B5AECE496362749ED5F85AADA5AD97A69BAA8528B337089EBFEBD2
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmEscalationDomain {
    constructor() {
        AP.set(this, {});
        this.clear();
    }


    clear() {
        AP.set(this, {});
        this.queryData = {};
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentGridDataResults = [];
        this.toggleBtn = 1;
        this.recordEdited = false;
    }

    dumpToLog() {
        $log.info('dmEscalationDomain ', AP.get(this));
    }

    static factory() {
        return new dmEscalationDomain();
    }
}

export default dmEscalationDomain;
