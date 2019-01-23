// LINT_TAG A522D6E95DEE3AE1EEE0F0F44172CC4B93D020C3B066E21C7AFBD686852C0978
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
