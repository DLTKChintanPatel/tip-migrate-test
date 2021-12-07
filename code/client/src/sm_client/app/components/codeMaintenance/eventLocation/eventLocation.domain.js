// LINT_TAG 15AE19DE77630F51F5A824F613F4E57E8EE7918FC56C2419578E65054D5590D0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class EventLocationDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentEventLocationGridResults = [];
        this.queryData.usingChildren = false;
    }

    dumpToLog() {
        $log.info('eventLocationDomain ', AP.get(this));
    }

    static factory() {
        return new EventLocationDomain();
    }
}

export default EventLocationDomain;
