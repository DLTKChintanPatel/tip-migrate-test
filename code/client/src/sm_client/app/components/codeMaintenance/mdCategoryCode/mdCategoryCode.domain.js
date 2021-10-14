// LINT_TAG A11E8273312775FD584EE60608F7DDEAF8E2D35147DA584CAF88E06EB6046EA4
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
        this.booleanFields = this.getBooleanFields();
    }

    getBooleanFields() {
        return [
            "appliesToCa",
            "appliesToApq",
            "appliesToFme",
            "appliesToRsk",
            "appliesToCm",
        ];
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