// LINT_TAG 5379F416138A3AC28E5DEC818353554CE577B7462C3B364C23E7FB7080EB3B65
'use strict';
import $log from 'hlog';

class SnReportsDomain {
    constructor() {
        this.allCmTypes = [];
        this.activeCmTypes = [];
    }

    clear() {
    }

    dumpToLog() {
        $log.info('SnReportsDomain ', AP.get(this));
    }

    static factory() {
        return new SnReportsDomain();
    }
}

export default SnReportsDomain;