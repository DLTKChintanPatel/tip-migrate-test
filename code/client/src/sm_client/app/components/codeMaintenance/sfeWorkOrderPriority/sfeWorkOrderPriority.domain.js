// LINT_TAG 5BC5E1D5346FB5A36CDCBEC520164726D8534BE3B8613BD3017EBFD4E074251E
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