// LINT_TAG CDBD9B8BC2E61A897BB7BBDFCBFC7DAAF19139AE185CB9E942B400D83C613F71
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CheckInTransactionDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.gtSetup = {};
        this.gtPwAdmin = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        this.currentUserData = {};
        this.header = {};
    }

    clearTab() {
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.invalidHeader = true;
    }

    dumpToLog () {
        $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CheckInTransactionDomain();
    }
}

export default CheckInTransactionDomain;