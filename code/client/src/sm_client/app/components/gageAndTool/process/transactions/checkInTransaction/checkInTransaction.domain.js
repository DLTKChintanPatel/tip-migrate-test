// LINT_TAG EF5CA8EAF51677EEEA4F22B402112FDFDE5F02A5EFF2D16688B232FA05F7C89B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CheckInTransactionDomain {
    constructor() {
        this.screenName = "";
        this.statusList = [];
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
        this.transactionTreeData = [];
        this.originalTreeListData = [];
        this.selectedRows = [];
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