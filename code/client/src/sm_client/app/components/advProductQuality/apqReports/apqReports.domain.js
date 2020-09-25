// LINT_TAG 8164A9FD44C067913A56E48D4082CAB2F6AAE43AC7E6BAC620AE09C3DCD03708
'use strict';
import $log from 'hlog';

class ApqReportsDomain {
    constructor() {
        this.allApqTypes = [];
        this.activeApqTypes = [];
    }

    clear() {
    }

    dumpToLog() {
        $log.info('ApqReportsDomain ', AP.get(this));
    }

    static factory() {
        return new ApqReportsDomain();
    }
}

export default ApqReportsDomain;