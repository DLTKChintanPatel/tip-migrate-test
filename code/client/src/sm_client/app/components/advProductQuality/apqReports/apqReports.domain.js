// LINT_TAG 79726D78051C710B9E55EA2F8132858E73DFF97DB267F8AC34F0131C33A10BA7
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