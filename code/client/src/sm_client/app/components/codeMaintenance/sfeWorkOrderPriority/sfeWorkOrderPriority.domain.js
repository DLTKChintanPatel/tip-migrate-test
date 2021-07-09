// LINT_TAG DDDA9AA4D8C758A20CFDDBBFE305332BDFB9FECDADBA9F8270BF3ADD73CCB137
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
        this.gridSettings = {};
    }

    dumpToLog() {
        $log.info('sfeWorkOrderPriorityDomain', AP.get( this ) );
    }

    static factory() {
        return new SfeWorkOrderPriorityDomain();
    }
}

export default SfeWorkOrderPriorityDomain;