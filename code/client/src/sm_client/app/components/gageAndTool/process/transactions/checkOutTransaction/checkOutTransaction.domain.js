// LINT_TAG 314C05070AF62B76BDD0D74CA0E6665E2A6F2F5EF6914E8CA59B7DB2E0245742
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CheckOutTransactionDomain {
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
        this.currentSelectedRecord = {};
        this.preventDefaultGridData = [];
        this.gtSetup = {};
        this.gtPwAdmin = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        this.currentUserData = {};
        this.transactionTreeData = [];
        this.originalTreeListData = [];
        this.selectedRows = [];
        this.header = {};
        this.treeListContainer = '';
        this.employeeCheckedOutList = [];
        this.byEmpCommentEditable = false;
        this.bySuppCommentEditable = false;
        this.byCustCommentEditable = false;
        this.byTransCommentEditable = false;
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
        return new CheckOutTransactionDomain();
    }
}

export default CheckOutTransactionDomain;