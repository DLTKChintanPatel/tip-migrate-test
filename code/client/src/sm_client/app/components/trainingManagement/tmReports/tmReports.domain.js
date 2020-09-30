// LINT_TAG BE0C6A9A74A8D59C721C3333E4C8ADCE3ECF7C30AA6E0EF1C7DED6723A447B82
'use strict';

const AP = new WeakMap();

class TmReportsDomain {
    constructor () {
        AP.set(this, {});
        this.mapSource = [];
    }

    clear () {
        AP.set(this, {});
    }

    static factory() {
        return new TmReportsDomain();
    }
}

export default TmReportsDomain;
