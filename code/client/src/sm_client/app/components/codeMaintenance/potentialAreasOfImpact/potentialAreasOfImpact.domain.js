// LINT_TAG 14E5CF7AFB40E70A317F72225D32BADC76DFBF35B45C39082EBC25C8D69F8854
'use strict';

import $log from 'hlog';

const AP = new WeakMap();

class PotentialAreasOfImpactDomain {
    constructor() {
        this.clear();
    }

    clearQueryData() {
        this.queryData = {};
        this.usingChildren = false;
    }

    clear() {
        AP.set(this, {});
        this.memoMap = new Map();
        this.active = true;
        this.queryData = {};
        this.queryDataRow = {};
        this.mapSource = [];
        this.approvalGroupGridData = [];
        this.originalGridData = [];
        this.potentialAreasOfImpactGridData = [];
        this.usingChildren = false;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.potentialAreasOfImpactGridData.slice(),
            "paginate": false
        });
    }

    dumpToLog() {
        $log.info('mdCategoryDomain', AP.get(this));
    }

    static factory() {
        return new PotentialAreasOfImpactDomain();
    }
}

export default PotentialAreasOfImpactDomain;