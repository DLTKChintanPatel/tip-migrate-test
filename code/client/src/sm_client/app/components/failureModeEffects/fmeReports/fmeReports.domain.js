// LINT_TAG 36EE62D1F85E85A97851F893A411A64BAD99E9EB0919D14D4AD2F22D4031BF91
'use strict';
import $log from 'hlog';

class FmeReportsDomain {
    constructor() {
        this.allFmeTypes = [];
        this.activeFmeTypes = [];
    }

    clear() {
    }

    dumpToLog() {
        $log.info('FmeReportsDomain ', AP.get(this));
    }

    static factory() {
        return new FmeReportsDomain();
    }
}

export default FmeReportsDomain;