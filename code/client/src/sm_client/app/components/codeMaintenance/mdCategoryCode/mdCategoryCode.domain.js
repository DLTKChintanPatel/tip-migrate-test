// LINT_TAG A9D715AB6787DB86005B1F5B6B25BF3F839F6AC84F066DFD57A9614985833067
'use strict';

import $log from 'hlog';

const AP = new WeakMap();

class MDCategoryCodeDomain {
    constructor() {
        this.clear();
    }

    clearQueryData() {
        this.queryData = {};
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
        this.mdCategoryCodeGridData = [];
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.mdCategoryCodeGridData.slice(),
            "paginate": false
        });
    }

    dumpToLog() {
        $log.info('mdCategoryDomain', AP.get(this));
    }

    static factory() {
        return new MDCategoryCodeDomain();
    }
}

export default MDCategoryCodeDomain;