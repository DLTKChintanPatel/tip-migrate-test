// LINT_TAG D71C086785EE1B9EF87D3A4BBAE9D1DF68E2A33B95588B939CDEAC8CB5CF812A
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