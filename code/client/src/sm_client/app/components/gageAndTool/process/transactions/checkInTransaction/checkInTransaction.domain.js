// LINT_TAG A7032125520110A5443EF36F19BE29358B3A4D93541DFCA35689028546525F66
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
        this.gtSetup = {};
        this.gtPwAdmin = {};
    }

    dumpToLog () {
        $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CheckInTransactionDomain();
    }
}

export default CheckInTransactionDomain;