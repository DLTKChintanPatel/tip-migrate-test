// LINT_TAG 7729E5DA075D961EAFE5D07FB983E6ADE315175AEA4FE3031785C14FD573F8CE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ChPersonOrApprovalGroupDomain {

    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.chPersonOrApprovalGroupListGridData = [];
        this.query = {
            person: {},
            approvalGroup: {}
        };
        this.queryScreen = 'P';
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'chPersonOrApprovalGroup ', AP.get( this ) );
    }

    static factory () {
        return new ChPersonOrApprovalGroupDomain();
    }
}

export default ChPersonOrApprovalGroupDomain;
