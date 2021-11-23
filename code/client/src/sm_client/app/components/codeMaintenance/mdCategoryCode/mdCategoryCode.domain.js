// LINT_TAG 739CB10F9CEAF219C99BD2FA6D91D24AE6A18457504B19A0F7F761F42B40CC2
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