// LINT_TAG 1AED0831533B52D77CDD309B8FA8EC5E9D25F4F43505F19D2942C3FD86BE2446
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
