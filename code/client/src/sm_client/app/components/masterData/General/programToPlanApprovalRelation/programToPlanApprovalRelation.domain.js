// LINT_TAG 268E111A83DAA636F0F34F5E93B204017D2B2AF128433D224242F85B145EBC7A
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