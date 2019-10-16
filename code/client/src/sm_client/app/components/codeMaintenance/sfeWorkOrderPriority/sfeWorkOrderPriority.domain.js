// LINT_TAG 933A8EE07E0941D3ED0D56B31E138E66FFBF46F3663697C9792384E7C3652467
'use strict';

import $log from 'hlog';

const AP = new WeakMap();
class SfeWorkOrderPriorityDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.currentSfeWorkOrderPriorityGridResults = [];
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.saveDataDisable = true;
        this.currentSelectedRecord = false;
        this.queryData = {
            "active": true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    dumpToLog() {
        $log.info('sfeWorkOrderPriorityDomain', AP.get( this ) );
    }

    static factory() {
        return new SfeWorkOrderPriorityDomain();
    }
}

export default SfeWorkOrderPriorityDomain;