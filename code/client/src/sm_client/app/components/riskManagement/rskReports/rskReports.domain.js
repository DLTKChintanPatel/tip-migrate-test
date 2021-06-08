// LINT_TAG 79726D78051C710B9E55EA2F8132858E73DFF97DB267F8AC34F0131C33A10BA7
'use strict';
import $log from 'hlog';

class RskReportsDomain {
    constructor() {
        this.allRskTypes = [];
        this.activeRskTypes = [];
    }

    clear() {
    }

    dumpToLog() {
        $log.info('RskReportsDomain ', AP.get(this));
    }

    static factory() {
        return new RskReportsDomain();
    }
}

export default RskReportsDomain;