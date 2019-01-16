// LINT_TAG EA40B3C21D9DF26F435342AB1B8C90A1A1981907388C0834039D92F690F65F51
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
