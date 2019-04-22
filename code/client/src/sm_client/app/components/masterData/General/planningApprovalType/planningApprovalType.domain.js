// LINT_TAG BDF8B7D9FE3F0F58C4F1C0CF70AB2905F37418D61C0672C70F8913BEBEDB4F90
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PlanningApprovalTypeDomain{
    constructor(){
        this.clear();
    }
    
    
    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.originalApprovalTypeGridData = [];
        this.currentApprovalTypeRecordIndex = 0;
        this.currentSelectedApprovalTypeRecord = {};
        this.screenIsViewOnly = false;
        this.relationDataEdited = false;
        this.queryData = {
            active: true
        };
    }

    dumpToLog () {
        $log.info( 'planningApprovalTypeDomain ', AP.get( this ) );
    }

    static factory() {
        return new PlanningApprovalTypeDomain();
    }
}

export default PlanningApprovalTypeDomain;