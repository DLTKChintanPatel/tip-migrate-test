// LINT_TAG 6C3DDEDD542BA40291B850E278509CDA566225BA9E670FAE1FFD08F57043C9A3
'use strict';

import $log from 'hlog';

const AP = new WeakMap();

class MDCategoryCodeDomain {
    constructor() {
        this.clear();
    }

    clearQueryData() {
        this.queryData = {};
        this.queryData.usingChildren = false;
    }

    clear() {
        AP.set(this, {});
        this.memoMap = new Map();
        this.active = true;
        this.queryData = {};
        this.queryData.usingChildren = false;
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
            "appliesToSfe",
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