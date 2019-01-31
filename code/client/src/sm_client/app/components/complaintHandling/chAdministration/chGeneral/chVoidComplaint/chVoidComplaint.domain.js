// LINT_TAG F422DB8D1DD087B4A06035D64608CF0356E3427F9FF0C0FAAACBE966DC3156B1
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
