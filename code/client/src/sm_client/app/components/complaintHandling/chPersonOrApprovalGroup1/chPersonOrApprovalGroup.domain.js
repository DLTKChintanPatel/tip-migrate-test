// LINT_TAG 7383727D83EC223D2E9F930EB066D0A8BAB7175CB1969BB9242A8E5D002C365E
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
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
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
