// LINT_TAG 464769EA889B2F4BEEDE56C555614DA572D9CFA4A573121D33B09920D23A7E18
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