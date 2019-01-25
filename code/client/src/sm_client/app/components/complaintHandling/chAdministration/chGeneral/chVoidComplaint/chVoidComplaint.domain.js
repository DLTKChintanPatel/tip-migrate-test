// LINT_TAG 71395007D6138305776E002BC0CF8F0F800A0A84876D72EB04DA807AD9AF6A8C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ChVoidComplaintDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.queryData = [];
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentChVoidComplaintGridResults = [];
        this.partNumberMRUValues = [];
        this.toggleBtn = 1;
        this.loadStatus = true;
    }

    dumpToLog() {
        $log.info('chVoidComplaintDomain ', AP.get(this));
    }

    static factory() {
        return new ChVoidComplaintDomain();
    }
}

export default ChVoidComplaintDomain;
