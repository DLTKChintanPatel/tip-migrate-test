// LINT_TAG C07F8EC9C0863DFE8D1DFBA770B68EAC1FB8FB7A25127EDEF016500A894EAF19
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
        this.chNumberMRUValues = [];
        this.customerNumberMRUValues = [];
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
