// LINT_TAG 5B456B2406C027C104213924CD7A46107D71F0AAA732899E3CF2F342A1AD1595
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProgramToPlanApprovalRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.programCodeList = {};
        this.originalProgramCodeGridData = [];
        this.currentProgramCodeRecordIndex = 0;
        this.currentSelectedProgramCodeRecord = {};
        this.screenIsViewOnly = false;
        this.relationDataEdited = false;
        this.queryData = {
            "active": true
        };
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'programToPlanApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new ProgramToPlanApprovalRelationDomain();
    }
}

export default ProgramToPlanApprovalRelationDomain;