// LINT_TAG 6365FA5FFA5D7FC217EAD54B3F944928AEE2E49578F49E7EC28178CA8A9B62F
'use strict';
import $log from 'hlog';

class CmReportsDomain {
    constructor() {
        this.allCmTypes = [];
        this.activeCmTypes = [];
    }

    clear() {
    }

    dumpToLog() {
        $log.info('CmReportsDomain ', AP.get(this));
    }

    static factory() {
        return new CmReportsDomain();
    }
}

export default CmReportsDomain;