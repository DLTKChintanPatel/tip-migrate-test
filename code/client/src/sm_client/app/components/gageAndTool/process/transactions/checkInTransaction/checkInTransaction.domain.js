// LINT_TAG 3CB5727203C94949BD52574D025E129510B1CD8717F9C50AE04C7B58B4E63B14
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CheckInTransactionDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
    }

    dumpToLog () {
        $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CheckInTransactionDomain();
    }
}

export default CheckInTransactionDomain;