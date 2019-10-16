// LINT_TAG DFF89938FA0B0FF528D528072F57C35885A84B6749D7661F82CB8989AEB1F481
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