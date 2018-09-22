// LINT_TAG 424BFA22C6010D714DFA0ED5AFD924538375B514A0DEDA95509451AC5BEB1723
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToNcrApprovalRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.programCodeList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'programToNcrApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new programToNcrApprovalRelationDomain();
    }
}

export default programToNcrApprovalRelationDomain;