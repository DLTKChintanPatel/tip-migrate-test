// LINT_TAG EB7A5908ED0383C5A525416392C41B276891A3C17F3DD4B9AC2C0F2E93C141E9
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
        this.toolListForLabelPrinting = [];
        this.supplierName = null;
        this.dateOfExpectedReturn = null;
    }

    clearTab() {
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.invalidHeader = true;
        this.dateOfExpectedReturn = null;
    }

    dumpToLog () {
        $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }

    static factory () {
        return new CheckOutTransactionDomain();
    }
}

export default CheckOutTransactionDomain;