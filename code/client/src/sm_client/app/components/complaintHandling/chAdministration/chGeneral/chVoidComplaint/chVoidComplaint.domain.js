// LINT_TAG 1CA21EC7592A2C9D230CC0A7426DCC475EB17023523E22015A68AD88A946F562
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
