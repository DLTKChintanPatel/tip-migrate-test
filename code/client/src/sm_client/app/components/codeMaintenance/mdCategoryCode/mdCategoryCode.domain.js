// LINT_TAG F322E70EB9A929999B1B67844ED7A4D0481BB5AC01E25B57F98A2BB88C07165F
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