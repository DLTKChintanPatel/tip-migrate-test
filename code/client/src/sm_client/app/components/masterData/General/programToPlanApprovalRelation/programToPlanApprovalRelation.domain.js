// LINT_TAG BDF8B7D9FE3F0F58C4F1C0CF70AB2905F37418D61C0672C70F8913BEBEDB4F90
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProgramToPlanApprovalRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.programCodeList = {};
        this.originalProgramCodeGridData = [];
        this.currentProgramCodeRecordIndex = 0;
        this.currentSelectedProgramCodeRecord = {}; 
        this.screenIsViewOnly = false;
        this.relationDataEdited = false;
        this.queryData = {
            active: true
        };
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