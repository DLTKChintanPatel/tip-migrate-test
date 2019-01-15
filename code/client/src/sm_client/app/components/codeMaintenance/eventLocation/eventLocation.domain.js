// LINT_TAG B0CF6D95034D55B01CD6B6D77E0862B10E737D96575D956B28BCF124361B5654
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
    }

    dumpToLog() {
        $log.info('eventLocationDomain ', AP.get(this));
    }

    static factory() {
        return new EventLocationDomain();
    }
}

export default EventLocationDomain;
